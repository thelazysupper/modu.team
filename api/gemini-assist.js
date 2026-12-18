import { GoogleGenAI } from '@google/genai';
import * as cheerio from 'cheerio';

function extractJsonBlock(rawText) {
  const txt = String(rawText || '').trim();
  const fenced = txt.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : txt;
  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(candidate.slice(start, end + 1));
  } catch {
    return null;
  }
}

function extractGeminiAssistError(err) {
  const tryParse = raw => {
    if (!raw) return '';
    if (typeof raw === 'object') return raw?.error?.message || raw?.message || '';
    try {
      const p = JSON.parse(String(raw));
      return Array.isArray(p) ? (p[0]?.error?.message || p[0]?.message || '') : (p?.error?.message || p?.message || '');
    } catch { return ''; }
  };
  const candidates = [tryParse(err?.body), tryParse(err?.cause?.body), tryParse(err?.error), err?.error?.message, err?.message];
  let best = candidates.find(m => m && !/httpMeta/i.test(m)) || candidates.find(Boolean) || '';
  best = String(best).replace(/\s*\{["']httpMeta["'][\s\S]*$/i, '').trim();
  const status = err?.statusCode || err?.status || '';
  if (/API[_\s]?KEY[_\s]?INVALID|API key not valid|invalid api key/i.test(best)) {
    return 'Invalid Gemini API key. Check your Gemini key in Settings → APIs.';
  }
  if (!best || /^(\d{3}\s+)?API error occurred:?$/i.test(best)) {
    return status ? `Gemini API returned HTTP ${status}. Check your Gemini API key.` : 'Gemini API request failed.';
  }
  return best;
}

async function runInteraction(prompt, apiKey, useSearch = true) {
  const keys = [];
  const rawKey = String(apiKey || '').trim();
  const envKey = String(process.env.GEMINI_API_KEY || '').trim();
  const isOkKey = k => k.length >= 16 && !/^(EAA|ya29\.|sk-|ghp_|gho_|pat-|xoxb-)/i.test(k);
  if (isOkKey(rawKey)) keys.push(rawKey);
  if (isOkKey(envKey) && !keys.includes(envKey)) keys.push(envKey);
  if (!keys.length) return { ok: false, error: 'Missing valid Gemini API key. Add a Gemini key in Settings → APIs.' };

  const models = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];
  let lastErr = '';

  for (const key of keys) {
    const client = new GoogleGenAI({ apiKey: key });
    let authFailed = false;
    for (const model of models) {
      try {
        const params = { model, input: prompt };
        if (useSearch) params.tools = [{ type: 'google_search' }];
        const interaction = await client.interactions.create(params);
        const text = (interaction.output_text || '').trim();
        return { ok: true, text, model };
      } catch (err) {
        const status = err?.statusCode || err?.status || 0;
        lastErr = extractGeminiAssistError(err);
        if (status === 401 || status === 403 || /Invalid Gemini API key|API[_\s]?KEY[_\s]?INVALID/i.test(lastErr)) {
          authFailed = true;
          break;
        }
        if (status === 400 || status === 404 || status === 429 || status >= 500 || /503|high demand|no longer available|not found|not supported|service_unavailable/i.test(lastErr)) {
          continue;
        }
        return { ok: false, error: lastErr };
      }
    }
    if (!authFailed) break;
  }
  return { ok: false, error: lastErr || 'Gemini request failed' };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST' });

  const body = req.body || {};
  const action = String(body.action || '').trim();

  if (action === 'dictionary_scan') {
    const ordbokUrl = String(body.ordbokUrl || 'https://www.bxlogistics.no/ordbok').trim();
    const faqUrl = String(body.faqUrl || 'https://www.bxlogistics.no/faq').trim();
    const fetchPage = async (url) => {
      try {
        const r = await fetch(url, {
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ModuBot/1.0)' }
        });
        if (!r.ok) return { ok: false, error: `HTTP ${r.status}`, html: '' };
        return { ok: true, html: await r.text() };
      } catch (e) {
        return { ok: false, error: e?.message || 'Fetch failed', html: '' };
      }
    };

    const [ordbokRes, faqRes] = await Promise.all([fetchPage(ordbokUrl), fetchPage(faqUrl)]);
    const extractTerms = (html) => {
      if (!html) return { title: '', items: [], fullText: '' };
      const $ = cheerio.load(html);
      $('script, style, noscript, nav, footer').remove();
      const title = ($('title').text() || $('h1').first().text() || '').trim();
      const set = new Set();
      $('h1, h2, h3, h4, dt, strong, a, li').each((_, el) => {
        const t = $(el).text().replace(/\s+/g, ' ').trim();
        if (t && t.length >= 2 && t.length <= 120) set.add(t);
      });
      const fullText = $('body').text().replace(/\s+/g, ' ').trim().slice(0, 25000);
      return { title, items: Array.from(set).slice(0, 250), fullText };
    };
    const extractFaq = (html) => {
      if (!html) return { title: '', items: [], fullText: '' };
      const $ = cheerio.load(html);
      $('script, style, noscript, nav, footer').remove();
      const title = ($('title').text() || $('h1').first().text() || '').trim();
      const set = new Set();
      $('h1, h2, h3, h4, summary, dt, button, [role="button"], strong, p').each((_, el) => {
        const t = $(el).text().replace(/\s+/g, ' ').trim();
        if (t && t.length >= 6 && t.length <= 200 && (t.endsWith('?') || $(el).is('h2,h3,h4,summary,dt'))) {
          set.add(t);
        }
      });
      const fullText = $('body').text().replace(/\s+/g, ' ').trim().slice(0, 25000);
      return { title, items: Array.from(set).slice(0, 250), fullText };
    };

    const inspectSeoMeta = (html, baseUrl) => {
      if (!html) return { schemas: [], hasFaqSchema: false, hasDictSchema: false, wordCount: 0, internalLinksCount: 0 };
      const $ = cheerio.load(html);
      const schemas = [];
      $('script[type="application/ld+json"]').each((_, el) => {
        const raw = $(el).html() || '';
        const matches = raw.match(/"@type"\s*:\s*"([^"]+)"/g) || [];
        matches.forEach(m => {
          const t = m.replace(/.*"@type"\s*:\s*"([^"]+)".*/, '$1');
          if (t && !schemas.includes(t)) schemas.push(t);
        });
      });
      let host = '';
      try { host = new URL(baseUrl).hostname.replace(/^www\./, ''); } catch {}
      let internalLinksCount = 0;
      $('a[href]').each((_, el) => {
        const href = String($(el).attr('href') || '').trim();
        if (!href || href.startsWith('#')) return;
        if (href.startsWith('/') || (host && href.includes(host))) internalLinksCount += 1;
      });
      $('script, style, noscript, nav, footer').remove();
      const bodyTxt = $('body').text().replace(/\s+/g, ' ').trim();
      const wordCount = bodyTxt ? bodyTxt.split(/\s+/).length : 0;
      return {
        schemas,
        hasFaqSchema: schemas.some(s => /FAQPage/i.test(s)),
        hasDictSchema: schemas.some(s => /DefinedTerm/i.test(s)),
        wordCount,
        internalLinksCount
      };
    };

    const ordbok = extractTerms(ordbokRes.html);
    const faq = extractFaq(faqRes.html);
    const ordbokSeo = inspectSeoMeta(ordbokRes.html, ordbokUrl);
    const faqSeo = inspectSeoMeta(faqRes.html, faqUrl);
    return res.status(200).json({
      ok: true,
      ordbokUrl,
      faqUrl,
      ordbokOk: ordbokRes.ok,
      faqOk: faqRes.ok,
      ordbokTitle: ordbok.title,
      faqTitle: faq.title,
      ordbokTerms: ordbok.items,
      faqQuestions: faq.items,
      ordbokText: ordbok.fullText,
      faqText: faq.fullText,
      ordbokSeo,
      faqSeo,
      scannedAt: new Date().toISOString()
    });
  }

  const apiKey = String(body.geminiApiKey || process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(400).json({
      ok: false,
      error: 'Missing GEMINI_API_KEY. Set it in Vercel env vars or in AEO → Live Gemini Scan.'
    });
  }

  if (action === 'enrich_competitor') {
    const query = String(body.website || body.name || '').trim();
    if (!query) {
      return res.status(400).json({ ok: false, error: 'Enter a company name or website first.' });
    }
    const prompt = `Research this company/competitor using Google Search: "${query}".
Return ONLY a valid JSON object (no markdown prose outside JSON) with these exact keys:
{
  "name": "Official company name",
  "website": "https://...",
  "country": "Headquarters country name (e.g. Norway, Sweden, United States)",
  "description": "Concise 1-2 sentence summary of what the company does and their market focus",
  "positioning": "Short 3-6 word market positioning",
  "pricing": "Public pricing summary or 'Custom / Enterprise'",
  "score": 78,
  "strengths": "Concise 1-sentence key advantages",
  "weaknesses": "Concise 1-sentence gaps or weaknesses"
}
Keep "score" as an integer 0-100 representing overall competitive threat & market strength.`;

    const result = await runInteraction(prompt, apiKey, true);
    if (!result.ok) return res.status(502).json({ ok: false, error: result.error });

    const profile = extractJsonBlock(result.text);
    if (!profile) {
      return res.status(502).json({ ok: false, error: 'Could not parse structured competitor profile from Gemini.' });
    }
    const rawScore = Number(profile.score);
    profile.score = !isNaN(rawScore) ? Math.max(0, Math.min(100, Math.round(rawScore <= 10 && rawScore > 0 ? rawScore * 10 : rawScore))) : 65;
    return res.status(200).json({ ok: true, model: result.model, profile });
  }

  if (action === 'enrich_lead') {
    const query = String(body.website || body.company || '').trim();
    if (!query) {
      return res.status(400).json({ ok: false, error: 'Enter a domain or company name first.' });
    }
    const prompt = `Research this company/lead using Google Search: "${query}".
${body.channel ? `Acquisition channel: ${body.channel}.` : ''}
${body.value ? `Estimated deal value: ${body.value}.` : ''}

Return ONLY a valid JSON object (no markdown prose outside JSON) with these exact keys:
{
  "company": "Official company name",
  "website": "https://...",
  "summary": "Concise 1-2 sentence summary of what the company does, their size/industry, and relevance as a B2B lead",
  "country": "Headquarters country name (e.g. Norway, Sweden, Denmark, United States)",
  "quality": "high"
}
Rules for "quality": must be strictly one of "low", "medium", or "high" based on B2B scale, active commercial presence, and fit.`;

    const result = await runInteraction(prompt, apiKey, true);
    if (!result.ok) return res.status(502).json({ ok: false, error: result.error });

    const lead = extractJsonBlock(result.text);
    if (!lead) {
      return res.status(502).json({ ok: false, error: 'Could not parse lead enrichment from Gemini.' });
    }
    const rawQ = String(lead.quality || '').trim().toLowerCase();
    lead.quality = ['low', 'medium', 'high'].includes(rawQ) ? rawQ : 'medium';
    return res.status(200).json({ ok: true, model: result.model, lead });
  }

  if (action === 'seo_fixes') {
    const domain = String(body.domain || '').trim();
    if (!domain) {
      return res.status(400).json({ ok: false, error: 'Missing domain for SEO fix generation.' });
    }
    const prompt = `You are a technical SEO & AEO specialist. Research "${domain}" and review these audit findings:
- Current title: ${JSON.stringify(body.title || '')}
- Current meta description: ${JSON.stringify(body.description || '')}
- Schemas found: ${JSON.stringify(body.schemas || [])}
- Has llms.txt: ${Boolean(body.hasLlmsTxt)}

Return ONLY a valid JSON object with:
{
  "title": "Optimized <title> (50-60 chars)",
  "description": "Optimized meta description (135-155 chars)",
  "jsonLd": "Valid JSON-LD script block string for Organization/SoftwareApplication",
  "llmsTxt": "Concise markdown llms.txt starter for this site"
}`;

    const result = await runInteraction(prompt, apiKey, true);
    if (!result.ok) return res.status(502).json({ ok: false, error: result.error });

    const fixes = extractJsonBlock(result.text);
    if (!fixes) {
      return res.status(502).json({ ok: false, error: 'Could not parse structured SEO fixes from Gemini.' });
    }
    return res.status(200).json({ ok: true, model: result.model, fixes });
  }

  if (action === 'workspace_chat') {
    const message = String(body.message || '').trim();
    if (!message) {
      return res.status(400).json({ ok: false, error: 'Message is required.' });
    }
    const ctxJson = JSON.stringify(body.context || {}).slice(0, 8000);
    const histText = Array.isArray(body.history)
      ? body.history.slice(-6).map(h => `${h.role === 'user' ? 'User' : 'Assistant'}: ${String(h.text || '').slice(0, 400)}`).join('\n')
      : '';

    const prompt = `You are Modu's built-in Gemini marketing & workspace assistant.
You can BOTH answer questions about the user's live workspace data AND make changes in the app by returning structured actions.

Live Workspace Context:
${ctxJson}

${histText ? `Recent Conversation:\n${histText}\n` : ''}
User Request: "${message}"

Return ONLY a valid JSON object with this exact shape:
{
  "reply": "Concise, helpful answer in plain text or light markdown.",
  "actions": []
}

Supported action objects you may include in "actions" ONLY when the user asks to change, enrich, add, delete, or navigate to something:
- {"type":"navigate","target":"home"|"channels"|"budget"|"leads"|"intent"|"contacts"|"integrations"|"traffic"|"clarity"|"competitors"|"settings"}
- {"type":"set_theme","dark":true|false}
- {"type":"set_budget","amount":500000,"year":"2026"}
- {"type":"set_channel_budget","channel":"Meta Ads","amount":120000,"year":"2026"}
- {"type":"set_channel_data","channel":"Google Ads","year":"2026","month":3,"planned":50000,"actual":45000,"impressions":120000,"clicks":3200,"ctr":2.67,"cpc":14.06,"leads":45,"conversions":18,"roas":3.2} (month is 1-12 or "all"; omit fields the user didn't specify)
- {"type":"set_currency","currency":"kr"|"EUR"|"USD"|"SEK"|"DKK"}
- {"type":"add_channel","name":"LinkedIn Ads","category":"Paid Social"|"Paid Search"|"Organic"|"Outbound"|"Partner"|"Direct"|"Other"}
- {"type":"rename_channel","oldName":"Old Name","newName":"New Name"}
- {"type":"delete_channel","name":"Channel Name"}
- {"type":"add_lead","company":"Acme AS","website":"https://acme.no","channel":"LinkedIn Ads","value":50000,"country":"Norway","quality":"high"|"medium"|"low","summary":"Optional short summary"}
- {"type":"update_lead","company":"Acme AS","website":"https://acme.no","country":"Norway","quality":"high"|"medium"|"low","summary":"...","value":50000,"stage":"Qualified"}
- {"type":"enrich_lead","company":"Acme AS","website":"https://acme.no"}
- {"type":"enrich_all_leads","onlyMissing":true}
- {"type":"enrich_competitor","name":"Competitor Name","website":"https://competitor.com"}
- {"type":"set_workspace","name":"My Company","website":"example.com"}`;

    const result = await runInteraction(prompt, apiKey, false);
    if (!result.ok) return res.status(502).json({ ok: false, error: result.error });

    const parsed = extractJsonBlock(result.text);
    if (parsed && typeof parsed.reply === 'string') {
      return res.status(200).json({
        ok: true,
        model: result.model,
        reply: parsed.reply,
        actions: Array.isArray(parsed.actions) ? parsed.actions : []
      });
    }
    return res.status(200).json({
      ok: true,
      model: result.model,
      reply: result.text || 'Done.',
      actions: []
    });
  }

  if (action === 'home_brief') {
    const context = body.context && typeof body.context === 'object' ? body.context : {};
    const prompt = `You are a growth & content strategist for a B2B marketing team.
Based on the workspace's past 14 days data, competitors, traffic, buyer intent, and errors, generate concrete content ideas and strategic insights.
Workspace context:
${JSON.stringify(context, null, 2)}

Return ONLY valid JSON with this exact shape:
{
  "contentSuggestions": [
    {
      "title": "Specific, high-converting content title",
      "format": "Comparison" | "Guide" | "Case Study" | "LinkedIn Post" | "Landing Page",
      "angle": "Competitor / Market angle in 1 short phrase",
      "reason": "1 concise sentence explaining why this will perform based on competitors/market/intent"
    }
  ],
  "insights": [
    "1 concise, actionable insight based on the 14-day metrics, channel efficiency, or market signals"
  ]
}
Provide 4 contentSuggestions and 3 insights.`;

    const result = await runInteraction(prompt, apiKey, false);
    if (!result.ok) return res.status(502).json({ ok: false, error: result.error });

    const parsed = extractJsonBlock(result.text);
    if (!parsed) {
      return res.status(200).json({ ok: true, model: result.model, contentSuggestions: [], insights: [] });
    }
    return res.status(200).json({
      ok: true,
      model: result.model,
      contentSuggestions: Array.isArray(parsed.contentSuggestions) ? parsed.contentSuggestions.slice(0, 5) : [],
      insights: Array.isArray(parsed.insights) ? parsed.insights.slice(0, 4) : []
    });
  }

  if (action === 'note_assist') {
    const text = String(body.text || body.message || '').trim();
    const mode = String(body.mode || 'improve').trim();
    if (!text) {
      return res.status(400).json({ ok: false, error: 'Text is required.' });
    }
    const promptsByMode = {
      improve: `Improve the clarity, flow, and tone of the following text while preserving its original meaning and language. Return ONLY the improved text without quotes or commentary:\n\n${text}`,
      spellcheck: `Fix any spelling, grammar, and punctuation errors in the following text while keeping the exact tone, structure, and language. Return ONLY the corrected text without quotes or commentary:\n\n${text}`,
      rewrite: `Rewrite the following text so it is sharper, clearer, and more engaging while preserving its meaning and language. Return ONLY the rewritten text without quotes or commentary:\n\n${text}`,
      summarize: `Summarize the following text into a concise, clear 2-4 sentence summary in the same language. Return ONLY the summary without quotes or commentary:\n\n${text}`
    };
    const prompt = promptsByMode[mode] || promptsByMode.improve;
    const result = await runInteraction(prompt, apiKey, false);
    if (!result.ok) return res.status(502).json({ ok: false, error: result.error });
    return res.status(200).json({
      ok: true,
      model: result.model,
      reply: result.text || ''
    });
  }

  if (action === 'dictionary_suggest') {
    const ordbokUrl = String(body.ordbokUrl || 'https://www.bxlogistics.no/ordbok').trim();
    const faqUrl = String(body.faqUrl || 'https://www.bxlogistics.no/faq').trim();
    const existingKeywords = Array.isArray(body.existingKeywords) ? body.existingKeywords.slice(0, 60) : [];
    const existingPrompts = Array.isArray(body.existingPrompts) ? body.existingPrompts.slice(0, 60) : [];
    const ordbokTerms = Array.isArray(body.ordbokTerms) ? body.ordbokTerms.slice(0, 80) : [];
    const faqQuestions = Array.isArray(body.faqQuestions) ? body.faqQuestions.slice(0, 80) : [];

    const prompt = `You are a Norwegian B2B logistics & WMS SEO/AEO strategist for BxLogistics (${ordbokUrl} and ${faqUrl}).
Compare the Ordbok (Dictionary) terms against the FAQ questions and existing tracked keywords/prompts:
- Existing tracked keywords: ${JSON.stringify(existingKeywords)}
- Existing tracked prompts: ${JSON.stringify(existingPrompts)}
- Live Ordbok terms found: ${JSON.stringify(ordbokTerms)}
- Live FAQ questions found: ${JSON.stringify(faqQuestions)}

Suggest:
1. 6 high-value logistics/WMS keywords missing from Ordbok or that should be connected to ${ordbokUrl}.
2. 6 high-intent customer/AI search prompts missing from FAQ or that should be added to ${faqUrl}.

Return ONLY valid JSON with this exact shape:
{
  "suggestedKeywords": [
    { "keyword": "Norwegian or English term", "category": "WMS & Lager", "reason": "1 concise sentence why to add to Ordbok" }
  ],
  "suggestedPrompts": [
    { "prompt": "Natural question a buyer or AI user asks", "topic": "FAQ Topic", "reason": "1 concise sentence why to add to FAQ" }
  ]
}`;

    const result = await runInteraction(prompt, apiKey, true);
    if (!result.ok) return res.status(502).json({ ok: false, error: result.error });
    const parsed = extractJsonBlock(result.text);
    if (!parsed) {
      return res.status(502).json({ ok: false, error: 'Could not parse AI suggestions from Gemini.' });
    }
    return res.status(200).json({
      ok: true,
      model: result.model,
      suggestedKeywords: Array.isArray(parsed.suggestedKeywords) ? parsed.suggestedKeywords.slice(0, 8) : [],
      suggestedPrompts: Array.isArray(parsed.suggestedPrompts) ? parsed.suggestedPrompts.slice(0, 8) : []
    });
  }

  if (action === 'social_insights') {
    const profileName = String(body.profileName || 'LinkedIn').trim();
    const platform = String(body.platform || 'linkedin').trim();
    const summary = body.summary && typeof body.summary === 'object' ? body.summary : {};

    const prompt = `You are a sharp B2B social media strategist analyzing exported ${platform} analytics for "${profileName}".
Here is the exact aggregated data from the user's uploaded export:
${JSON.stringify(summary)}

Produce 6 concrete, high-signal Findings & Recommendations cards directly grounded in the numbers above (never invent numbers — cite ONLY numbers present in the data).
Cover categories such as: Paid (organic vs sponsored efficiency), Trend (first half vs second half / monthly momentum), Format (clicks vs reactions or post types), Content (top posts/spike drivers), Cadence (quietest months or posting rhythm), and Dialog (comments, reposts, conversation rate).

Each card MUST have:
- "tag": 1-word label (e.g. "Paid", "Trend", "Format", "Content", "Cadence", "Dialog")
- "tone": "rose" (warning/inefficiency), "amber" (opportunity/gap), or "emerald" (strength/working well)
- "title": sharp 4-10 word headline takeaway
- "body": 2-4 crisp sentences citing exact numbers from the data and ending with a clear "Recommendation: ..." sentence.

Return ONLY valid JSON with this exact shape:
{
  "findings": [
    { "tag": "Paid", "tone": "rose", "title": "...", "body": "..." }
  ]
}`;

    const result = await runInteraction(prompt, apiKey, false);
    if (!result.ok) return res.status(502).json({ ok: false, error: result.error });
    const parsed = extractJsonBlock(result.text);
    const findings = Array.isArray(parsed?.findings) ? parsed.findings.slice(0, 6) : [];
    if (!findings.length) {
      return res.status(502).json({ ok: false, error: 'Could not parse social insights from Gemini.' });
    }
    return res.status(200).json({
      ok: true,
      model: result.model,
      findings
    });
  }

  if (action === 'marketing_analysis') {
    const accountName = String(body.accountName || body.sourceLabel || 'Ad Account').trim();
    const platform = String(body.platform || 'ads').trim();
    const currency = String(body.currency || 'kr').trim();
    const summary = body.summary && typeof body.summary === 'object' ? body.summary : {};

    const prompt = `You are a sharp B2B performance marketing & paid-media strategist analyzing exported ${platform} ad performance for "${accountName}" (currency: ${currency}).
Here is the exact aggregated data from the user's uploaded ad export:
${JSON.stringify(summary)}

Produce 6 concrete, high-signal Findings & Recommendations cards directly grounded in the numbers above (never invent numbers — cite ONLY numbers present in the data).
Cover categories such as: Efficiency (spend vs conversions / ROAS), CPA (cost per conversion / lead across campaigns or months), Format (ad format or campaign objective performance — e.g. Search vs Video vs Lead Gen), Campaign (best vs weakest campaigns / wasted spend with 0 conversions), Trend (first half vs second half or monthly momentum), and Cadence (best weekdays or quiet/expensive months).

Each card MUST have:
- "tag": 1-word label (e.g. "Efficiency", "CPA", "Format", "Campaign", "Trend", "Cadence")
- "tone": "rose" (warning/wasted spend), "amber" (opportunity/optimization), or "emerald" (strength/winning lever)
- "title": sharp 4-10 word headline takeaway
- "body": 2-4 crisp sentences citing exact numbers from the data and ending with a clear "Recommendation: ..." sentence.

Return ONLY valid JSON with this exact shape:
{
  "findings": [
    { "tag": "Efficiency", "tone": "emerald", "title": "...", "body": "..." }
  ]
}`;

    const result = await runInteraction(prompt, apiKey, false);
    if (!result.ok) return res.status(502).json({ ok: false, error: result.error });
    const parsed = extractJsonBlock(result.text);
    const findings = Array.isArray(parsed?.findings) ? parsed.findings.slice(0, 6) : [];
    if (!findings.length) {
      return res.status(502).json({ ok: false, error: 'Could not parse ad insights from Gemini.' });
    }
    return res.status(200).json({
      ok: true,
      model: result.model,
      findings
    });
  }

  return res.status(400).json({ ok: false, error: `Unknown action: ${action}` });
}
