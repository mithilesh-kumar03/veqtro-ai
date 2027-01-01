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
    version: '6.0.0',
    currencyBase: 'INR',
    gstRatePct: 18,
    gstNote: 'All prices are in INR and exclusive of applicable GST (currently assumed at 18%, subject to accountant verification), advertising expenditure, and third-party platform/messaging charges.',
    positioning: {
      headline: 'VEQTRO builds the digital infrastructure that helps businesses attract, capture and convert customers.',
      supporting: 'We improve your digital presence, enquiry capture and customer conversion journey through paid acquisition, local visibility, conversion websites, WhatsApp workflows and authority content.',
      disclaimer: 'VEQTRO does not guarantee leads, revenue, rankings, ROAS, or conversion improvements. Outcomes depend on your offer, pricing, market demand, and sales execution.'
    },
    pilot: {
      name: 'Quick-Start Growth Pilot',
      price: 15000,
      standardPrice: 15000,
      foundingPromoPrice: 9999,
      foundingPromoNote: 'Limited founding-client campaign (separate from regular Pillar D website pricing).',
      days: '5–7',
      includes: [
        'Three-page Revenue & Ads Leak Audit',
        'One standard WATI/Interakt WhatsApp acknowledgement and qualification workflow',
        'Front-desk response script kit'
      ],
      deliveryNote: 'Automated WhatsApp acknowledgement and qualification, configured according to the connected provider and approved workflow. Actual delivery time depends on platform and provider availability.',
      excludes: [
        'Google Business Profile optimisation',
        'Website development',
        'CRM development or configuration',
        'Full advertising campaign management',
        'Paid platform subscriptions'
      ]
    },
    foundingSpots: null,
    foundingEnds: null,
    foundingCaseStudy: false,
    deliveryCredit: null,
    A: {
      id: 'A',
      track: 'ads_maps',
      name: 'Paid Acquisition & Local Growth',
      setup: [15000, 30000],
      launch: '5–10',
      tiers: [
        ['Local SEO & Review Workflows', [15000, 25000]],
        ['Meta + Google Ads', [20000, 30000]]
      ],
      retainer: {
        from: 7500,
        to: 45000,
        plus: true,
        mapsFrom: 7500,
        fullAdsFrom: 45000,
        note: 'Optional: Maps and review operations from \u20b97,500/mo; full advertising management from \u20b945,000/mo'
      },
      reviewPolicy: 'Policy-compliant review invitation workflows that request genuine, unbiased feedback from eligible customers. No review gating, selective solicitation, incentives, or suppression of negative feedback.',
      adSpendNote: 'Advertising expenditure is funded directly by the client in client-owned ad accounts.'
    },
    B: {
      id: 'B',
      track: 'whatsapp_ops',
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
      },
      deliveryNote: 'Automated WhatsApp acknowledgement and qualification, configured according to the connected provider and approved workflow. Actual delivery time depends on platform and provider availability.',
      boundaries: [
        'One defined workflow within the Instant Kit',
        'Additional automation and reactivation within Full Ops',
        'Approved templates wherever required',
        'Explicit communication permissions and clear human-agent escalation',
        'Client-funded provider subscriptions and WhatsApp messaging charges'
      ]
    },
    C: {
      id: 'C',
      track: 'content_studio',
      name: 'Content & Motion Studio',
      setup: [25000, 45000],
      launch: '7–14',
      monthly: [18000, 35000],
      kickoff: 15000,
      deliverables: 'Base 8 assets/mo (4 reels + 4 carousels/ads); Scale 12+',
      ownershipNote: 'Clients own all approved deliverables and source files upon final settlement.'
    },
    D: {
      id: 'D',
      track: 'web_crm',
      name: 'Conversion Websites & Lead Systems',
      summary: 'Mobile-first conversion websites and structured enquiry pipelines configured around your business and client-owned tools.',
      websiteSetupRange: [25000, 55000],
      defaultTechNote: 'Website builds default to lightweight static HTML/CSS/JS when sufficient. Next.js is used for a client project only when requirements justify it.',
      tiers: {
        D1: {
          code: 'D1',
          name: 'One-Page Conversion Landing Page',
          price: [25000, 35000],
          days: '7–14',
          timelineNote: '7–14 days after receipt of complete content, assets, access and approvals.',
          includes: [
            'One responsive landing page',
            'Conversion-focused information hierarchy and service sections',
            'WhatsApp and call CTAs',
            'One enquiry form',
            'Basic on-page SEO and factually appropriate structured data',
            'Basic GA4 and Search Console configuration where client access is provided',
            'Basic technical testing',
            'Two consolidated revision rounds'
          ]
        },
        D2: {
          code: 'D2',
          name: 'Three-to-Five-Page Business Website',
          price: [40000, 55000],
          days: '7–14',
          timelineNote: '7–14 days after receipt of all prerequisites and approvals.',
          includes: [
            'Three to five agreed pages',
            'Mobile-first layout and conversion-focused page structure',
            'Contact/enquiry integration',
            'Basic SEO and appropriate schema',
            'Basic analytics configuration',
            'Two consolidated revision rounds',
            'Launch and handover checklist'
          ]
        },
        D3: {
          code: 'D3',
          name: 'Existing Lead CRM Configuration',
          price: [25000, 35000],
          days: '5–10',
          timelineNote: '5–10 days for a client-owned, client-funded third-party CRM account.',
          includes: [
            'One pipeline (maximum six stages)',
            'Maximum three users',
            'One supported lead-source connection',
            'One standard follow-up automation',
            'Basic field configuration',
            'Staff handover guide',
            'Testing and handover'
          ],
          excludes: [
            'Custom CRM software or custom PostgreSQL CRM development',
            'Custom authentication or multi-tenant architecture',
            'Bespoke API development',
            'Complex data migration',
            'ERP or inventory integration',
            'Unlimited support'
          ]
        },
        D4: {
          code: 'D4',
          name: 'Advanced Tracking & Attribution',
          price: [12000, 20000],
          days: '3–7',
          timelineNote: 'One agreed domain, up to five agreed conversion events.',
          includes: [
            'Client-owned analytics/tagging accounts',
            'Up to five agreed conversion events with validation',
            'Basic UTM attribution documentation',
            'Simple CPL reporting sheet where required'
          ],
          notes: [
            'Does not duplicate basic website analytics configuration included in D1/D2.',
            'Meta CAPI and Google Enhanced Conversions are separate future scopes requiring feasibility testing, data minimisation and documented client approval.',
            'Healthcare clients: never transmit patient names, phone numbers, treatment details, health conditions, or sensitive information into ad pixels or analytics events.'
          ]
        },
        D5: {
          code: 'D5',
          name: 'Speed & SEO Rescue Sprint',
          price: [12000, 25000],
          days: '3–5',
          timelineNote: '3–5 days across up to five agreed existing pages/templates.',
          includes: [
            'Mobile usability inspection',
            'Image and asset optimisation',
            'Technical SEO improvements and relevant structured data',
            'CTA and enquiry-path improvements',
            'Testing report'
          ],
          notes: [
            'No guaranteed Google rankings or universal Core Web Vitals scores.'
          ]
        }
      },
      ownershipAndSupport: {
        domain: 'Client registers and owns the domain.',
        hosting: 'Client owns the hosting account and billing.',
        assets: 'Client owns source assets and approved deliverables.',
        access: 'VEQTRO receives collaborator/developer access only.',
        warranty: '14-day post-handover defect-correction period for agreed delivered functionality. New changes and feature additions require separate approval and pricing.',
        maintenance: 'No generic website/CRM maintenance retainer is offered until support scope and response responsibilities are explicitly defined.'
      }
    },
    deferredProducts: [
      'Custom PostgreSQL CRM',
      'Custom SaaS CRM',
      'Smart AI Intake Assistant',
      'Full multi-tenant applications',
      'Custom server-side attribution products'
    ],
    bundle: {
      name: 'Three-Pillar Setup Bundle (A + B + C)',
      eligibleComponents: ['A setup', 'B setup', 'C setup'],
      discountPct: 10,
      stackingAllowed: false,
      applies: 'eligible one-time setup/implementation fees only (excludes retainers, ad spend, third-party subscriptions, GST). Discounts never stack.'
    },
    flagshipBundle: {
      name: 'VEQTRO Complete Conversion System',
      status: 'INTERNAL_PILOT_ONLY',
      publiclyAdvertised: false,
      note: 'Internal / pilot-only. Do not prominently advertise until at least one comparable delivery is successfully completed.',
      deliveryDays: '15–20 working days after prerequisites and approvals',
      components: [
        ['One-page conversion website (D1 base)', 25000],
        ['Existing CRM configuration (D3 base)', 25000],
        ['WhatsApp Instant Kit (B tier 1 base)', 20000],
        ['Advanced tracking (D4 base)', 12000],
        ['Google Business Profile foundation (A tier 1 base)', 15000]
      ],
      subtotal: 97000,
      discountPct: 10,
      discountAmount: 9700,
      total: 87300,
      stackingAllowed: false,
      excludes: [
        'Advertising expenditure',
        'Custom CRM code',
        'AI assistant development',
        'Custom software integrations',
        'Bespoke booking systems',
        'Additional pages',
        'Additional CRM pipelines',
        'Additional advertising channels',
        'Unlisted services',
        'Monthly maintenance',
        'Third-party SaaS fees',
        'GST'
      ]
    },
    terms: {
      milestones: '50% advance / 50% at launch or handover',
      retainerBilling: 'in advance per 30-day cycle, due within 7 calendar days',
      cancellation: "30 calendar days' written notice to growth.veqtro@gmail.com",
      setupRefund: 'non-refundable once execution begins',
      accountOwnership: 'No ownership transfer of client accounts to VEQTRO. Client owns domain, hosting, analytics, ad accounts, CRM, WATI/Interakt subscriptions, and source assets.',
      gstAssumption: '18% (subject to accountant verification)'
    }
  };

  var CONFIG = {
    FOUNDER: {
      enabled: true,
      name: 'Mithilesh Kumar',
      role: 'Founder',
      photo: '/assets/founder.jpg',
      bio: 'Founder-led growth and conversion partner based in Chennai. Every audit, campaign, WhatsApp workflow, and website build is scoped transparently and configured directly inside your own accounts — no junior handoffs, no lock-ins, and no unrealistic guarantees.',
      linkedin: ''
    },
    FOUNDER_BACKGROUND_LINE: '',
    FOUNDER_VIDEO_SRC: '',
    FOUNDER_VIDEO_POSTER: '',
    FOUNDER_VIDEO_CAPTIONS: '',
    RESPONSE_SLA_TEXT: 'within one business day',
    CAPACITY_TEXT: 'Focused acquisition, conversion website, content and WhatsApp sprints with limited monthly onboarding, so every build gets hands-on attention.',
    CASES: [],
    SHOW_SAMPLE_SCORECARD: true,
    CONSENT_TEXT_VERSION: '2026-12-v2',
    WEBHOOK_URL: '/api/lead',
    BOOKING_URL: 'https://calendly.com/growth-veqtro/veqtro-client-discovery-call',
    WHATSAPP_NUMBER: '919363212934',
    EMAIL: 'growth.veqtro@gmail.com',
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
