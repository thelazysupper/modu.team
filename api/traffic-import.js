function normalizeDomain(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .split(':')[0];
}

function getSupabaseEnv() {
  const url = process.env.SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || process.env.PUBLIC_SUPABASE_ANON_KEY || process.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
  return { url: url.replace(/\/$/, ''), key };
}

function normalizeChannel(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return 'direct';
  if (/(ai|chatgpt|openai|perplexity|claude|gemini|copilot)/.test(s)) return 'ai';
  if (/(organic search|search|google|bing|duckduckgo|yahoo)/.test(s)) return 'search';
  if (/(paid|cpc|ppc|ads|adwords|paid social|paid search)/.test(s)) return 'paid';
  if (/(social|facebook|instagram|linkedin|tiktok|twitter|x\.com|youtube)/.test(s)) return 'social';
  if (/(referral|ref)/.test(s)) return 'referral';
  return 'direct';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const body = req.body || {};
  const domain = normalizeDomain(body.domain);
  const entries = Array.isArray(body.entries) ? body.entries : [];
  if (!domain) return res.status(400).json({ ok: false, error: 'Missing domain' });
  if (!entries.length) return res.status(400).json({ ok: false, error: 'No traffic entries provided' });

  const rows = [];
  const maxRows = 10000;
  const importBatchId = Date.now().toString(36);

  for (let i = 0; i < entries.length; i++) {
    const e = entries[i] || {};
    const dateStr = String(e.date || '').trim().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) continue;
    const count = Math.max(0, Math.min(5000, Math.round(Number(e.visits) || 0)));
    if (!count) continue;

    let path = String(e.path || '/').trim() || '/';
    if (!path.startsWith('/')) path = '/' + path;
    const channel = normalizeChannel(e.channel);
    const device = ['Desktop', 'Mobile', 'Tablet'].includes(e.device) ? e.device : 'Desktop';
    const country = String(e.country || 'NO').trim().slice(0, 8) || 'NO';
    const referrerHost = String(e.referrer || '').trim().slice(0, 120);
    const createdAt = `${dateStr}T12:00:00.000Z`;

    for (let k = 0; k < count; k++) {
      if (rows.length >= maxRows) break;
      const vid = `imp_${importBatchId}_${i}_${k}`;
      rows.push({
        domain,
        event_type: 'pageview',
        path,
        title: path,
        channel,
        referrer_host: referrerHost,
        device,
        country,
        visitor_id: vid,
        session_id: vid,
        duration_sec: 0,
        created_at: createdAt
      });
    }
    if (rows.length >= maxRows) break;
  }

  if (!rows.length) {
    return res.status(400).json({ ok: false, error: 'No valid date + visit rows found' });
  }

  const { url, key } = getSupabaseEnv();
  if (!url || !key) {
    return res.status(200).json({ ok: true, setupRequired: true, inserted: 0, rows });
  }

  try {
    const chunkSize = 500;
    let inserted = 0;
    for (let i = 0; i < rows.length; i += chunkSize) {
      const chunk = rows.slice(i, i + chunkSize);
      const r = await fetch(`${url}/rest/v1/traffic_events`, {
        method: 'POST',
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify(chunk)
      });
      if (!r.ok) {
        const errTxt = await r.text();
        return res.status(500).json({ ok: false, error: `Supabase insert failed (${r.status}): ${errTxt.slice(0, 160)}` });
      }
      inserted += chunk.length;
    }
    return res.status(200).json({ ok: true, setupRequired: false, inserted });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Import failed' });
  }
}
