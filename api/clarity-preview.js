function normalizeDomain(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .split(':')[0];
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).send('Method not allowed');

  const domain = normalizeDomain(req.query?.domain);
  let path = String(req.query?.path || '/').trim() || '/';
  if (!path.startsWith('/')) path = '/' + path;
  if (!domain) return res.status(400).send('Missing domain');

  const targetUrl = `https://${domain}${path}`;
  try {
    const upstream = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(9000)
    });

    if (!upstream.ok) {
      return res.status(200).send(`<!doctype html><html><body style="font-family:Inter,sans-serif;padding:40px;color:#475569;text-align:center;">
        <h3 style="color:#0f172a;margin:0 0 8px;">Could not load live preview (${upstream.status})</h3>
        <p style="font-size:13px;">${targetUrl} returned HTTP ${upstream.status}. Switch to <strong>Wireframe</strong> mode to inspect click coordinates.</p>
      </body></html>`);
    }

    let html = await upstream.text();
    const finalOrigin = (() => {
      try { return new URL(upstream.url || targetUrl).origin; } catch { return `https://${domain}`; }
    })();

    // Strip meta CSP frame-ancestors if present
    html = html.replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>/gi, '');

    const baseTag = `<base href="${finalOrigin}/">`;
    const injectedHead = `
      ${baseTag}
      <style id="modu-clarity-cookie-hide">
        #CybotCookiebotDialog, #CybotCookiebotDialogBodyUnderlay,
        #onetrust-consent-sdk, #onetrust-banner-sdk, .onetrust-pc-dark-filter,
        .cky-consent-container, .cky-overlay, .cky-modal,
        .cc-window, .cc-banner, .cc-overlay,
        .iubenda-cs-container, #iubenda-cs-banner,
        #cmplz-cookiebanner-container, .cmplz-cookiebanner,
        #cookie-law-info-bar, .cli-modal-backdrop,
        .fs-cc-banner_component, .fs-cc-prefs_component, .fs-cc-manager_component,
        [id*="cookie-banner" i], [class*="cookie-banner" i],
        [id*="cookie-consent" i], [class*="cookie-consent" i],
        [id*="cookiebanner" i], [class*="cookiebanner" i],
        [id*="cookieNotice" i], [class*="cookie-notice" i],
        [aria-label*="cookie" i], [aria-label*="consent" i] {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }
        html, body {
          overflow-y: auto !important;
          overflow-x: hidden !important;
          position: static !important;
          height: auto !important;
        }
      </style>
    `;

    const injectedScript = `
      <script>
        (function() {
          function hideCookieBanners() {
            var sels = [
              '#CybotCookiebotDialog', '#CybotCookiebotDialogBodyUnderlay',
              '#onetrust-consent-sdk', '#onetrust-banner-sdk', '.onetrust-pc-dark-filter',
              '.cky-consent-container', '.cky-overlay', '.cc-window', '.iubenda-cs-container',
              '#cmplz-cookiebanner-container', '#cookie-law-info-bar', '.cli-modal-backdrop',
              '.fs-cc-banner_component', '.fs-cc-prefs_component',
              '[id*="cookie" i]', '[class*="cookie-banner" i]', '[class*="cookie-consent" i]',
              '[id*="consent" i]', '[aria-label*="cookie" i]'
            ];
            sels.forEach(function(s) {
              try {
                document.querySelectorAll(s).forEach(function(el) {
                  var tag = (el.tagName || '').toLowerCase();
                  if (tag === 'html' || tag === 'body' || tag === 'main') return;
                  var cs = getComputedStyle(el);
                  if (cs.position === 'fixed' || cs.position === 'sticky' || /dialog|banner|consent|cookie/i.test(el.id + ' ' + el.className)) {
                    el.style.setProperty('display', 'none', 'important');
                    el.style.setProperty('pointer-events', 'none', 'important');
                  }
                });
              } catch (e) {}
            });
            document.documentElement.style.setProperty('overflow-y', 'auto', 'important');
            if (document.body) document.body.style.setProperty('overflow-y', 'auto', 'important');
          }

          function postScroll() {
            try {
              window.parent.postMessage({
                type: 'modu-clarity-scroll',
                scrollY: window.scrollY || window.pageYOffset || 0,
                scrollHeight: Math.max(document.documentElement.scrollHeight || 0, document.body ? document.body.scrollHeight : 0),
                clientHeight: window.innerHeight || 640
              }, '*');
            } catch (e) {}
          }

          window.addEventListener('message', function(ev) {
            if (ev && ev.data && ev.data.type === 'modu-clarity-scroll-by') {
              window.scrollBy({ top: Number(ev.data.deltaY) || 0, behavior: 'auto' });
            } else if (ev && ev.data && ev.data.type === 'modu-clarity-scroll-to') {
              var docH = Math.max(document.documentElement.scrollHeight || 0, document.body ? document.body.scrollHeight : 0);
              var maxScroll = Math.max(0, docH - (window.innerHeight || 640));
              window.scrollTo({ top: Math.max(0, Math.min(1, Number(ev.data.pct) || 0)) * maxScroll, behavior: 'auto' });
            }
          });

          window.addEventListener('scroll', postScroll, { passive: true });
          window.addEventListener('resize', postScroll, { passive: true });
          window.addEventListener('load', function() {
            hideCookieBanners();
            postScroll();
            setTimeout(hideCookieBanners, 800);
            setTimeout(postScroll, 800);
            setTimeout(hideCookieBanners, 2200);
          });

          if (typeof MutationObserver !== 'undefined') {
            var obs = new MutationObserver(function() { hideCookieBanners(); });
            obs.observe(document.documentElement, { childList: true, subtree: true });
            setTimeout(function() { obs.disconnect(); }, 6000);
          }
          hideCookieBanners();
          postScroll();
        })();
      </script>
    `;

    if (/<head[^>]*>/i.test(html)) {
      html = html.replace(/<head[^>]*>/i, (m) => `${m}\n${injectedHead}`);
    } else {
      html = `${injectedHead}\n${html}`;
    }
    if (/<\/body>/i.test(html)) {
      html = html.replace(/<\/body>/i, `${injectedScript}\n</body>`);
    } else {
      html = `${html}\n${injectedScript}`;
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send(html);
  } catch (err) {
    return res.status(200).send(`<!doctype html><html><body style="font-family:Inter,sans-serif;padding:40px;color:#475569;text-align:center;">
      <h3 style="color:#0f172a;margin:0 0 8px;">Preview unavailable</h3>
      <p style="font-size:13px;">${String(err?.message || 'Could not reach site')}. Switch to <strong>Wireframe</strong> mode to inspect click coordinates.</p>
    </body></html>`);
  }
}
