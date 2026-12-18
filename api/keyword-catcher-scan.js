import { GoogleGenAI } from '@google/genai';

function cleanDomain(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0];
}

async function fetchWithTimeout(url, opts = {}, ms = 6500) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

async function fetchSitemapUrls(domain) {
  const d = cleanDomain(domain);
  if (!d) return [];
  const headers = { 'User-Agent': 'ModuSEO/1.0 (+https://modu.team)' };
  let sitemapUrl = `https://${d}/sitemap.xml`;

  try {
    const robRes = await fetchWithTimeout(`https://${d}/robots.txt`, { headers }, 4000);
    if (robRes.ok) {
      const txt = await robRes.text();
      const m = txt.match(/^\s*Sitemap:\s*(\S+)/im);
      if (m && m[1]) sitemapUrl = m[1].trim();
    }
  } catch {}

  const urls = [];
  async function readXml(url, depth = 0) {
    try {
      const r = await fetchWithTimeout(url, { redirect: 'follow', headers }, 5500);
      if (!r.ok) return;
      const xml = await r.text();
      const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map(m => m[1].trim());
      if (/<sitemapindex/i.test(xml) && depth < 1) {
        const subMaps = locs.filter(u => /\.xml(\?|$)/i.test(u)).slice(0, 4);
        await Promise.all(subMaps.map(su => readXml(su, depth + 1)));
      } else {
        locs.forEach(u => {
          if (!/\.xml(\?|$)/i.test(u)) urls.push(u);
        });
      }
    } catch {}
  }

  await readXml(sitemapUrl, 0);
  return [...new Set(urls)];
}

function matchKeywordInUrls(keyword, urls) {
  if (!Array.isArray(urls) || !urls.length) return null;
  const stopWords = new Set(['og', 'i', 'for', 'til', 'med', 'på', 'av', 'en', 'et', 'er', 'det', 'som', 'the', 'and', 'for', 'in', 'of', 'to', 'a', 'is']);
  const tokens = String(keyword || '')
    .toLowerCase()
    .replace(/[^a-z0-9æøåäöüß\s-]/gi, ' ')
    .split(/\s+/)
    .filter(t => t.length >= 2 && !stopWords.has(t));
  if (!tokens.length) return null;

  let bestUrl = null;
  let bestScore = 0;
  for (const u of urls) {
    const pathPart = u.toLowerCase().replace(/^https?:\/\/[^/]+/, '');
    let hits = 0;
    for (const tok of tokens) {
      if (pathPart.includes(tok)) hits++;
    }
    const ratio = hits / tokens.length;
    if (hits > 0 && (ratio >= 0.6 || (tokens.length === 1 && hits === 1))) {
      const score = ratio * 10 + hits;
      if (score > bestScore) {
        bestScore = score;
        bestUrl = u;
      }
    }
  }
  return bestUrl;
}

