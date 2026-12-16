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

function getRangeDays(range) {
  if (range === '7d') return 7;
  if (range === '90d') return 90;
  if (range === '12m') return 365;
  return 30;
}

function getCountryName(code) {
  const map = {
    NO: 'Norway', SE: 'Sweden', DK: 'Denmark', FI: 'Finland',
    US: 'United States', GB: 'United Kingdom', DE: 'Germany',
    FR: 'France', NL: 'Netherlands', CA: 'Canada', AU: 'Australia'
  };
  return map[code] || (code && code !== 'Unknown' ? code : 'Unknown');
}

function parseRowMeta(r) {
  if (r.meta && typeof r.meta === 'object') return r.meta;
  if (typeof r.title === 'string') {
    const idx = r.title.indexOf('||co:');
    if (idx !== -1) {
      try {
        const c = JSON.parse(r.title.slice(idx + 5));
        return { org: c.o || '', orgDomain: c.d || '', city: c.c || '', countryName: c.k || '', isIsp: Boolean(c.i) };
      } catch {}
    }
    if (r.title.trim().startsWith('{')) {
      try { return JSON.parse(r.title); } catch {}
    }
  }
  return {};
}

function createEmptyBehavior() {
  return {
    totalClicks: 0,
    rageClicks: 0,
    deadClicks: 0,
    scrollValues: [],
    clickPoints: [],
    elementMap: {},
    deviceMap: {
      Desktop: { clicks: 0, scrolls: [] },
      Mobile: { clicks: 0, scrolls: [] },
      Tablet: { clicks: 0, scrolls: [] }
    },
    recentEvents: []
  };
}

function finalizeBehavior(b) {
  const scrollCnt = b.scrollValues.length;
  const avgScrollDepth = scrollCnt ? Math.round(b.scrollValues.reduce((a, v) => a + v, 0) / scrollCnt) : 0;
  const pctAt = (threshold) => scrollCnt
    ? Math.round((b.scrollValues.filter(v => v >= threshold).length / scrollCnt) * 100)
    : 0;
  const deviceBehavior = ['Desktop', 'Mobile', 'Tablet'].map(dev => {
    const d = b.deviceMap[dev] || { clicks: 0, scrolls: [] };
    const avgSc = d.scrolls.length ? Math.round(d.scrolls.reduce((a, v) => a + v, 0) / d.scrolls.length) : 0;
    return { device: dev, clicks: d.clicks, avgScroll: avgSc, scrollSamples: d.scrolls.length };
  });
  return {
    totalClicks: b.totalClicks,
    rageClicks: b.rageClicks,
    deadClicks: b.deadClicks,
    avgScrollDepth,
    scrollSamples: scrollCnt,
    scrollFunnel: {
      p25: pctAt(25),
      p50: pctAt(50),
      p75: pctAt(75),
      p100: pctAt(95)
    },
    clickPoints: b.clickPoints.slice(-400),
    topElements: Object.values(b.elementMap)
      .sort((a, b2) => b2.clicks - a.clicks)
      .slice(0, 8),
    deviceBehavior,
    recentEvents: b.recentEvents.slice(-20).reverse()
  };
}

