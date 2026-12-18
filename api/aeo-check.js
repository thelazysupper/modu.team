import { GoogleGenAI } from '@google/genai';

function normalizeHost(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return '';
  try {
    const u = new URL(s.startsWith('http') ? s : `https://${s}`);
    return u.hostname.replace(/^www\./, '');
  } catch {
    return s.replace(/^www\./, '').split('/')[0];
  }
}

function findFirstMentionIndex(textLower, terms) {
  let best = -1;
  for (const t of terms) {
    const clean = String(t || '').trim().toLowerCase();
    if (!clean) continue;
    const idx = textLower.indexOf(clean);
    if (idx !== -1 && (best === -1 || idx < best)) {
      best = idx;
    }
  }
  return best;
}

function isValidGeminiKeyFormat(key) {
  const k = String(key || '').trim();
  if (!k || k.length < 16) return false;
  // Reject obvious non-Gemini tokens (Meta Graph EAA..., Google OAuth ya29..., OpenAI sk-..., GitHub ghp_...)
  if (/^(EAA|ya29\.|sk-|ghp_|gho_|pat-|xoxb-)/i.test(k)) return false;
  return true;
}

function extractGeminiErrorMessage(err) {
  const candidates = [];
  const tryParseJsonMsg = raw => {
    if (!raw) return '';
    if (typeof raw === 'object') {
      return raw?.error?.message || raw?.message || '';
    }
    const str = String(raw).trim();
    if (!str) return '';
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) {
        const first = parsed[0];
        return first?.error?.message || first?.message || '';
      }
      return parsed?.error?.message || parsed?.message || '';
    } catch {
      return '';
    }
  };

  candidates.push(tryParseJsonMsg(err?.body));
  candidates.push(tryParseJsonMsg(err?.cause?.body));
  candidates.push(tryParseJsonMsg(err?.error));
  candidates.push(tryParseJsonMsg(err?.data$));
  if (typeof err?.error?.message === 'string') candidates.push(err.error.message);
  if (typeof err?.message === 'string') candidates.push(err.message);

  let best = candidates.find(m => m && !/httpMeta/i.test(m)) || candidates.find(Boolean) || '';
  best = String(best).replace(/\s*\{["']httpMeta["'][\s\S]*$/i, '').trim();

  const status = err?.statusCode || err?.status || '';
  if (/API[_\s]?KEY[_\s]?INVALID|API key not valid|invalid api key/i.test(best)) {
    return 'Invalid Gemini API key. Check your Gemini key in Settings → APIs (or server GEMINI_API_KEY).';
  }
  if (!best || /^(\d{3}\s+)?API error occurred:?$/i.test(best)) {
    return status
      ? `Gemini API returned HTTP ${status}. Check your Gemini API key and model access in Settings → APIs.`
      : 'Gemini API request failed. Check your Gemini API key in Settings → APIs.';
  }
  return status && !best.startsWith(String(status)) ? `Gemini API (${status}): ${best}` : best;
}

function isGeminiAuthError(msg, status) {
  return status === 401 || status === 403 || /API[_\s]?KEY[_\s]?INVALID|API key not valid|invalid api key|permission denied|unauthenticated/i.test(String(msg || ''));
}

async function runGeminiPrompt(prompt, candidateKeys) {
  const keys = Array.isArray(candidateKeys) ? candidateKeys.filter(Boolean) : [candidateKeys].filter(Boolean);
  const models = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];
  let lastErr = '';

  for (let kIdx = 0; kIdx < keys.length; kIdx++) {
    const apiKey = keys[kIdx];
    const client = new GoogleGenAI({ apiKey });
    let authFailed = false;

    for (const model of models) {
      try {
        const interaction = await client.interactions.create({
          model,
          input: prompt,
          tools: [{ type: 'google_search' }],
          generation_config: { thinking_level: 'low' }
        });
        const text = (interaction.output_text || '').trim();
        const webSearchQueries = [];
        const groundingChunks = [];
        const seenUrls = new Set();

        (interaction.steps || []).forEach(step => {
          if (step.type === 'google_search_call' && Array.isArray(step.arguments?.queries)) {
            step.arguments.queries.forEach(q => {
              if (q && !webSearchQueries.includes(q)) webSearchQueries.push(q);
            });
          }
          if (step.type === 'model_output' && Array.isArray(step.content)) {
            step.content.forEach(block => {
              if (Array.isArray(block.annotations)) {
                block.annotations.forEach(ann => {
                  if (ann.type === 'url_citation' && ann.url && !seenUrls.has(ann.url)) {
                    seenUrls.add(ann.url);
                    groundingChunks.push({ web: { uri: ann.url, title: ann.title || ann.url } });
                  }
                });
              }
            });
          }
        });

        return { text, groundingChunks, webSearchQueries, model };
      } catch (err) {
        const status = err?.statusCode || err?.status || 0;
        lastErr = extractGeminiErrorMessage(err);
        if (isGeminiAuthError(lastErr, status)) {
          authFailed = true;
          break; // try next candidate key (e.g. server GEMINI_API_KEY)
        }
        // Retry next model on model/tool/availability/bad-request errors
        if (status === 400 || status === 404 || status === 429 || status >= 500 || /503|high demand|no longer available|not found|not supported|service_unavailable|invalid/i.test(lastErr)) {
          continue;
        }
        return { error: lastErr, text: '', groundingChunks: [], webSearchQueries: [] };
      }
    }

    if (!authFailed) break;
  }

  return { error: lastErr || 'Gemini request failed', text: '', groundingChunks: [], webSearchQueries: [] };
}

async function fetchSitemapUrlsForAeo(domain) {
  if (!domain) return [];
  try {
    const r = await fetch(`https://${domain}/sitemap.xml`, {
      headers: { 'User-Agent': 'ModuAEO/1.0' },
      signal: AbortSignal.timeout(4500)
    });
    if (!r.ok) return [];
    const xml = await r.text();
    const urls = [];
    const re = /<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>/gi;
    let m;
    while ((m = re.exec(xml)) !== null && urls.length < 300) {
      urls.push(m[1]);
    }
    return urls;
  } catch {
    return [];
  }
}

async function runKeylessWebPrompt(prompt, primaryDomain, sitemapUrls) {
  const groundingChunks = [];
  const snippets = [];
  try {
    const r = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(prompt)}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ModuAEO/1.0)' },
      signal: AbortSignal.timeout(6000)
    });
    if (r.ok) {
      const html = await r.text();
      const linkRe = /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
      const snipRe = /<a[^>]*class="result__snippet"[^>]*>([\s\S]*?)<\/a>/gi;
      const links = [];
      let m;
      while ((m = linkRe.exec(html)) !== null && links.length < 8) {
        let rawUrl = m[1];
        const uddg = rawUrl.match(/uddg=([^&]+)/);
        if (uddg) {
          try { rawUrl = decodeURIComponent(uddg[1]); } catch {}
        }
        const title = m[2].replace(/<[^>]+>/g, '').trim();
        if (/^https?:\/\//i.test(rawUrl)) links.push({ uri: rawUrl, title });
      }
      let sIdx = 0;
      while ((m = snipRe.exec(html)) !== null && sIdx < links.length) {
        snippets.push(m[1].replace(/<[^>]+>/g, '').trim());
        sIdx++;
      }
      links.forEach((lk, idx) => {
        groundingChunks.push({ web: { uri: lk.uri, title: lk.title } });
        snippets.push(`${lk.title} (${lk.uri})`);
      });
    }
  } catch {}

  if (primaryDomain && Array.isArray(sitemapUrls) && sitemapUrls.length) {
    const words = prompt.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    const matched = sitemapUrls.find(u => words.some(w => u.toLowerCase().includes(w)));
    if (matched && !groundingChunks.some(c => c.web.uri === matched)) {
      groundingChunks.push({ web: { uri: matched, title: `${primaryDomain} matching page` } });
      snippets.push(`${primaryDomain} ${matched}`);
    }
  }

  return {
    text: snippets.join(' — '),
    groundingChunks,
    webSearchQueries: [prompt],
    error: ''
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST' });

  const body = req.body || {};
  const bodyKey = body.aiPaused ? '' : String(body.geminiApiKey || '').trim();
  const envKey = body.aiPaused ? '' : String(process.env.GEMINI_API_KEY || '').trim();
  const candidateKeys = [];
  if (isValidGeminiKeyFormat(bodyKey)) candidateKeys.push(bodyKey);
  if (isValidGeminiKeyFormat(envKey) && !candidateKeys.includes(envKey)) candidateKeys.push(envKey);
  const useGemini = candidateKeys.length > 0;

  const primaryDomain = normalizeHost(body.primaryDomain);
  const brandName = String(body.brandName || primaryDomain.split('.')[0] || '').trim();
  const competitorDomains = (Array.isArray(body.competitorDomains)
    ? body.competitorDomains
    : String(body.competitorDomains || '').split(',')
  )
    .map(normalizeHost)
    .filter(Boolean)
    .slice(0, 6);

  const prompts = (Array.isArray(body.prompts)
    ? body.prompts
    : String(body.prompts || '').split(/\r?\n/)
  )
    .map(s => s.trim())
    .filter(Boolean)
    .slice(0, 12);

  if (prompts.length === 0) {
    return res.status(400).json({ ok: false, error: 'Provide at least 1 saved prompt to run' });
  }

  const entities = [];
  if (primaryDomain || brandName) {
    entities.push({
      label: brandName || primaryDomain,
      domain: primaryDomain,
      isPrimary: true,
      terms: [primaryDomain, brandName].filter(Boolean)
    });
  }
  competitorDomains.forEach(cd => {
    const shortName = cd.split('.')[0];
    entities.push({
      label: cd,
      domain: cd,
      isPrimary: false,
      terms: [cd, shortName].filter(Boolean)
    });
  });

  const sitemapUrls = !useGemini && primaryDomain ? await fetchSitemapUrlsForAeo(primaryDomain) : [];

  // Batch 2 prompts at a time with a 1.1s pause when using Gemini
  const aeoResults = [];
  let modelUsed = '';
  for (let i = 0; i < prompts.length; i += 2) {
    const batch = prompts.slice(i, i + 2);
    const batchResponses = await Promise.all(
      batch.map(p => useGemini ? runGeminiPrompt(p, candidateKeys) : runKeylessWebPrompt(p, primaryDomain, sitemapUrls))
    );

    batchResponses.forEach((resp, bIdx) => {
      if (resp.model && !modelUsed) modelUsed = resp.model;
      const prompt = batch[bIdx];
      const textLower = (resp.text || '').toLowerCase();

      // Mention & position calculation
      const hits = [];
      entities.forEach(ent => {
        const idx = findFirstMentionIndex(textLower, ent.terms);
        if (idx !== -1) {
          hits.push({ label: ent.label, domain: ent.domain, isPrimary: ent.isPrimary, index: idx });
        }
      });
      hits.sort((a, b) => a.index - b.index);
      const rankings = hits.map((h, rIdx) => ({
        rank: rIdx + 1,
        label: h.label,
        domain: h.domain,
        isPrimary: h.isPrimary
      }));

      const primaryRankObj = rankings.find(r => r.isPrimary);

      // Categorize citations from groundingChunks
      const citations = [];
      let ownCitations = 0;
      let compCitations = 0;
      let thirdPartyCitations = 0;

      (resp.groundingChunks || []).forEach(chunk => {
        const uri = chunk?.web?.uri || '';
        const title = chunk?.web?.title || '';
        if (!uri) return;
        const host = normalizeHost(uri);
        let category = 'third_party';
        if (primaryDomain && (host === primaryDomain || host.endsWith(`.${primaryDomain}`))) {
          category = 'own';
          ownCitations += 1;
        } else if (competitorDomains.some(cd => host === cd || host.endsWith(`.${cd}`))) {
          category = 'competitor';
          compCitations += 1;
        } else {
          thirdPartyCitations += 1;
        }
        citations.push({ uri, title, domain: host, category });
      });

      const primaryCited = ownCitations > 0;
      const primaryMentioned = Boolean(primaryRankObj);
      const visibilityScore = primaryCited ? 100 : primaryMentioned ? Math.max(40, 95 - (primaryRankObj.rank - 1) * 15) : 0;

      aeoResults.push({
        prompt,
        error: resp.error || '',
        model: resp.model || '',
        answerPreview: (resp.text || '').slice(0, 600),
        webSearchQueries: resp.webSearchQueries || [],
        rankings,
        primaryRank: primaryRankObj ? primaryRankObj.rank : null,
        primaryMentioned,
        primaryCited,
        visibilityScore,
        citations,
        citationBreakdown: {
          own: ownCitations,
          competitor: compCitations,
          third_party: thirdPartyCitations
        }
      });
    });

    if (i + 2 < prompts.length) {
      await new Promise(r => setTimeout(r, 1100));
    }
  }

  // Share of Voice (%)
  const totalPrompts = aeoResults.length;
  const sovByEntity = entities.map(ent => {
    const mentionedCount = aeoResults.filter(r => r.rankings.some(rk => rk.label === ent.label)).length;
    return {
      label: ent.label,
      domain: ent.domain,
      isPrimary: ent.isPrimary,
      mentionedCount,
      shareOfVoicePct: totalPrompts > 0 ? Math.round((mentionedCount / totalPrompts) * 1000) / 10 : 0
    };
  }).sort((a, b) => b.shareOfVoicePct - a.shareOfVoicePct);

  const citationsSummary = aeoResults.reduce(
    (acc, r) => {
      acc.own += r.citationBreakdown.own;
      acc.competitor += r.citationBreakdown.competitor;
      acc.third_party += r.citationBreakdown.third_party;
      return acc;
    },
    { own: 0, competitor: 0, third_party: 0 }
  );

  return res.status(200).json({
    ok: true,
    provider: useGemini ? 'Gemini' : 'Web Search Fallback',
    model: modelUsed || (useGemini ? 'gemini-4-hydrogen' : 'web'),
    created_at: new Date().toISOString(),
    aeo_results: aeoResults,
    share_of_voice: sovByEntity,
    citations_summary: citationsSummary
  });
}
