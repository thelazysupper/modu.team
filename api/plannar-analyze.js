import { GoogleGenAI } from '@google/genai';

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

function extractGeminiError(err) {
  const tryParse = raw => {
    if (!raw) return '';
    if (typeof raw === 'object') return raw?.error?.message || raw?.message || '';
    try {
      const p = JSON.parse(String(raw));
      return Array.isArray(p) ? (p[0]?.error?.message || p[0]?.message || '') : (p?.error?.message || p?.message || '');
    } catch {
      return '';
    }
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

const VALID_TARGETS = new Set([
  'calendar',
  'notes',
  'keyword',
  'dictionary_kw',
  'dictionary_faq',
  'event',
  'ux'
]);

const TARGET_LABELS = {
  calendar: 'Marketing Plan',
  notes: 'Notes',
  keyword: 'Keyword Catcher',
  dictionary_kw: 'Dictionary / Ordbok',
  dictionary_faq: 'Dictionary / FAQ',
  event: 'Events',
  ux: 'UX & Web'
};

const VALID_RECURRENCES = new Set([
  'none',
  'weekly',
  'biweekly',
  'twice_monthly',
  'monthly',
  'quarterly'
]);

function detectRecurrenceFromText(text) {
  const t = String(text || '').toLowerCase();
  if (/(\b2\s*(?:x|ganger|times)\b|to ganger|twice\s*(?:a|per)\s*month|2\/mnd|2\/mo|twice[_ -]monthly)/i.test(t)) return 'twice_monthly';
  if (/(annenhver uke|every\s*2\s*weeks?|every other week|bi[- ]?weekly|fortnightly)/i.test(t)) return 'biweekly';
  if (/(hver uke|ukentlig|\bweekly\b|1\s*x\/?(?:uke|wk)|once a week)/i.test(t)) return 'weekly';
  if (/(hvert kvartal|kvartalsvis|\bquarterly\b)/i.test(t)) return 'quarterly';
  if (/(hver m(?:å|a)ned|m(?:å|a)nedlig|\bmonthly\b|1\s*x\/?(?:mnd|mo)|once a month)/i.test(t)) return 'monthly';
  if (/(fast serie|recurring series|ongoing series)/i.test(t)) return 'twice_monthly';
  return 'none';
}

function getDateSpanDays(startIso, endIso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startIso) || !/^\d{4}-\d{2}-\d{2}$/.test(endIso)) return 0;
  const s = new Date(`${startIso}T00:00:00Z`).getTime();
  const e = new Date(`${endIso}T00:00:00Z`).getTime();
  return Math.round((e - s) / 86400000);
}

