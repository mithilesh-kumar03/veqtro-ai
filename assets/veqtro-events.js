(function (root) {
  'use strict';
  var SENT_PILLARS = {};

  function isDnt() {
    return root.navigator && (root.navigator.doNotTrack === '1' || root.doNotTrack === '1' || root.navigator.msDoNotTrack === '1');
  }

  function readUtms() {
    var out = {};
    try {
      var sp = new URLSearchParams(root.location ? root.location.search : '');
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'industry'].forEach(function (k) {
        var v = sp.get(k);
        if (v) out[k] = String(v).slice(0, 80);
      });
    } catch (_) {}
    return out;
  }

  function trackEvent(name, extra) {
    if (isDnt()) return false;
    var endpoint = (root.VEQTRO_CONFIG && root.VEQTRO_CONFIG.WEBHOOK_URL) || '/api/lead';
    if (!endpoint) return false;
    var payload = {
      type: 'event',
      name: String(name || 'unknown').slice(0, 60),
      path: root.location ? root.location.pathname : '/',
      ts: new Date().toISOString()
    };
    var utms = readUtms();
    Object.keys(utms).forEach(function (k) { payload[k] = utms[k]; });
    if (extra && typeof extra === 'object') {
      if (extra.label) payload.label = String(extra.label).slice(0, 80);
      if (extra.pillar) payload.pillar = String(extra.pillar).slice(0, 40);
    }
    try {
      var body = JSON.stringify(payload);
      if (root.navigator && typeof root.navigator.sendBeacon === 'function') {
        var blob = new Blob([body], { type: 'application/json' });
        return root.navigator.sendBeacon(endpoint, blob);
      }
      if (typeof root.fetch === 'function') {
        root.fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
        return true;
      }
    } catch (_) {}
    return false;
  }

  function observePillars() {
    if (!('IntersectionObserver' in root) || !root.document) return;
    var els = root.document.querySelectorAll('#pillar-a,#pillar-b,#pillar-c,#pillar-d');
    if (!els.length) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && en.target.id && !SENT_PILLARS[en.target.id]) {
          SENT_PILLARS[en.target.id] = true;
          trackEvent('pillar_view', { pillar: en.target.id });
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.35 });
    els.forEach(function (el) { obs.observe(el); });
  }

  root.VEQTRO_EVENTS = { track: trackEvent, observePillars: observePillars, readUtms: readUtms };
})(typeof window !== 'undefined' ? window : globalThis);