function aggregateTrafficRows(rows, range) {
  const pageviews = rows.filter(r => !r.event_type || r.event_type === 'pageview');
  const durations = rows.filter(r => r.event_type === 'duration' && r.duration_sec > 0);
  const clickEvents = rows.filter(r => r.event_type === 'click' || r.event_type === 'rage_click' || r.event_type === 'dead_click');
  const scrollEvents = rows.filter(r => r.event_type === 'scroll');

  const totalVisits = pageviews.length;
  const visitors = new Set(pageviews.map(r => r.visitor_id).filter(Boolean));
  const sessions = {};
  pageviews.forEach(r => {
    const sid = r.session_id || r.visitor_id || String(Math.random());
    if (!sessions[sid]) sessions[sid] = { count: 0, duration: 0 };
    sessions[sid].count += 1;
  });
  durations.forEach(r => {
    const sid = r.session_id;
    if (sid && sessions[sid]) {
      sessions[sid].duration = Math.max(sessions[sid].duration, Number(r.duration_sec) || 0);
    }
  });

  const sessionVals = Object.values(sessions);
  const sessionCount = sessionVals.length;
  const singlePageSessions = sessionVals.filter(s => s.count <= 1).length;
  const bounceRate = sessionCount > 0 ? Number(((singlePageSessions / sessionCount) * 100).toFixed(1)) : 0;
  const pagesPerSession = sessionCount > 0 ? Number((totalVisits / sessionCount).toFixed(1)) : 0;
  const durSessions = sessionVals.filter(s => s.duration > 0);
  const avgDurationSec = durSessions.length > 0
    ? Math.round(durSessions.reduce((a, s) => a + s.duration, 0) / durSessions.length)
    : 0;

  const channels = { direct: 0, ai: 0, referral: 0, paid: 0, social: 0, search: 0 };
  const pageMap = {};
  const deviceMap = { Desktop: 0, Mobile: 0, Tablet: 0 };
  const countryMap = {};
  const refMap = {};
  const siteBehavior = createEmptyBehavior();

  const pDays = range === '7d' ? 7 : range === '90d' ? 90 : range === '12m' ? 365 : 30;
  const pBucketCount = range === '7d' ? 7 : range === '12m' ? 12 : 8;
  const pNowMs = Date.now();
  const pSpanMs = pDays * 86400 * 1000;
  const pStartMs = pNowMs - pSpanMs;
  const pStepMs = pSpanMs / pBucketCount;

  function ensurePageEntry(pKey, titleHint) {
    if (!pageMap[pKey]) {
      pageMap[pKey] = {
        path: pKey,
        title: titleHint || pKey,
        visits: 0,
        sessions: new Set(),
        channels: { direct: 0, ai: 0, referral: 0, paid: 0, social: 0, search: 0 },
        deviceMap: { Desktop: 0, Mobile: 0, Tablet: 0 },
        countryMap: {},
        refMap: {},
        buckets: Array.from({ length: pBucketCount }, () => ({ direct: 0, ai: 0, referral: 0, paid: 0, social: 0, search: 0 })),
        behavior: createEmptyBehavior()
      };
    }
    return pageMap[pKey];
  }

  pageviews.forEach(r => {
    const ch = channels[r.channel] !== undefined ? r.channel : 'direct';
    channels[ch] += 1;

    const pKey = r.path || '/';
    const pm = ensurePageEntry(pKey, r.title);
    pm.visits += 1;
    pm.channels[ch] += 1;
    if (r.title && (!pm.title || pm.title === pKey)) pm.title = r.title;
    if (r.session_id) pm.sessions.add(r.session_id);

    const dev = deviceMap[r.device] !== undefined ? r.device : 'Desktop';
    deviceMap[dev] += 1;
    pm.deviceMap[dev] += 1;

    const cName = getCountryName(r.country);
    countryMap[cName] = (countryMap[cName] || 0) + 1;
    pm.countryMap[cName] = (pm.countryMap[cName] || 0) + 1;

    if (r.referrer_host) {
      const refKey = `${r.referrer_host}|${ch}`;
      if (!refMap[refKey]) refMap[refKey] = { source: r.referrer_host, type: ch, visits: 0 };
      refMap[refKey].visits += 1;
      if (!pm.refMap[refKey]) pm.refMap[refKey] = { source: r.referrer_host, type: ch, visits: 0 };
      pm.refMap[refKey].visits += 1;
    }

    const ts = new Date(r.created_at).getTime();
    if (!isNaN(ts)) {
      let bIdx = Math.floor((ts - pStartMs) / pStepMs);
      if (bIdx < 0) bIdx = 0;
      if (bIdx >= pBucketCount) bIdx = pBucketCount - 1;
      pm.buckets[bIdx][ch] += 1;
    }
  });

  clickEvents.forEach(r => {
    const meta = parseRowMeta(r);
    const x = Math.max(0, Math.min(100, Number(meta.x) || 0));
    const y = Math.max(0, Math.min(100, Number(meta.y) || 0));
    const selector = String(meta.selector || 'unknown');
    const label = String(meta.label || '');
    const dev = ['Desktop', 'Mobile', 'Tablet'].includes(r.device) ? r.device : 'Desktop';
    const pKey = r.path || '/';
    const pm = ensurePageEntry(pKey, pKey);

    const targets = [siteBehavior, pm.behavior];
    targets.forEach(b => {
      b.totalClicks += 1;
      if (r.event_type === 'rage_click') b.rageClicks += 1;
      if (r.event_type === 'dead_click') b.deadClicks += 1;
      b.clickPoints.push({ x, y, type: r.event_type, selector, label, device: dev });
      if (b.deviceMap[dev]) b.deviceMap[dev].clicks += 1;
      b.recentEvents.push({ type: r.event_type, path: pKey, device: dev, selector, label, createdAt: r.created_at });
      const elKey = selector;
      if (!b.elementMap[elKey]) {
        b.elementMap[elKey] = { selector, label, clicks: 0, rageClicks: 0, deadClicks: 0 };
      }
      b.elementMap[elKey].clicks += 1;
      if (!b.elementMap[elKey].label && label) b.elementMap[elKey].label = label;
      if (r.event_type === 'rage_click') b.elementMap[elKey].rageClicks += 1;
      if (r.event_type === 'dead_click') b.elementMap[elKey].deadClicks += 1;
    });
  });

  scrollEvents.forEach(r => {
    const meta = parseRowMeta(r);
    const pct = Math.max(0, Math.min(100, Number(meta.scrollPct ?? r.duration_sec) || 0));
    const dev = ['Desktop', 'Mobile', 'Tablet'].includes(r.device) ? r.device : 'Desktop';
    const pKey = r.path || '/';
    const pm = ensurePageEntry(pKey, pKey);
    [siteBehavior, pm.behavior].forEach(b => {
      b.scrollValues.push(pct);
      if (b.deviceMap[dev]) b.deviceMap[dev].scrolls.push(pct);
      b.recentEvents.push({ type: 'scroll', path: pKey, device: dev, scrollPct: pct, createdAt: r.created_at });
    });
  });

  const chLabelMapGlobal = { direct: 'Direct', ai: 'AI Traffic', referral: 'Referral', paid: 'Paid', social: 'Social', search: 'Search' };
  const trendLabels = [];
  for (let i = 0; i < pBucketCount; i++) {
    const t = new Date(pStartMs + (i + 0.5) * pStepMs);
    trendLabels.push(range === '12m' ? t.toLocaleDateString('en-US', { month: 'short' }) : t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
  }

  const topPages = Object.values(pageMap)
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 12)
    .map(p => {
      const pSessions = Array.from(p.sessions);
      const pDurs = pSessions.map(sid => sessions[sid]?.duration || 0).filter(d => d > 0);
      const pAvgSec = pDurs.length ? Math.round(pDurs.reduce((a, b) => a + b, 0) / pDurs.length) : avgDurationSec;
      const pBounces = pSessions.filter(sid => (sessions[sid]?.count || 1) <= 1).length;
      const pBounce = pSessions.length ? Number(((pBounces / pSessions.length) * 100).toFixed(1)) : bounceRate;
      const pTotal = Math.max(1, p.visits);
      return {
        path: p.path,
        title: p.title,
        visits: p.visits,
        avgSec: pAvgSec,
        bounce: pBounce,
        channels: p.channels,
        devices: [
          { label: 'Desktop', count: p.deviceMap.Desktop, color: '#0f172a' },
          { label: 'Mobile', count: p.deviceMap.Mobile, color: '#2563eb' },
          { label: 'Tablet', count: p.deviceMap.Tablet, color: '#94a3b8' }
        ].map(d => ({ label: d.label, pct: Math.round((d.count / pTotal) * 100), color: d.color })),
        countries: Object.entries(p.countryMap).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, cnt]) => ({
          name, pct: Math.round((cnt / pTotal) * 100)
        })),
        referrers: Object.values(p.refMap).sort((a, b) => b.visits - a.visits).slice(0, 6).map(r => ({
          source: r.source, type: chLabelMapGlobal[r.type] || 'Referral', visits: r.visits
        })),
        trend: { labels: trendLabels, buckets: p.buckets },
        behavior: finalizeBehavior(p.behavior)
      };
    });

  const devices = [
    { label: 'Desktop', count: deviceMap.Desktop, color: '#0f172a' },
    { label: 'Mobile', count: deviceMap.Mobile, color: '#2563eb' },
    { label: 'Tablet', count: deviceMap.Tablet, color: '#94a3b8' }
  ].map(d => ({
    label: d.label,
    pct: totalVisits > 0 ? Math.round((d.count / totalVisits) * 100) : 0,
    color: d.color
  }));

  const countries = Object.entries(countryMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, cnt]) => ({ name, pct: totalVisits > 0 ? Math.round((cnt / totalVisits) * 100) : 0 }));

  const chLabelMap = { direct: 'Direct', ai: 'AI Traffic', referral: 'Referral', paid: 'Paid', social: 'Social', search: 'Search' };
  const referrers = Object.values(refMap)
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 6)
    .map(r => ({ source: r.source, type: chLabelMap[r.type] || 'Referral', visits: r.visits }));

  // Build time buckets for trend chart
  const days = getRangeDays(range);
  const bucketCount = range === '7d' ? 7 : range === '12m' ? 12 : 8;
  const now = Date.now();
  const spanMs = days * 86400 * 1000;
  const startMs = now - spanMs;
  const stepMs = spanMs / bucketCount;

  const labels = [];
  const buckets = [];
  for (let i = 0; i < bucketCount; i++) {
    const t = new Date(startMs + (i + 0.5) * stepMs);
    labels.push(
      range === '12m'
        ? t.toLocaleDateString('en-US', { month: 'short' })
        : t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    );
    buckets.push({ direct: 0, ai: 0, referral: 0, paid: 0, social: 0, search: 0 });
  }

  pageviews.forEach(r => {
    const ts = new Date(r.created_at).getTime();
    if (isNaN(ts)) return;
    let bIdx = Math.floor((ts - startMs) / stepMs);
    if (bIdx < 0) bIdx = 0;
    if (bIdx >= bucketCount) bIdx = bucketCount - 1;
    const ch = channels[r.channel] !== undefined ? r.channel : 'direct';
    buckets[bIdx][ch] += 1;
  });

  const companyMap = {};
  pageviews.forEach(r => {
    const meta = parseRowMeta(r);
    const org = String(meta.org || '').trim();
    if (!org) return;
    const key = org.toLowerCase();
    if (!companyMap[key]) {
      companyMap[key] = {
        company: org,
        domain: meta.orgDomain || '',
        country: meta.countryName || r.country || '',
        city: meta.city || '',
        isIsp: Boolean(meta.isIsp),
        visits: 0,
        visitors: new Set(),
        pages: new Set(),
        lastSeen: r.created_at || '',
        source: r.referrer_host || chLabelMapGlobal[r.channel] || 'Direct'
      };
    }
    const c = companyMap[key];
    c.visits += 1;
    if (r.visitor_id) c.visitors.add(r.visitor_id);
    if (r.path) c.pages.add(r.path);
    if (r.created_at && (!c.lastSeen || r.created_at > c.lastSeen)) c.lastSeen = r.created_at;
    if ((!c.source || c.source === 'Direct') && r.referrer_host) c.source = r.referrer_host;
  });

  const visitingCompanies = Object.values(companyMap)
    .filter(c => !c.isIsp)
    .sort((a, b) => (b.visits - a.visits))
    .slice(0, 30)
    .map(c => ({
      company: c.company,
      domain: c.domain,
      country: c.country,
      city: c.city,
      industry: c.industry || '',
      employees: c.employees || '',
      isIsp: false,
      visits: c.visits,
      uniqueVisitors: c.visitors.size,
      pages: Array.from(c.pages).slice(0, 5),
      lastSeen: c.lastSeen,
      source: c.source
    }));

  return {
    totalVisits,
    uniqueVisitors: visitors.size,
    avgDurationSec,
    pagesPerSession,
    bounceRate,
    channels,
    trend: { labels, buckets },
    topPages,
    devices,
    countries,
    referrers,
    visitingCompanies,
    behavior: finalizeBehavior(siteBehavior)
  };
}