function sanitizeSuggestions(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .map((s, idx) => {
      const target = VALID_TARGETS.has(String(s?.target || '').trim()) ? String(s.target).trim() : 'notes';
      const title = String(s?.title || '').trim();
      if (!title) return null;
      const channels = Array.isArray(s?.channels)
        ? s.channels.map(c => String(c || '').trim()).filter(Boolean).slice(0, 6)
        : [];
      const startDate = /^\d{4}-\d{2}-\d{2}$/.test(String(s?.startDate || '')) ? String(s.startDate) : '';
      const endDate = /^\d{4}-\d{2}-\d{2}$/.test(String(s?.endDate || '')) ? String(s.endDate) : '';
      const body = String(s?.body || s?.content || '').trim();
      const reason = String(s?.reason || '').trim();
      let recurrence = VALID_RECURRENCES.has(String(s?.recurrence || '').trim())
        ? String(s.recurrence).trim()
        : 'none';
      const category = ['Campaign', 'Event', 'Content'].includes(s?.category) ? s.category : 'Content';
      if (target === 'calendar' && recurrence === 'none' && getDateSpanDays(startDate, endDate) > 14) {
        const inferred = detectRecurrenceFromText(`${title} ${body} ${reason}`);
        if (inferred !== 'none') recurrence = inferred;
      }
      return {
        id: `pl_sug_${Date.now()}_${idx}`,
        target,
        targetLabel: TARGET_LABELS[target] || 'Notes',
        title,
        category,
        channels,
        status: ['Idea', 'Planned', 'Scheduled', 'In Progress'].includes(s?.status) ? s.status : 'Planned',
        startDate,
        endDate,
        recurrence,
        body,
        reason,
        priority: ['High', 'Medium', 'Quick Win'].includes(s?.priority) ? s.priority : 'Medium',
        location: String(s?.location || '').trim(),
        keywordCategory: String(s?.keywordCategory || s?.topic || 'Content Plan').trim(),
        contentType: ['Artikkel', 'FAQ', 'Ordbok'].includes(s?.contentType) ? s.contentType : 'Artikkel'
      };
    })
    .filter(Boolean)
    .slice(0, 12);
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST' });

  const body = req.body || {};
  const userPrompt = String(body.userPrompt || '').trim();
  const documentText = String(body.documentText || '').slice(0, 60000);
  const files = Array.isArray(body.files) ? body.files.slice(0, 4) : [];
  const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
  const workspace = body.workspaceContext || {};
  const todayIso = new Date().toISOString().slice(0, 10);

  if (!userPrompt && !documentText && !files.length) {
    return res.status(400).json({ ok: false, error: 'Attach a document or write a message first.' });
  }

  const keys = [];
  const rawKey = String(body.geminiApiKey || '').trim();
  const envKey = String(process.env.GEMINI_API_KEY || '').trim();
  const isOkKey = k => k.length >= 16 && !/^(EAA|ya29\.|sk-|ghp_|gho_|pat-|xoxb-)/i.test(k);
  if (isOkKey(rawKey)) keys.push(rawKey);
  if (isOkKey(envKey) && !keys.includes(envKey)) keys.push(envKey);
  if (!keys.length) {
    return res.status(400).json({
      ok: false,
      error: 'Missing valid Gemini API key. Add your Gemini key in Settings → APIs.'
    });
  }

  const ctxSummary = [
    workspace.companyName ? `Company: ${workspace.companyName}` : '',
    workspace.website ? `Website: ${workspace.website}` : '',
    Array.isArray(workspace.channels) && workspace.channels.length ? `Available channels: ${workspace.channels.slice(0, 12).join(', ')}` : '',
    Array.isArray(workspace.existingPlanTitles) && workspace.existingPlanTitles.length ? `Existing Marketing Plan items: ${workspace.existingPlanTitles.slice(0, 15).join(' | ')}` : '',
    Array.isArray(workspace.existingNoteTitles) && workspace.existingNoteTitles.length ? `Existing Notes: ${workspace.existingNoteTitles.slice(0, 15).join(' | ')}` : '',
    Array.isArray(workspace.existingKeywords) && workspace.existingKeywords.length ? `Tracked SEO keywords: ${workspace.existingKeywords.slice(0, 20).join(', ')}` : '',
    Array.isArray(workspace.existingEvents) && workspace.existingEvents.length ? `Existing Events: ${workspace.existingEvents.slice(0, 10).join(' | ')}` : ''
  ].filter(Boolean).join('\n');

  const historyText = history.length
    ? history.map(h => `${h.role === 'user' ? 'User' : 'Plannar'}: ${String(h.text || '').slice(0, 800)}`).join('\n')
    : '';

  const systemPrompt = `You are Plannar, an intelligent content & marketing workspace planner integrated with Gemini.
Today's date is ${todayIso}.

Your job: Read the user's uploaded document(s) and/or message, understand what matters, and recommend concrete places across the system where content should be added.

Available destination targets (use exact "target" values):
- "calendar": Marketing Plan (Campaign, Event, or Content item with optional multiple "channels", "status": "Idea"|"Planned"|"Scheduled"|"In Progress", "startDate" & "endDate" as YYYY-MM-DD, optional "recurrence": "none"|"weekly"|"biweekly"|"twice_monthly"|"monthly"|"quarterly", and "body" notes).
  IMPORTANT CALENDAR RULE: For recurring series (e.g. "2 times a month", "twice monthly", "fast serie", "weekly", "every 2 weeks", "monthly"), ALWAYS set "recurrence" ("twice_monthly", "biweekly", "weekly", "monthly", or "quarterly") so it appears only on its scheduled cadence — NEVER treat a recurring series as an everyday block. Use "recurrence": "none" with startDate !== endDate only for genuine multi-day campaigns or conferences.
- "notes": Notes document (meeting brief, strategy memo, content draft, launch checklist — include a well-structured markdown/plain-text "body").
- "keyword": SEO Keyword Catcher (target keyword phrase as "title", "keywordCategory", "contentType": "Artikkel"|"FAQ"|"Ordbok").
- "dictionary_kw": SEO Dictionary / Ordbok glossary term ("title" = term, "body" = concise definition idea).
- "dictionary_faq": SEO Dictionary / FAQ question ("title" = full question, "body" = concise suggested answer).
- "event": Events table (webinar, expo, roundtable, launch event — include "startDate", optional "location").
- "ux": Website UX & Improvements (actionable website/landing page improvement idea).

Workspace Context (avoid duplicating items that already exist):
${ctxSummary || '(No workspace context provided yet.)'}

${historyText ? `Recent conversation:\n${historyText}\n` : ''}
${userPrompt ? `User instruction: ${userPrompt}` : 'User uploaded document(s) and wants smart suggestions for where to add content throughout the system.'}
${documentText ? `\n--- UPLOADED DOCUMENT CONTENT ---\n${documentText}\n--- END DOCUMENT ---` : ''}

Respond ONLY with valid JSON (no markdown commentary outside JSON) in this exact schema:
{
  "reply": "A concise, helpful 2-4 sentence summary of the document and your top recommendations.",
  "suggestions": [
    {
      "target": "calendar | notes | keyword | dictionary_kw | dictionary_faq | event | ux",
      "title": "Short, clear title / keyword / question",
      "category": "Campaign | Event | Content",
      "channels": ["LinkedIn", "Blog / SEO"],
      "status": "Planned",
      "startDate": "YYYY-MM-DD or empty string",
      "endDate": "YYYY-MM-DD or empty string",
      "recurrence": "none | weekly | biweekly | twice_monthly | monthly | quarterly",
      "body": "Ready-to-use content, brief, definition, or answer",
      "reason": "One short sentence explaining why this fits here",
      "priority": "High | Medium | Quick Win",
      "location": "Optional location for events",
      "keywordCategory": "Optional category for keywords",
      "contentType": "Artikkel | FAQ | Ordbok"
    }
  ]
}
Keep suggestions crisp, specific, grounded in the document, and max 8–10 highest-value items. Match the document's language where appropriate (e.g., Norwegian terms/questions if the document is Norwegian).`;

  const models = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];
  let lastErr = '';

  // Build multimodal input if PDF/binary inline files were sent
  const binaryFiles = files.filter(f => f && f.base64 && f.mimeType);
  const inputPayload = binaryFiles.length
    ? [
        ...binaryFiles.map(f => ({
          type: 'document',
          data: f.base64,
          mime_type: f.mimeType
        })),
        { type: 'text', text: systemPrompt }
      ]
    : systemPrompt;

  for (const key of keys) {
    const client = new GoogleGenAI({ apiKey: key });
    let authFailed = false;
    for (const model of models) {
      try {
        const interaction = await client.interactions.create({
          model,
          input: inputPayload
        });
        const rawText = (interaction.output_text || '').trim();
        const parsed = extractJsonBlock(rawText);
        if (parsed) {
          return res.status(200).json({
            ok: true,
            model,
            reply: String(parsed.reply || 'Here is where I recommend adding this content across your workspace.').trim(),
            suggestions: sanitizeSuggestions(parsed.suggestions)
          });
        }
        return res.status(200).json({
          ok: true,
          model,
          reply: rawText || 'I reviewed your document, but no structured suggestions were returned.',
          suggestions: []
        });
      } catch (err) {
        const status = err?.statusCode || err?.status || 0;
        lastErr = extractGeminiError(err);
        if (status === 401 || status === 403 || /Invalid Gemini API key|API[_\s]?KEY[_\s]?INVALID/i.test(lastErr)) {
          authFailed = true;
          break;
        }
        if (status === 400 || status === 404 || status === 429 || status >= 500 || /503|high demand|no longer available|not found|not supported|service_unavailable/i.test(lastErr)) {
          continue;
        }
        return res.status(502).json({ ok: false, error: lastErr });
      }
    }
    if (!authFailed) break;
  }

  return res.status(502).json({ ok: false, error: lastErr || 'Gemini analysis failed.' });
}