async function fetchDdgSerp(keyword) {
  try {
    const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(keyword)}`;
    const r = await fetchWithTimeout(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ModuSEO/1.0)' }
    }, 5500);
    if (!r.ok) return [];
    const html = await r.text();
    const results = [];
    const linkRe = /<a[^>]+class="[^"]*result__a[^"]*"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    let m;
    while ((m = linkRe.exec(html)) && results.length < 10) {
      let href = m[1] || '';
      const uddg = href.match(/uddg=([^&]+)/);
      if (uddg) {
        try { href = decodeURIComponent(uddg[1]); } catch {}
      }
      const dom = cleanDomain(href);
      if (dom) results.push({ rank: results.length + 1, domain: dom, url: href });
    }
    return results;
  } catch {
    return [];
  }
}

function suggestContentType(keyword) {
  const kw = String(keyword || '').toLowerCase();
  if (/(hva er|definisjon|betydning|ordbok|begrep|what is|meaning)/.test(kw)) return 'Ordbok';
  if (/(hvordan|hvorfor|kan man|pris|cost|how to|why|faq|spørsmål)/.test(kw)) return 'FAQ';
  return 'Artikkel';
}

function buildNextSuggestion({ keyword, usExists, usRank, compHits, recommendedType }) {
  const topComp = compHits[0];
  if (!usExists && topComp) {
    return `Gap vs ${topComp.domain}${topComp.rank ? ` (#${topComp.rank})` : ''}: Create a ${recommendedType} targeting "${keyword}" to capture this traffic.`;
  }
  if (usExists && topComp) {
    if (usRank && topComp.rank && usRank < topComp.rank) {
      return `Ahead of ${topComp.domain} (#${usRank} vs #${topComp.rank}): Monitor CTR % and add FAQ schema to hold #${usRank}.`;
    }
    return `Competing with ${topComp.domain}${topComp.rank ? ` (#${topComp.rank})` : ''}: Optimize meta title/description to boost CTR % and add internal links.`;
  }
  if (usExists && !topComp) {
    return `You own "${keyword}"${usRank ? ` (#${usRank})` : ''}: Track CTR % over time and expand with related subtopics.`;
  }
  return `Untapped topic: Publish a ${recommendedType} on "${keyword}" first before competitors target it.`;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const primaryDomain = cleanDomain(body.domain || 'bxlogistics.no') || 'bxlogistics.no';
  const compDomains = Array.isArray(body.competitors)
    ? body.competitors.map(cleanDomain).filter(d => d && d !== primaryDomain).slice(0, 6)
    : [];
  const keywords = Array.isArray(body.keywords)
    ? body.keywords.map(k => String(k || '').trim()).filter(Boolean).slice(0, 20)
    : [];

  if (!keywords.length) {
    return res.status(400).json({ ok: false, error: 'No keywords provided to scan.' });
  }

  // 1. Fetch sitemaps for primary domain + competitors in parallel
  const allDomains = [primaryDomain, ...compDomains];
  const sitemapResults = await Promise.all(allDomains.map(d => fetchSitemapUrls(d)));
  const sitemapByDomain = {};
  allDomains.forEach((d, idx) => { sitemapByDomain[d] = sitemapResults[idx] || []; });

  // 2. Run live SERP checks for up to 10 keywords in parallel batches
  const serpByKw = {};
  const serpTargets = keywords.slice(0, 10);
  const serpList = await Promise.all(serpTargets.map(kw => fetchDdgSerp(kw)));
  serpTargets.forEach((kw, idx) => { serpByKw[kw] = serpList[idx] || []; });

  async function scoreKeywordOnPage(keyword, url, usRank) {
    const tokens = String(keyword || '')
      .toLowerCase()
      .replace(/[^a-z0-9æøåäöüß\s-]/gi, ' ')
      .split(/\s+/)
      .filter(t => t.length >= 2);
    const hasAll = (haystack) => {
      const h = String(haystack || '').toLowerCase();
      if (!h || !tokens.length) return false;
      const hits = tokens.filter(t => h.includes(t)).length;
      return hits / tokens.length >= 0.6;
    };

    if (!url) {
      return {
        presentationScore: 0,
        recommendedStatus: 'no',
        onPageSignals: { inUrl: false, inTitle: false, inH1: false, inMeta: false, inBody: false, pageTitle: '', pageH1: '' }
      };
    }

    const inUrl = hasAll(url.replace(/^https?:\/\/[^/]+/, ''));
    let inTitle = false, inH1 = false, inMeta = false, inBody = false;
    let pageTitle = '', pageH1 = '';

    try {
      const r = await fetchWithTimeout(url, { redirect: 'follow', headers: { 'User-Agent': 'ModuSEO/1.0 (+https://modu.team)' } }, 4500);
      if (r.ok) {
        const html = await r.text();
        const titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        pageTitle = titleM ? titleM[1].replace(/\s+/g, ' ').trim() : '';
        const h1M = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
        pageH1 = h1M ? h1M[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
        const metaM = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
          || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
        const metaDesc = metaM ? metaM[1].trim() : '';
        const bodyTxt = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

        inTitle = hasAll(pageTitle);
        inH1 = hasAll(pageH1);
        inMeta = hasAll(metaDesc);
        inBody = hasAll(bodyTxt);
      }
    } catch {}

    let score = 20; // base for existing page
    if (inUrl) score += 15;
    if (inTitle) score += 25;
    if (inH1) score += 20;
    if (inMeta) score += 10;
    if (inBody) score += 10;
    if (usRank && usRank <= 3) score = Math.min(100, score + 10);
    score = Math.min(100, Math.max(0, score));

    const recommendedStatus = score >= 65 ? 'yes' : 'needs_update';
    return {
      presentationScore: score,
      recommendedStatus,
      onPageSignals: { inUrl, inTitle, inH1, inMeta, inBody, pageTitle, pageH1 }
    };
  }

  const results = await Promise.all(keywords.map(async kw => {
    const serp = serpByKw[kw] || [];
    const usSerp = serp.find(r => r.domain === primaryDomain || r.domain.endsWith(`.${primaryDomain}`));
    const usSitemapUrl = matchKeywordInUrls(kw, sitemapByDomain[primaryDomain]);
    const usExists = Boolean(usSerp || usSitemapUrl);
    const usUrl = usSerp?.url || usSitemapUrl || '';
    const usRank = usSerp?.rank || null;

    const compHits = compDomains.map(cd => {
      const cSerp = serp.find(r => r.domain === cd || r.domain.endsWith(`.${cd}`));
      const cSm = matchKeywordInUrls(kw, sitemapByDomain[cd]);
      return {
        domain: cd,
        exists: Boolean(cSerp || cSm),
        url: cSerp?.url || cSm || '',
        rank: cSerp?.rank || null
      };
    }).filter(c => c.exists);

    let usVsThem = 'Untapped';
    if (usExists && compHits.length === 0) usVsThem = 'Winning';
    else if (usExists && compHits.length > 0) usVsThem = 'Contested';
    else if (!usExists && compHits.length > 0) usVsThem = 'Behind';

    const recommendedType = suggestContentType(kw);
    const nextAction = buildNextSuggestion({ keyword: kw, usExists, usRank, compHits, recommendedType });
    const onPage = await scoreKeywordOnPage(kw, usUrl, usRank);

    return {
      keyword: kw,
      usExists,
      usUrl,
      usRank,
      competitors: compHits,
      usVsThem,
      recommendedType,
      nextAction,
      presentationScore: onPage.presentationScore,
      recommendedStatus: onPage.recommendedStatus,
      onPageSignals: onPage.onPageSignals
    };
  }));

  // 3. Optional Gemini refinement if API key is available and AI is not paused
  const rawBodyKey = String(body.geminiApiKey || '').trim();
  const isOkGeminiKey = k => k.length >= 16 && !/^(EAA|ya29\.|sk-|ghp_|gho_|pat-|xoxb-)/i.test(k);
  const apiKey = isOkGeminiKey(rawBodyKey) ? rawBodyKey : String(process.env.GEMINI_API_KEY || '').trim();
  if (!body.aiPaused && isOkGeminiKey(apiKey) && results.length > 0) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are an SEO strategist for ${primaryDomain}.
Review these keyword scan findings (including competitors: ${compDomains.join(', ') || 'none'}) and refine "recommendedType" ("Ordbok" | "FAQ" | "Artikkel") and "nextAction" (1 concise actionable sentence) for each keyword.
Data:
${JSON.stringify(results.slice(0, 12).map(r => ({ keyword: r.keyword, usExists: r.usExists, usVsThem: r.usVsThem, competitors: r.competitors.map(c => c.domain) })))}

Return ONLY valid JSON array: [{"keyword":"...","recommendedType":"Ordbok"|"FAQ"|"Artikkel","nextAction":"..."}]`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        generation_config: { thinking_level: 'low' }
      });
      const text = (interaction.output_text || '').trim();
      const m = text.match(/\[[\s\S]*\]/);
      if (m) {
        const aiRows = JSON.parse(m[0]);
        if (Array.isArray(aiRows)) {
          aiRows.forEach(ar => {
            const target = results.find(r => r.keyword.toLowerCase() === String(ar.keyword || '').toLowerCase());
            if (target) {
              if (['Ordbok', 'FAQ', 'Artikkel'].includes(ar.recommendedType)) target.recommendedType = ar.recommendedType;
              if (ar.nextAction) target.nextAction = String(ar.nextAction).trim();
            }
          });
        }
      }
    } catch {}
  }

  return res.status(200).json({
    ok: true,
    domain: primaryDomain,
    sitemapUrlsFound: (sitemapByDomain[primaryDomain] || []).length,
    results
  });
}
