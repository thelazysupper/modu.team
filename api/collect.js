import crypto from 'node:crypto';
import dns from 'node:dns/promises';

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function normalizeDomain(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .split(':')[0];
}

function classifyTrafficChannel(referrerRaw, searchRaw, currentDomain) {
  let refHost = '';
  if (referrerRaw) {
    try {
      const u = new URL(referrerRaw);
      refHost = u.hostname.toLowerCase().replace(/^www\./, '');
    } catch {
      refHost = '';
    }
  }
  const params = new URLSearchParams(String(searchRaw || '').replace(/^\?/, ''));
  const utmMed = (params.get('utm_medium') || '').toLowerCase();
  const hasAdClick = params.has('gclid') || params.has('fbclid') || params.has('msclkid') || params.has('ttclid');

  if (hasAdClick || ['cpc', 'ppc', 'paid', 'paid_social', 'display', 'sem'].includes(utmMed)) {
    return { channel: 'paid', refHost: refHost || params.get('utm_source') || 'paid' };
  }
  if (!refHost || refHost === currentDomain) {
    return { channel: 'direct', refHost: '' };
  }
  if (/(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com|poe\.com)/i.test(refHost)) {
    return { channel: 'ai', refHost };
  }
  if (/(^|\.)(google\.|bing\.com|duckduckgo\.com|yahoo\.|ecosia\.org|kagi\.com|search\.brave\.com|yandex\.|baidu\.com)/i.test(refHost)) {
    return { channel: 'search', refHost };
  }
  if (/(linkedin\.com|lnkd\.in|facebook\.com|fb\.com|instagram\.com|x\.com|twitter\.com|t\.co|tiktok\.com|reddit\.com|youtube\.com|youtu\.be|threads\.net)/i.test(refHost)) {
    return { channel: 'social', refHost };
  }
  return { channel: 'referral', refHost };
}

function getSupabaseEnv() {
  const url = process.env.SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || process.env.PUBLIC_SUPABASE_ANON_KEY || process.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
  return { url: url.replace(/\/$/, ''), key };
}

export default async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const domain = normalizeDomain(body.domain || req.headers.host);
  if (!domain) return res.status(400).json({ ok: false, error: 'Missing domain' });

  const allowedTypes = new Set(['pageview', 'duration', 'click', 'rage_click', 'dead_click', 'scroll']);
  const eventType = allowedTypes.has(body.type) ? body.type : 'pageview';
  const path = String(body.path || '/').slice(0, 300);
  const title = String(body.title || '').slice(0, 200);
  const device = ['Desktop', 'Mobile', 'Tablet'].includes(body.device) ? body.device : 'Desktop';
  const sessionId = String(body.sid || '').slice(0, 80) || crypto.randomUUID();
  const country = String(req.headers['x-vercel-ip-country'] || req.headers['cf-ipcountry'] || 'Unknown').slice(0, 8);

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '0.0.0.0').split(',')[0].trim();
  const ua = String(req.headers['user-agent'] || '');
  const dayKey = new Date().toISOString().slice(0, 10);
  const dailySalt = String(process.env.VISITOR_SALT || process.env.SUPABASE_SERVICE_ROLE_KEY || 'modu-daily-salt');
  const visitorId = crypto.createHash('sha256').update(`${dailySalt}|${ip}|${ua}|${domain}|${dayKey}`).digest('hex').slice(0, 24);

  const { channel, refHost } = classifyTrafficChannel(body.referrer, body.search, domain);
  const durationSec = eventType === 'duration'
    ? Math.max(1, Math.min(3600, Number(body.durationSec) || 0))
    : eventType === 'scroll'
      ? Math.max(0, Math.min(100, Math.round(Number(body.scrollPct) || 0)))
      : 0;

function isPrivateIp(ip) {
  if (!ip || ip === '0.0.0.0' || ip === '::1' || ip === '127.0.0.1') return true;
  if (ip.startsWith('10.') || ip.startsWith('192.168.') || ip.startsWith('fc') || ip.startsWith('fd')) return true;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(ip)) return true;
  return false;
}

