(function () {
  if (typeof window === 'undefined' || window.__moduTrackerLoaded) return;
  window.__moduTrackerLoaded = true;

  var scriptEl = document.currentScript;
  var customDomain = scriptEl && scriptEl.getAttribute('data-domain');
  var customEndpoint = scriptEl && scriptEl.getAttribute('data-endpoint');

  var origin = '';
  try {
    origin = scriptEl && scriptEl.src ? new URL(scriptEl.src).origin : window.location.origin;
  } catch (e) {
    origin = window.location.origin;
  }
  var endpoint = customEndpoint || (origin + '/api/collect');
  var domain = (customDomain || window.location.hostname || '').toLowerCase().replace(/^www\./, '');
  if (!domain) return;

  var sid = Math.random().toString(36).slice(2) + Date.now().toString(36);

  function getSafeSearch() {
    try {
      var raw = window.location.search || '';
      if (!raw) return '';
      var inParams = new URLSearchParams(raw);
      var outParams = new URLSearchParams();
      var allowed = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'msclkid', 'ttclid'];
      for (var i = 0; i < allowed.length; i++) {
        var k = allowed[i];
        var v = inParams.get(k);
        if (v) outParams.set(k, String(v).slice(0, 100));
      }
      var qs = outParams.toString();
      return qs ? ('?' + qs) : '';
    } catch (e) {
      return '';
    }
  }

  function getPageLoadMs() {
    try {
      if (window.performance && performance.getEntriesByType) {
        var nav = performance.getEntriesByType('navigation')[0];
        if (nav && nav.domContentLoadedEventEnd > 0) {
          return Math.min(60000, Math.round(nav.domContentLoadedEventEnd));
        }
      }
    } catch (e) {}
    return 0;
  }

  function getShortLang() {
    try {
      return String(navigator.language || '').split('-')[0].toLowerCase().slice(0, 4);
    } catch (e) {
      return '';
    }
  }

  var startTs = Date.now();
  var sentDuration = false;
  var maxScrollPct = 0;
  var sentScroll = false;
  var clickCount = 0;
  var recentClicks = [];
  var lastRageTs = 0;

  function getDeviceType() {
    var w = window.innerWidth || 1024;
    if (w < 768) return 'Mobile';
    if (w < 1024) return 'Tablet';
    return 'Desktop';
  }

  function sendPayload(payload) {
    var body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      try {
        var blob = new Blob([body], { type: 'text/plain;charset=UTF-8' });
        if (navigator.sendBeacon(endpoint, blob)) return;
      } catch (e) {}
    }
    try {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body,
        keepalive: true,
        mode: 'cors'
      }).catch(function () {});
    } catch (e) {}
  }

  function getShortSelector(el) {
    if (!el || !el.tagName) return 'unknown';
    var tag = el.tagName.toLowerCase();
    if (el.id) return (tag + '#' + el.id).slice(0, 60);
    var cls = '';
    if (typeof el.className === 'string' && el.className.trim()) {
      cls = '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.');
    }
    return (tag + cls).slice(0, 60);
  }

  function getSafeLabel(el) {
    if (!el || !el.tagName) return '';
    var tag = el.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || el.closest && el.closest('[data-private]')) {
      return '';
    }
    var txt = (el.innerText || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
    return txt.slice(0, 40);
  }

  function isInteractive(el) {
    if (!el || !el.closest) return false;
    if (el.closest('a,button,input,select,textarea,summary,label,[role="button"],[role="link"],[onclick],[tabindex]')) {
      return true;
    }
    try {
      return window.getComputedStyle(el).cursor === 'pointer';
    } catch (e) {
      return false;
    }
  }

  function updateScrollDepth() {
    var docH = Math.max(document.documentElement.scrollHeight || 0, document.body ? document.body.scrollHeight : 0, 1);
    var viewBottom = (window.scrollY || window.pageYOffset || 0) + (window.innerHeight || 0);
    var pct = Math.max(0, Math.min(100, Math.round((viewBottom / docH) * 100)));
    if (pct > maxScrollPct) maxScrollPct = pct;
  }

  var scrollTimer = null;
  window.addEventListener('scroll', function () {
    if (scrollTimer) return;
    scrollTimer = setTimeout(function () {
      scrollTimer = null;
      updateScrollDepth();
    }, 250);
  }, { passive: true });

  document.addEventListener('click', function (e) {
    if (clickCount >= 40) return;
    clickCount += 1;
    var docW = Math.max(document.documentElement.scrollWidth || 0, window.innerWidth || 1, 1);
    var docH = Math.max(document.documentElement.scrollHeight || 0, window.innerHeight || 1, 1);
    var xPct = Math.max(0, Math.min(100, Math.round(((e.pageX || 0) / docW) * 1000) / 10));
    var yPct = Math.max(0, Math.min(100, Math.round(((e.pageY || 0) / docH) * 1000) / 10));
    var target = e.target;
    var selector = getShortSelector(target);
    var label = getSafeLabel(target);
    var now = Date.now();

    recentClicks = recentClicks.filter(function (c) { return now - c.ts <= 1000; });
    var nearby = recentClicks.filter(function (c) {
      return Math.hypot(c.x - e.clientX, c.y - e.clientY) <= 40;
    });
    recentClicks.push({ ts: now, x: e.clientX, y: e.clientY });

    var basePayload = {
      domain: domain,
      path: window.location.pathname || '/',
      device: getDeviceType(),
      sid: sid,
      x: xPct,
      y: yPct,
      selector: selector,
      label: label
    };

    if (nearby.length >= 2 && now - lastRageTs > 1500) {
      lastRageTs = now;
      basePayload.type = 'rage_click';
      sendPayload(basePayload);
      return;
    }

    if (!isInteractive(target)) {
      var hrefBefore = window.location.href;
      setTimeout(function () {
        if (window.location.href === hrefBefore) {
          basePayload.type = 'dead_click';
          sendPayload(basePayload);
        }
      }, 350);
      return;
    }

    basePayload.type = 'click';
    sendPayload(basePayload);
  }, true);

  function trackPageview() {
    startTs = Date.now();
    sentDuration = false;
    sentScroll = false;
    maxScrollPct = 0;
    updateScrollDepth();
    sendPayload({
      type: 'pageview',
      domain: domain,
      path: window.location.pathname || '/',
      title: document.title || '',
      referrer: document.referrer || '',
      search: getSafeSearch(),
      device: getDeviceType(),
      lang: getShortLang(),
      loadMs: getPageLoadMs(),
      sid: sid
    });
  }

  function sendExitMetrics() {
    if (!sentDuration) {
      sentDuration = true;
      var sec = Math.max(1, Math.min(3600, Math.round((Date.now() - startTs) / 1000)));
      sendPayload({
        type: 'duration',
        domain: domain,
        path: window.location.pathname || '/',
        durationSec: sec,
        sid: sid
      });
    }
    if (!sentScroll && maxScrollPct > 0) {
      sentScroll = true;
      sendPayload({
        type: 'scroll',
        domain: domain,
        path: window.location.pathname || '/',
        device: getDeviceType(),
        scrollPct: maxScrollPct,
        sid: sid
      });
    }
  }

  trackPageview();

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') sendExitMetrics();
  });
  window.addEventListener('pagehide', sendExitMetrics);
})();
