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

  const token = String(body.accessToken || process.env.META_ACCESS_TOKEN || '').trim();
  if (!token) {
    return res.status(400).json({ ok: false, error: 'Missing Meta Graph API access token.' });
  }

  const year = String(body.year || new Date().getFullYear());
  const requestedAccountId = String(body.accountId || '').trim();
  const graphBase = 'https://graph.facebook.com/v21.0';

  async function graphGet(pathAndQuery) {
    const sep = pathAndQuery.includes('?') ? '&' : '?';
    const url = `${graphBase}${pathAndQuery}${sep}access_token=${encodeURIComponent(token)}`;
    const r = await fetch(url);
    const json = await r.json().catch(() => ({}));
    if (!r.ok || json.error) {
      throw new Error(json?.error?.message || `Meta Graph API HTTP ${r.status}`);
    }
    return json;
  }

  try {
    const me = await graphGet('/me?fields=id,name').catch(() => null);

    let adAccounts = [];
    try {
      const accRes = await graphGet('/me/adaccounts?fields=id,name,account_status,currency&limit=10');
      adAccounts = Array.isArray(accRes.data) ? accRes.data : [];
    } catch {}

    let pages = [];
    try {
      const pgRes = await graphGet('/me/accounts?fields=id,name,fan_count,followers_count,instagram_business_account{id,username,followers_count,media_count}&limit=10');
      pages = Array.isArray(pgRes.data) ? pgRes.data : [];
    } catch {}

    const targetAcc = requestedAccountId
      ? (adAccounts.find(a => a.id === requestedAccountId) || { id: requestedAccountId, name: requestedAccountId })
      : (adAccounts.find(a => a.account_status === 1) || adAccounts[0] || null);

    const monthlySpend = Array(12).fill(0);
    const monthlyImpressions = Array(12).fill(0);
    const monthlyClicks = Array(12).fill(0);
    const monthlyCtr = Array(12).fill(0);
    const monthlyLeads = Array(12).fill(0);
    const monthlyConversions = Array(12).fill(0);
    let totalSpend = 0;
    let totalImpressions = 0;
    let totalClicks = 0;
    let totalLeads = 0;
    let totalConversions = 0;
    let campaigns = [];

    if (targetAcc && targetAcc.id) {
      const actId = targetAcc.id.startsWith('act_') ? targetAcc.id : `act_${targetAcc.id}`;
      const since = `${year}-01-01`;
      const until = `${year}-12-31`;
      const timeRange = encodeURIComponent(JSON.stringify({ since, until }));

      try {
        const ins = await graphGet(`/${actId}/insights?time_range=${timeRange}&time_increment=monthly&fields=spend,impressions,clicks,ctr,actions&limit=24`);
        const rows = Array.isArray(ins.data) ? ins.data : [];
        rows.forEach(row => {
          const dt = row.date_start ? new Date(row.date_start) : null;
          const m = dt && !isNaN(dt.getTime()) ? dt.getMonth() : -1;
          const sp = Number(row.spend) || 0;
          const imp = Number(row.impressions) || 0;
          const clk = Number(row.clicks) || 0;
          const actions = Array.isArray(row.actions) ? row.actions : [];
          const leadAct = actions.find(a =>
            a.action_type === 'lead' ||
            a.action_type === 'onsite_conversion.lead_grouped' ||
            a.action_type === 'offsite_conversion.fb_pixel_lead'
          );
          const convAct = actions.find(a =>
            a.action_type === 'offsite_conversion.fb_pixel_purchase' ||
            a.action_type === 'purchase' ||
            a.action_type === 'complete_registration' ||
            a.action_type === 'offsite_conversion.fb_pixel_complete_registration'
          );
          const lds = leadAct ? (Number(leadAct.value) || 0) : 0;
          const conv = convAct ? (Number(convAct.value) || 0) : lds;

          totalSpend += sp;
          totalImpressions += imp;
          totalClicks += clk;
          totalLeads += lds;
          totalConversions += conv;
          if (m >= 0 && m < 12) {
            monthlySpend[m] += Math.round(sp);
            monthlyImpressions[m] += Math.round(imp);
            monthlyClicks[m] += Math.round(clk);
            monthlyLeads[m] += Math.round(lds);
            monthlyConversions[m] += Math.round(conv);
          }
        });
        for (let m = 0; m < 12; m++) {
          if (monthlyImpressions[m] > 0) {
            monthlyCtr[m] = Number(((monthlyClicks[m] / monthlyImpressions[m]) * 100).toFixed(2));
          }
        }
      } catch {}

      try {
        const cmp = await graphGet(`/${actId}/campaigns?fields=id,name,status,objective,daily_budget,lifetime_budget&limit=20`);
        campaigns = Array.isArray(cmp.data) ? cmp.data : [];
      } catch {}
    }

    if (!me && adAccounts.length === 0 && pages.length === 0) {
      return res.status(400).json({ ok: false, error: 'Token could not access /me, /me/adaccounts, or /me/accounts. Check Meta Graph API permissions (ads_read, pages_read_engagement).' });
    }

    return res.status(200).json({
      ok: true,
      user: me,
      adAccounts,
      activeAccount: targetAcc,
      pages,
      year,
      totalSpend: Math.round(totalSpend),
      totalImpressions,
      totalClicks,
      totalLeads: Math.round(totalLeads),
      totalConversions: Math.round(totalConversions),
      monthlySpend,
      monthlyImpressions,
      monthlyClicks,
      monthlyCtr,
      monthlyLeads,
      monthlyConversions,
      campaigns
    });
  } catch (err) {
    return res.status(502).json({ ok: false, error: err?.message || 'Meta Graph API sync failed' });
  }
}
