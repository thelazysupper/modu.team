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

async function runGeminiPrompt(prompt, apiKey) {
  const client = new GoogleGenAI({ apiKey });
  const models = ['gemini-4-hydrogen', 'gemini-3.8-flash'];
  let lastErr = '';
  for (const model of models) {
    try {
      const interaction = await client.interactions.create({
        model,
        input: prompt,
        tools: [{ type: 'google_search' }]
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

      return { text, groundingChunks, webSearchQueries };
    } catch (err) {
      lastErr = err?.message || 'Gemini request failed';
      if (/503|high demand|no longer available|not found|not supported|service_unavailable/i.test(lastErr)) {
        continue;
      }
      return { error: lastErr, text: '', groundingChunks: [], webSearchQueries: [] };
    }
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
  const apiKey = body.aiPaused ? '' : String(body.geminiApiKey || process.env.GEMINI_API_KEY || '').trim();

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

  const sitemapUrls = !apiKey && primaryDomain ? await fetchSitemapUrlsForAeo(primaryDomain) : [];

  // Batch 2 prompts at a time with a 1.1s pause when using Gemini
  const aeoResults = [];
  for (let i = 0; i < prompts.length; i += 2) {
    const batch = prompts.slice(i, i + 2);
    const batchResponses = await Promise.all(
      batch.map(p => apiKey ? runGeminiPrompt(p, apiKey) : runKeylessWebPrompt(p, primaryDomain, sitemapUrls))
    );

    batchResponses.forEach((resp, bIdx) => {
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
    created_at: new Date().toISOString(),
    aeo_results: aeoResults,
    share_of_voice: sovByEntity,
    citations_summary: citationsSummary
  });
}
