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

  const accessToken = String(body.accessToken || process.env.GOOGLE_ADS_ACCESS_TOKEN || '').trim();
  const developerToken = String(body.developerToken || process.env.GOOGLE_ADS_DEVELOPER_TOKEN || '').trim();
  const loginCustomerId = String(body.loginCustomerId || process.env.GOOGLE_ADS_LOGIN_CUSTOMER_ID || '').replace(/-/g, '').trim();
  let customerId = String(body.customerId || body.accountId || process.env.GOOGLE_ADS_CUSTOMER_ID || '').replace(/-/g, '').trim();
  const year = String(body.year || new Date().getFullYear());

  if (!accessToken) {
    return res.status(400).json({ ok: false, error: 'Missing Google Ads OAuth access token.' });
  }
  if (!developerToken) {
    return res.status(400).json({ ok: false, error: 'Missing Google Ads Developer Token (add it in Endpoint / Dev Token or set GOOGLE_ADS_DEVELOPER_TOKEN).' });
  }

  const apiBase = 'https://googleads.googleapis.com/v18';
  const baseHeaders = {
    Authorization: `Bearer ${accessToken}`,
    'developer-token': developerToken,
    'Content-Type': 'application/json'
  };
  if (loginCustomerId) {
    baseHeaders['login-customer-id'] = loginCustomerId;
  }

  try {
    let accessibleCustomers = [];
    if (!customerId) {
      const listRes = await fetch(`${apiBase}/customers:listAccessibleCustomers`, { headers: baseHeaders });
      const listJson = await listRes.json().catch(() => ({}));
      if (!listRes.ok || listJson.error) {
        throw new Error(listJson?.error?.message || `Google Ads API HTTP ${listRes.status}`);
      }
      accessibleCustomers = (listJson.resourceNames || []).map(rn => rn.replace('customers/', ''));
      customerId = accessibleCustomers[0] || '';
    }

    if (!customerId) {
      return res.status(400).json({ ok: false, error: 'No Google Ads Customer ID found. Add your Customer ID (e.g. 123-456-7890) in Ad Account ID.' });
    }

    async function gaqlSearch(query) {
      const r = await fetch(`${apiBase}/customers/${customerId}/googleAds:search`, {
        method: 'POST',
        headers: baseHeaders,
        body: JSON.stringify({ query })
      });
      const json = await r.json().catch(() => ({}));
      if (!r.ok || json.error) {
        throw new Error(json?.error?.message || `Google Ads GAQL HTTP ${r.status}`);
      }
      return Array.isArray(json.results) ? json.results : [];
    }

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

    const since = `${year}-01-01`;
    const until = `${year}-12-31`;
    const monthlyRows = await gaqlSearch(
      `SELECT segments.month, metrics.cost_micros, metrics.impressions, metrics.clicks, metrics.conversions FROM customer WHERE segments.date BETWEEN '${since}' AND '${until}'`
    ).catch(() => []);

    monthlyRows.forEach(row => {
      const segMonth = row?.segments?.month || '';
      const dt = segMonth ? new Date(segMonth) : null;
      const m = dt && !isNaN(dt.getTime()) ? dt.getMonth() : -1;
      const sp = (Number(row?.metrics?.costMicros || row?.metrics?.cost_micros) || 0) / 1_000_000;
      const imp = Number(row?.metrics?.impressions) || 0;
      const clk = Number(row?.metrics?.clicks) || 0;
      const conv = Number(row?.metrics?.conversions) || 0;

      totalSpend += sp;
      totalImpressions += imp;
      totalClicks += clk;
      totalConversions += conv;
      totalLeads += conv;

      if (m >= 0 && m < 12) {
        monthlySpend[m] += Math.round(sp);
        monthlyImpressions[m] += Math.round(imp);
        monthlyClicks[m] += Math.round(clk);
        monthlyConversions[m] += Math.round(conv);
        monthlyLeads[m] += Math.round(conv);
      }
    });

    for (let m = 0; m < 12; m++) {
      if (monthlyImpressions[m] > 0) {
        monthlyCtr[m] = Number(((monthlyClicks[m] / monthlyImpressions[m]) * 100).toFixed(2));
      }
    }

    const campRows = await gaqlSearch(
      `SELECT campaign.id, campaign.name, campaign.status, campaign.advertising_channel_type FROM campaign WHERE campaign.status != 'REMOVED' ORDER BY campaign.id LIMIT 20`
    ).catch(() => []);

    campaigns = campRows.map(r => ({
      id: r?.campaign?.id || '',
      name: r?.campaign?.name || 'Campaign',
      status: r?.campaign?.status || 'UNKNOWN',
      objective: r?.campaign?.advertisingChannelType || r?.campaign?.advertising_channel_type || 'SEARCH'
    }));

    return res.status(200).json({
      ok: true,
      account: { id: customerId, name: `Google Ads (${customerId})` },
      accounts: accessibleCustomers.map(id => ({ id, name: `Google Ads (${id})` })),
      campaigns,
      totalSpend: Math.round(totalSpend),
      totalImpressions: Math.round(totalImpressions),
      totalClicks: Math.round(totalClicks),
      totalLeads: Math.round(totalLeads),
      totalConversions: Math.round(totalConversions),
      monthlySpend,
      monthlyImpressions,
      monthlyClicks,
      monthlyCtr,
      monthlyLeads,
      monthlyConversions
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: err?.message || 'Google Ads sync failed'
    });
  }
}
