(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.VEQTRO_OFFERS = api.OFFERS;
  root.VEQTRO_CONFIG = api.CONFIG;
  root.OFFERS = api.OFFERS;
  root.CONFIG = api.CONFIG;
  root.VEQTRO_FORMAT = api.format;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var OFFERS = {
    currencyBase: 'INR',
    gstNote: 'Prices are exclusive of GST (18%), ad spend, and third-party platform fees (WATI/Interakt/Meta credits).',
    pilot: {
      name: 'Quick-Start Growth Pilot',
      price: 15000,
      days: '5–7',
      includes: [
        'Single-channel 3-page Revenue & Ads Leak Audit',
        'Instant sub-10s WATI/Interakt WhatsApp qualification flow',
        'Front-desk sales & objection script kit'
      ],
      excludes: [
        'Google Business Profile optimization (included in Service A)'
      ]
    },
    A: {
      name: 'Paid Acquisition & Local Growth',
      setup: [15000, 30000],
      launch: '5–10',
      tiers: [
        ['Local SEO & Reviews', [15000, 25000]],
        ['Meta + Google Ads', [20000, 30000]]
      ],
      retainer: {
        from: 7500,
        to: 45000,
        plus: true,
        note: 'from \u20b97,500/mo (Maps & Reviews) to \u20b945,000+/mo (full ads management)'
      }
    },
    B: {
      name: 'WhatsApp & Conversion Ops',
      setup: [20000, 60000],
      launch: '5–14',
      tiers: [
        ['Instant Kit', [20000, 35000]],
        ['Full Ops & Reactivation', [35000, 60000]]
      ],
      retainer: {
        from: 7500,
        to: 18000,
        optional: true
      }
    },
    C: {
      name: 'Content & Motion Studio',
      setup: [25000, 45000],
      launch: '7–14',
      monthly: [18000, 35000],
      kickoff: 15000,
      deliverables: 'Base 8 assets/mo (4 reels + 4 carousels/ads); Scale 12+'
    },
    bundle: {
      discountPct: 10,
      applies: 'combined one-time setup fees only (excludes retainers, ad spend, SaaS, GST)'
    },
    terms: {
      milestones: '50% advance / 50% on launch',
      retainerBilling: 'in advance per 30-day cycle, due within 7 calendar days',
      cancellation: "30 calendar days' written notice to growth.veqtro@gmail.com",
      setupRefund: 'non-refundable once execution begins'
    }
  };

  var CONFIG = {
    FOUNDER: {
      enabled: false,
      name: '',
      role: '',
      photo: '',
      bio: '',
      linkedin: ''
    },
    RESPONSE_SLA_TEXT: 'within one business day',
    CAPACITY_TEXT: 'Focused acquisition, content & conversion sprints with limited monthly onboarding, so every build gets hands-on attention.',
    CASES: [],
    SHOW_SAMPLE_SCORECARD: true,
    CONSENT_TEXT_VERSION: '2026-12-v1',
    WEBHOOK_URL: '/api/lead',
    BOOKING_URL: 'https://calendly.com/growth-veqtro/veqtro-client-discovery-call',
    WHATSAPP_NUMBER: '919363212934',
    LOCATION_LINE: 'Chennai, Tamil Nadu · Serving clients across India'
  };

  var RATES = {
    INR: { symbol: '\u20b9', locale: 'en-IN', div: 1 },
    USD: { symbol: '$', locale: 'en-US', div: 84 },
    GBP: { symbol: '\u00a3', locale: 'en-GB', div: 106 }
  };

  function roundDisplay(n, cur) {
    if (cur === 'INR') return Math.round(n);
    var v = n / RATES[cur].div;
    if (v >= 100) return Math.round(v / 5) * 5;
    return Math.round(v);
  }

  function fmtNum(n, cur) {
    var c = RATES[cur] ? cur : 'INR';
    return RATES[c].symbol + roundDisplay(n, c).toLocaleString(RATES[c].locale);
  }

  function fmtRange(low, high, cur) {
    return fmtNum(low, cur) + '\u2013' + fmtNum(high, cur);
  }

  function fmtCompactInr(n) {
    if (n >= 1000) return '\u20b9' + (n / 1000).toString().replace(/\.0$/, '') + 'k';
    return '\u20b9' + n;
  }

  return {
    OFFERS: OFFERS,
    CONFIG: CONFIG,
    format: {
      num: fmtNum,
      range: fmtRange,
      compactInr: fmtCompactInr
    }
  };
});