function cleanOrgName(raw) {
  return String(raw || '').replace(/^AS\d+\s+/i, '').trim();
}

function looksLikeConsumerIsp(name) {
  return /(telenor|telia|altibox|nextgentel|globalconnect|ice\b|lyse|get\b|bredband|bahnhof|comcast|verizon|at&t|vodafone|deutsche telekom|orange\b|telefonica|starlink|bt\b|virgin media|sky broadband|t-mobile|swisscom|tdc\b|dna\b|elisa\b|hetzner|digitalocean|amazon|aws\b|google|cloudflare|ovh|linode|microsoft|fastly|akamai|broadband|telecom|fibernet|mobile|hosting|isp\b|fiber\b|tele\b)/i.test(String(name || ''));
}

function extractCorpFromPtr(host) {
  const h = String(host || '').toLowerCase().replace(/\.$/, '');
  if (!h || !h.includes('.')) return null;
  if (/(dhcp|dyn|dynamic|broadband|fiber|cpe|dsl|pool|customer|mobile|static|cust|adsl|vdsl|cable|residential|home|ppp|nat|cgnat|isp|telenor|telia|altibox|nextgentel|globalconnect|lyse|get\.no|amazonaws|googleusercontent|cloudfront|azure|akamaitechnologies)/i.test(h)) {
    return null;
  }
  const parts = h.split('.').filter(Boolean);
  if (parts.length < 2) return null;
  const domain = parts.slice(-2).join('.');
  const base = parts[parts.length - 2];
  if (!base || base.length < 2) return null;
  const org = base.charAt(0).toUpperCase() + base.slice(1);
  return { org, orgDomain: domain };
}

async function resolvePtrCorp(ip) {
  try {
    const ptrs = await Promise.race([
      dns.reverse(ip),
      new Promise((_, rej) => setTimeout(() => rej(new Error('ptr timeout')), 350))
    ]);
    if (Array.isArray(ptrs) && ptrs[0]) {
      return extractCorpFromPtr(ptrs[0]);
    }
  } catch {}
  return null;
}

