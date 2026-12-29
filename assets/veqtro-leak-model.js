(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.VEQTRO_LEAK_MODEL = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var ASSUMPTIONS = {
    version: '2026-12-v2',
    status: 'VEQTRO working assumptions — unvalidated. Replace with measured data from client audits.',
    decay: { lt5m: 0.12, m30_60: 0.38, h2_4: 0.65, nextDay: 0.84 },
    recovery: { conservative: 0.50, base: 0.75 }
  };

  var BUCKET_META = {
    lt5m: { code: 'lt5m', pct: 12, label: 'Under 5 min' },
    m30_60: { code: 'm30_60', pct: 38, label: '30–60 min' },
    h2_4: { code: 'h2_4', pct: 65, label: '2–4 hours' },
    nextDay: { code: 'nextDay', pct: 84, label: 'Next day' }
  };

  function resolveBucket(bucketOrPct) {
    if (typeof bucketOrPct === 'string') {
      if (ASSUMPTIONS.decay.hasOwnProperty(bucketOrPct)) return bucketOrPct;
      if (bucketOrPct === '12') return 'lt5m';
      if (bucketOrPct === '38') return 'm30_60';
      if (bucketOrPct === '65') return 'h2_4';
      if (bucketOrPct === '84') return 'nextDay';
    }
    var n = Number(bucketOrPct);
    if (n <= 15) return 'lt5m';
    if (n <= 45) return 'm30_60';
    if (n <= 70) return 'h2_4';
    return 'nextDay';
  }

  /**
   * Maps percentage answer/follow-up rates (e.g. Free Marketing Audit inputs)
   * onto the single unified response-time decay bucket table cleanly.
   */
  function mapRatesToBucket(responseRatePct, followUpRatePct) {
    var rr = Math.max(0, Math.min(100, Number(responseRatePct) || 0));
    var fr = Math.max(0, Math.min(100, Number(followUpRatePct) || 0));
    var compositeSpeedScore = rr * 0.6 + fr * 0.4;
    if (compositeSpeedScore >= 78) return 'lt5m';
    if (compositeSpeedScore >= 52) return 'm30_60';
    if (compositeSpeedScore >= 30) return 'h2_4';
    return 'nextDay';
  }

  function computeLeak(input) {
    var opts = input || {};
    var leads = Math.max(0, Number(opts.leads) || 0);
    var adSpendMonthly = Math.max(0, Number(opts.adSpendMonthly) || 0);
    var dealValue = Math.max(0, Number(opts.dealValue) || 0);
    var closeRate = Number(opts.closeRate);
    if (isNaN(closeRate)) closeRate = 0.20;
    if (closeRate > 1) closeRate = closeRate / 100;
    closeRate = Math.max(0, Math.min(1, closeRate));

    var bucket = opts.bucket
      ? resolveBucket(opts.bucket)
      : (opts.responseRatePct !== undefined ? mapRatesToBucket(opts.responseRatePct, opts.followUpRatePct) : 'm30_60');

    var decay = (opts.customDecay && typeof opts.customDecay[bucket] === 'number')
      ? Math.max(0.01, Math.min(0.99, opts.customDecay[bucket]))
      : ASSUMPTIONS.decay[bucket];

    var consRec = (typeof opts.conservativeRecovery === 'number')
      ? Math.max(0.05, Math.min(0.95, opts.conservativeRecovery))
      : ASSUMPTIONS.recovery.conservative;
    var baseRec = (typeof opts.baseRecovery === 'number')
      ? Math.max(consRec, Math.min(0.99, opts.baseRecovery))
      : ASSUMPTIONS.recovery.base;

    var leadsLostYear = leads * 12 * decay;
    var leakedYear = leadsLostYear * closeRate * dealValue;
    var recoverableLow = leakedYear * consRec;
    var recoverableBase = leakedYear * baseRec;
    var costPerLead = leads > 0 ? adSpendMonthly / leads : 0;
    var adWastedYear = costPerLead * leadsLostYear;

    return {
      version: ASSUMPTIONS.version,
      status: ASSUMPTIONS.status,
      bucket: bucket,
      bucketLabel: BUCKET_META[bucket].label,
      decay: decay,
      decayPct: Math.round(decay * 100),
      closeRate: closeRate,
      leadsLostYear: leadsLostYear,
      leakedYear: leakedYear,
      recoverableLow: recoverableLow,
      recoverableBase: recoverableBase,
      costPerLead: costPerLead,
      atRiskAcquisitionCostYear: adWastedYear,
      adWastedYear: adWastedYear,
      remainingAfterBase: Math.max(0, leakedYear - recoverableBase),
      recoveryConservative: consRec,
      recoveryBase: baseRec
    };
  }

  return {
    ASSUMPTIONS: ASSUMPTIONS,
    BUCKET_META: BUCKET_META,
    resolveBucket: resolveBucket,
    mapRatesToBucket: mapRatesToBucket,
    computeLeak: computeLeak
  };
});
