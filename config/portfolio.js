(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.VEQTRO_PORTFOLIO = api.PORTFOLIO;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /**
   * Canonical local portfolio registry for VEQTRO (#selected-work).
   * Add future Concept Projects, Commissioned Client Projects, or Experimental Demos
   * by appending an entry below — no layout redesign required.
   *
   * Supported status values:
   *  - 'Concept Project'
   *  - 'Commissioned Client Project'
   *  - 'Experimental Demo'
   */
  var PORTFOLIO = [
    {
      id: 'monolith-garage',
      number: '001',
      name: 'Monolith Garage',
      industry: 'Automotive Detailing & Paint Protection',
      projectType: 'Independent Concept Website',
      status: 'Concept Project',
      statusLabel: 'CONCEPT PROJECT — DESIGNED & DEVELOPED BY VEQTRO.',
      description: 'A demonstration of VEQTRO\'s approach to modern business website design, responsive experiences, interactive elements and enquiry-focused user journeys.',
      desktopPreview: '/assets/portfolio-monolith-desktop.webp',
      desktopAlt: 'Desktop screenshot (1440px) of Monolith Garage concept website showing dark studio coupe hero, optical depth headline, telemetry readout bar and coverage CTA',
      mobilePreview: '/assets/portfolio-monolith-mobile.webp',
      mobileAlt: 'Mobile screenshot (390px) of Monolith Garage concept website showing responsive hero stack, clean navigation button and 2x2 studio telemetry grid',
      liveUrl: 'https://mithilesh-kumar03.github.io/monolith-garage-demo/',
      liveUrlStatus: 'LIVE_GITHUB_PAGES',
      deploymentNote: 'Separately hosted static concept demo at https://mithilesh-kumar03.github.io/monolith-garage-demo/ (repo: mithilesh-kumar03/monolith-garage-demo, vercel.json included for optional 1-click Vercel import).',
      techStack: [
        'HTML5',
        'CSS3',
        'Vanilla JS',
        'GSAP 3.13',
        'ScrollTrigger',
        'Lenis',
        'Custom SVG',
        'Clash Display'
      ],
      capabilities: [
        'Custom visual design',
        'Responsive layouts (320px–1440px)',
        'Modern typography',
        'Interactive optical gloss scrubber',
        'Interactive SVG PPF zone configurator',
        'Pinned horizontal gallery (desktop)',
        'Slide-over sample dossier drawer',
        'Reduced-motion accessibility'
      ]
    }
  ];

  return { PORTFOLIO: PORTFOLIO };
});