async function resolveIpCompany(ip) {
  if (isPrivateIp(ip)) return null;
  if (!globalThis.__moduIpCompanyCache) globalThis.__moduIpCompanyCache = {};
  const cached = globalThis.__moduIpCompanyCache[ip];
  if (cached && (Date.now() - cached.ts) < 24 * 60 * 60 * 1000) {
    return cached.data;
  }

  let data = null;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 800);
    const token = process.env.IPINFO_TOKEN || '';
    if (token) {
      const r = await fetch(`https://ipinfo.io/${encodeURIComponent(ip)}/json?token=${encodeURIComponent(token)}`, { signal: ctrl.signal });
      if (r.ok) {
        const j = await r.json();
        const org = cleanOrgName(j.company?.name || j.org);
        const isIsp = j.company?.type === 'isp' || j.company?.type === 'hosting' || looksLikeConsumerIsp(org);
        if (org) {
          data = {
            org,
            orgDomain: j.company?.domain || '',
            city: j.city || '',
            countryName: j.country || '',
            isIsp
          };
        }
      }
    } else {
      const r = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, { signal: ctrl.signal });
      if (r.ok) {
        const j = await r.json();
        if (j.success !== false) {
          const conn = j.connection || {};
          const org = cleanOrgName(conn.org || conn.isp);
          if (org) {
            data = {
              org,
              orgDomain: conn.domain || '',
              city: j.city || '',
              countryName: j.country || '',
              isIsp: looksLikeConsumerIsp(org)
            };
          }
        }
      }
    }
    clearTimeout(timer);
  } catch {}

  if (!data || data.isIsp || !data.orgDomain) {
    const ptrCorp = await resolvePtrCorp(ip);
    if (ptrCorp) {
      data = {
        org: ptrCorp.org,
        orgDomain: ptrCorp.orgDomain,
        city: data?.city || '',
        countryName: data?.countryName || '',
        isIsp: false
      };
    }
  }

  globalThis.__moduIpCompanyCache[ip] = { ts: Date.now(), data };
  return data;
}

  let meta = null;
  if (eventType === 'pageview') {
    const pvMeta = {};
    if (process.env.ENABLE_IP_COMPANY_LOOKUP === 'true') {
      const companyMeta = await resolveIpCompany(ip);
      if (companyMeta && companyMeta.org) {
        Object.assign(pvMeta, companyMeta);
      }
    }
    const lang = String(body.lang || '').replace(/[^a-z]/gi, '').toLowerCase().slice(0, 4);
    const loadMs = Math.max(0, Math.min(60000, Math.round(Number(body.loadMs) || 0)));
    if (lang) pvMeta.lang = lang;
    if (loadMs > 0) pvMeta.loadMs = loadMs;
    try {
      const sp = new URLSearchParams(String(body.search || '').replace(/^\?/, ''));
      const utmSource = (sp.get('utm_source') || '').trim().slice(0, 60);
      const utmCampaign = (sp.get('utm_campaign') || '').trim().slice(0, 80);
      if (utmSource) pvMeta.utmSource = utmSource;
      if (utmCampaign) pvMeta.utmCampaign = utmCampaign;
    } catch {}
    if (Object.keys(pvMeta).length) meta = pvMeta;
  } else if (eventType === 'click' || eventType === 'rage_click' || eventType === 'dead_click') {
    const x = Math.max(0, Math.min(100, Math.round((Number(body.x) || 0) * 10) / 10));
    const y = Math.max(0, Math.min(100, Math.round((Number(body.y) || 0) * 10) / 10));
    const selector = String(body.selector || '').slice(0, 60);
    const label = String(body.label || '').slice(0, 40);
    meta = { x, y, selector, label };
  } else if (eventType === 'scroll') {
    meta = { scrollPct: durationSec };
  }

  const row = {
    domain,
    event_type: eventType,
    path,
    title: title || (meta ? JSON.stringify(meta).slice(0, 200) : ''),
    channel,
    referrer_host: refHost,
    device,
    country,
    visitor_id: visitorId,
    session_id: sessionId,
    duration_sec: durationSec,
    ...(meta ? { meta } : {}),
    created_at: new Date().toISOString()
  };

  if (!globalThis.__moduTrafficMem) globalThis.__moduTrafficMem = [];
  globalThis.__moduTrafficMem.push(row);
  if (globalThis.__moduTrafficMem.length > 5000) {
    globalThis.__moduTrafficMem.splice(0, globalThis.__moduTrafficMem.length - 5000);
  }

  const { url, key } = getSupabaseEnv();
  if (!url || !key) {
    return res.status(200).json({ ok: true, stored: 'memory', setupRequired: true });
  }

  try {
    let r = await fetch(`${url}/rest/v1/traffic_events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(row)
    });
    if (!r.ok) {
      const errTxt = await r.text();
      if (meta && /meta/i.test(errTxt)) {
        const fallbackRow = { ...row };
        delete fallbackRow.meta;
        if (eventType === 'pageview' && meta.org) {
          const coTag = `||co:${JSON.stringify({ o: meta.org, d: meta.orgDomain || '', c: meta.city || '', k: meta.countryName || '', i: meta.isIsp ? 1 : 0 })}`;
          const baseTitle = String(title || '').slice(0, Math.max(0, 200 - coTag.length));
          fallbackRow.title = `${baseTitle}${coTag}`.slice(0, 200);
        }
        r = await fetch(`${url}/rest/v1/traffic_events`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: key,
            Authorization: `Bearer ${key}`,
            Prefer: 'return=minimal'
          },
          body: JSON.stringify(fallbackRow)
        });
        if (r.ok) {
          return res.status(200).json({ ok: true, stored: 'supabase' });
        }
      }
      return res.status(200).json({ ok: true, stored: 'memory', setupRequired: true, detail: errTxt.slice(0, 200) });
    }
    return res.status(200).json({ ok: true, stored: 'supabase' });
  } catch (err) {
    return res.status(200).json({ ok: true, stored: 'memory', setupRequired: true, detail: err?.message });
  }
}