async function fetchSupabaseBatch(url, key, queryPath) {
  const r = await fetch(`${url}/rest/v1/traffic_events?${queryPath}`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` }
  });
  if (!r.ok) {
    const errTxt = await r.text();
    const err = new Error(`Supabase HTTP ${r.status}: ${errTxt.slice(0, 140)}`);
    err.rawText = errTxt;
    throw err;
  }
  const data = await r.json();
  return Array.isArray(data) ? data : [];
}

async function fetchAllTrafficRows(url, key, domain, prevSinceIso, includeMeta = true) {
  const baseCols = 'event_type,path,title,channel,referrer_host,device,country,visitor_id,session_id,duration_sec,created_at';
  const selectCols = includeMeta ? `${baseCols},meta` : baseCols;
  const domEnc = encodeURIComponent(domain);
  const sinceEnc = encodeURIComponent(prevSinceIso);

  try {
    const pvFilter = `domain=eq.${domEnc}&created_at=gte.${sinceEnc}&event_type=in.(pageview,duration)&select=${selectCols}&order=created_at.desc`;
    const behFilter = `domain=eq.${domEnc}&created_at=gte.${sinceEnc}&event_type=in.(click,rage_click,dead_click,scroll)&select=${selectCols}&order=created_at.desc`;

    const fetchWaves = async (baseFilter, maxPages = 25, waveSize = 3) => {
      const page0 = await fetchSupabaseBatch(url, key, `${baseFilter}&limit=1000&offset=0`);
      const out = [...page0];
      if (page0.length < 1000) return out;

      for (let startPage = 1; startPage < maxPages; startPage += waveSize) {
        const offsets = [];
        for (let i = 0; i < waveSize && startPage + i < maxPages; i++) {
          offsets.push((startPage + i) * 1000);
        }
        const batches = await Promise.all(
          offsets.map(off => fetchSupabaseBatch(url, key, `${baseFilter}&limit=1000&offset=${off}`).catch(() => null))
        );
        let done = false;
        for (const b of batches) {
          if (!Array.isArray(b)) {
            done = true;
            break;
          }
          out.push(...b);
          if (b.length < 1000) done = true;
        }
        if (done) break;
      }
      return out;
    };

    const [pvRows, behRows] = await Promise.all([
      fetchWaves(pvFilter, 25, 3),
      fetchWaves(behFilter, 3, 2).catch(() => [])
    ]);

    const combined = [...pvRows, ...behRows];
    combined.sort((a, b) => String(a.created_at || '').localeCompare(String(b.created_at || '')));
    return combined;
  } catch (err) {
    if (includeMeta && /meta/i.test(err?.rawText || err?.message || '')) {
      return fetchAllTrafficRows(url, key, domain, prevSinceIso, false);
    }
    throw err;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const domain = normalizeDomain(req.query?.domain);
  const range = String(req.query?.range || '30d');
  if (!domain) return res.status(400).json({ ok: false, error: 'Missing domain' });

  const days = getRangeDays(range);
  const nowMs = Date.now();
  const splitIso = new Date(nowMs - days * 86400 * 1000).toISOString();
  const prevSinceIso = new Date(nowMs - days * 2 * 86400 * 1000).toISOString();

  const { url, key } = getSupabaseEnv();
  let rows = [];
  let setupRequired = false;
  let storage = 'supabase';
  let errorDetail = '';

  if (url && key) {
    try {
      rows = await fetchAllTrafficRows(url, key, domain, prevSinceIso, true);
    } catch (err) {
      setupRequired = true;
      storage = 'memory';
      errorDetail = err?.message || 'Supabase fetch failed';
    }
  } else {
    setupRequired = true;
    storage = 'memory';
    errorDetail = 'Missing SUPABASE_URL / SUPABASE_ANON_KEY in Vercel env vars';
  }

  if (setupRequired) {
    const mem = globalThis.__moduTrafficMem || [];
    rows = mem.filter(r => r.domain === domain && r.created_at >= prevSinceIso);
  }

  const currentRows = rows.filter(r => (r.created_at || '') >= splitIso);
  const prevRows = rows.filter(r => (r.created_at || '') < splitIso);
  const lastEventAt = rows.length ? (rows[rows.length - 1]?.created_at || null) : null;

  const agg = aggregateTrafficRows(currentRows, range);
  const prevShifted = prevRows.map(r => ({
    ...r,
    created_at: new Date(new Date(r.created_at).getTime() + days * 86400 * 1000).toISOString()
  }));
  const prevAgg = aggregateTrafficRows(prevShifted, range);

  return res.status(200).json({
    ok: true,
    domain,
    range,
    storage,
    setupRequired,
    errorDetail,
    lastEventAt,
    hasEvents: agg.totalVisits > 0,
    ...agg,
    previous: {
      totalVisits: prevAgg.totalVisits,
      uniqueVisitors: prevAgg.uniqueVisitors,
      bounceRate: prevAgg.bounceRate,
      avgDurationSec: prevAgg.avgDurationSec,
      aiVisits: prevAgg.channels?.ai || 0,
      bucketTotals: (prevAgg.trend?.buckets || []).map(b =>
        (b.direct || 0) + (b.ai || 0) + (b.referral || 0) + (b.paid || 0) + (b.social || 0) + (b.search || 0)
      )
    }
  });
}
