(function () {
  var OFFERS = window.VEQTRO_OFFERS;
  var CONFIG = window.VEQTRO_CONFIG || {};
  var FORMAT = window.VEQTRO_FORMAT;
  var EVENTS = window.VEQTRO_EVENTS;
  if (!OFFERS || !FORMAT) return;

  var RATES = { INR: 1, USD: 0.012, GBP: 0.0095 };
  var CUR = 'INR';
  var INDUSTRY = document.body.getAttribute('data-industry') || '';

  function formatMoney(n) { return FORMAT.num(n, CUR, RATES); }
  function formatRange(a, b) { return FORMAT.range(a, b, CUR, RATES); }

  function renderOfferFields() {
    var nodes = document.querySelectorAll('[data-offer]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-offer');
      if (key === 'A.setup') el.textContent = formatRange(OFFERS.A.setup[0], OFFERS.A.setup[1]);
      else if (key === 'A.retainer') el.textContent = 'from ' + formatMoney(OFFERS.A.retainer.from) + '/mo to ' + formatMoney(OFFERS.A.retainer.to) + '+/mo';
      else if (key === 'A.launch') el.textContent = OFFERS.A.launch + ' Days Launch';
      else if (key === 'A.t1') el.textContent = formatRange(OFFERS.A.tiers[0][1][0], OFFERS.A.tiers[0][1][1]);
      else if (key === 'A.t2') el.textContent = formatRange(OFFERS.A.tiers[1][1][0], OFFERS.A.tiers[1][1][1]);
      else if (key === 'B.setup') el.textContent = formatRange(OFFERS.B.setup[0], OFFERS.B.setup[1]);
      else if (key === 'B.retainer') el.textContent = formatRange(OFFERS.B.retainer.from, OFFERS.B.retainer.to) + '/mo optional';
      else if (key === 'B.launch') el.textContent = OFFERS.B.launch + ' Days Launch';
      else if (key === 'B.t1') el.textContent = formatRange(OFFERS.B.tiers[0][1][0], OFFERS.B.tiers[0][1][1]);
      else if (key === 'B.t2') el.textContent = formatRange(OFFERS.B.tiers[1][1][0], OFFERS.B.tiers[1][1][1]);
      else if (key === 'C.setup') el.textContent = formatRange(OFFERS.C.setup[0], OFFERS.C.setup[1]);
      else if (key === 'C.monthly') el.textContent = formatRange(OFFERS.C.monthly[0], OFFERS.C.monthly[1]) + '/mo';
      else if (key === 'C.kickoff') el.textContent = formatMoney(OFFERS.C.kickoff) + ' one-time kickoff';
      else if (key === 'C.launch') el.textContent = OFFERS.C.launch + ' Days Launch';
      else if (key === 'D.web') el.textContent = formatRange(OFFERS.D.websiteSetupRange[0], OFFERS.D.websiteSetupRange[1]);
      else if (key === 'D.D1') el.textContent = formatRange(OFFERS.D.tiers.D1.price[0], OFFERS.D.tiers.D1.price[1]);
      else if (key === 'D.D1.days') el.textContent = OFFERS.D.tiers.D1.days + ' Days';
      else if (key === 'D.D2') el.textContent = formatRange(OFFERS.D.tiers.D2.price[0], OFFERS.D.tiers.D2.price[1]);
      else if (key === 'D.D2.days') el.textContent = OFFERS.D.tiers.D2.days + ' Days';
      else if (key === 'D.D3') el.textContent = formatRange(OFFERS.D.tiers.D3.price[0], OFFERS.D.tiers.D3.price[1]);
      else if (key === 'D.D3.days') el.textContent = OFFERS.D.tiers.D3.days + ' Days';
      else if (key === 'D.D4') el.textContent = formatRange(OFFERS.D.tiers.D4.price[0], OFFERS.D.tiers.D4.price[1]);
      else if (key === 'D.D4.days') el.textContent = OFFERS.D.tiers.D4.days + ' Days';
      else if (key === 'D.D5') el.textContent = formatRange(OFFERS.D.tiers.D5.price[0], OFFERS.D.tiers.D5.price[1]);
      else if (key === 'D.D5.days') el.textContent = OFFERS.D.tiers.D5.days + ' Days';
      else if (key === 'pilot.price') el.textContent = formatMoney(OFFERS.pilot.standardPrice || OFFERS.pilot.price);
      else if (key === 'pilot.promo') el.textContent = formatMoney(OFFERS.pilot.foundingPromoPrice);
      else if (key === 'pilot.days') el.textContent = OFFERS.pilot.days + ' Days Live';
    }
  }

  function wireCurrency() {
    var btns = document.querySelectorAll('.cur-btn[data-cur]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        CUR = this.getAttribute('data-cur') || 'INR';
        for (var j = 0; j < btns.length; j++) {
          var active = btns[j].getAttribute('data-cur') === CUR;
          btns[j].classList.toggle('active', active);
          btns[j].setAttribute('aria-pressed', active ? 'true' : 'false');
        }
        renderOfferFields();
      });
    }
  }

  function mountAuditModal() {
    var dlg = document.createElement('dialog');
    dlg.id = 'auditDlg';
    dlg.setAttribute('aria-labelledby', 'auditDlgTitle');
    dlg.innerHTML = [
      '<div class="dlg-hd">',
      '  <div>',
      '    <span class="mono-l">VEQTRO Conversion Review</span>',
      '    <h2 id="auditDlgTitle" style="font-family:var(--d);font-size:32px;font-weight:400;margin-top:4px;">Request Your Review or Audit</h2>',
      '  </div>',
      '  <button type="button" class="dlg-close" id="auditDlgClose" aria-label="Close modal">&times;</button>',
      '</div>',
      '<p id="auditPlanBadge" class="mono-l" style="margin-bottom:14px;color:var(--cu2);"></p>',
      '<form id="subPageAuditForm" class="f-grid" novalidate>',
      '  <input type="text" name="website_confirm" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">',
      '  <label class="lbl">Business / Clinic Name *',
      '    <input type="text" name="company" id="fCompany" required autocomplete="organization" placeholder="Your clinic, studio or firm name">',
      '  </label>',
      '  <label class="lbl">Website or Google Maps Link (optional)',
      '    <input type="text" name="url" id="fUrl" placeholder="https://yourbusiness.com or Google Maps URL">',
      '  </label>',
      '  <label class="lbl">Monthly Paid Ad Budget (optional)',
      '    <select name="budget" id="fBudget">',
      '      <option value="Not currently running paid ads.">Not currently running paid ads.</option>',
      '      <option value="Under ₹15,000/mo">Under ₹15,000 / mo</option>',
      '      <option value="₹15,000 – ₹35,000/mo">₹15,000 – ₹35,000 / mo</option>',
      '      <option value="₹35,000 – ₹75,000/mo">₹35,000 – ₹75,000 / mo</option>',
      '      <option value="₹75,000+/mo">₹75,000+ / mo</option>',
      '    </select>',
      '  </label>',
      '  <label class="lbl">Work Email (provide email or WhatsApp)',
      '    <input type="email" name="email" id="fEmail" autocomplete="email" placeholder="founder@company.com">',
      '  </label>',
      '  <label class="lbl">WhatsApp Number (India +91 default — provide email or WhatsApp)',
      '    <input type="tel" name="wa" id="fWa" autocomplete="tel" placeholder="+91 98XXXXXXXX">',
      '  </label>',
      '  <p style="font-size:12px;color:var(--soft);line-height:1.45;">Choose how we may reply regarding this request only (no promotional mailings). You can withdraw permission anytime by emailing <a href="mailto:growth.veqtro@gmail.com" style="color:var(--cu2);">growth.veqtro@gmail.com</a>.</p>',
      '  <label class="f-consent">',
      '    <input type="checkbox" id="fConsentEmail" name="consent_email">',
      '    <span>Email permission: VEQTRO may reply by email about this enquiry only.</span>',
      '  </label>',
      '  <label class="f-consent">',
      '    <input type="checkbox" id="fConsentWa" name="consent_whatsapp">',
      '    <span>WhatsApp permission: VEQTRO may reply on WhatsApp about this enquiry only.</span>',
      '  </label>',
      '  <p style="font-size:11.5px;color:var(--soft);"><button type="button" id="openPrivacyBtn" style="background:none;border:0;color:var(--cu2);text-decoration:underline;cursor:pointer;font-size:inherit;padding:0;">Privacy Policy &amp; Data Deletion</button></p>',
      '  <div id="fErr" class="f-err" aria-live="polite"></div>',
      '  <div id="fFallback" style="display:none;background:rgba(184,105,46,0.12);border:1px solid var(--hl);padding:12px;border-radius:.75rem;font-size:13px;"></div>',
      '  <div id="fSuccess" style="display:none;background:rgba(4,120,87,0.16);border:1px solid rgba(52,211,153,0.4);padding:14px;border-radius:.75rem;font-size:13.5px;color:#ECFDF5;" aria-live="polite"></div>',
      '  <button type="submit" id="fSubmitBtn" class="btn btn-copper">Send Request →</button>',
      '</form>'
    ].join('');
    document.body.appendChild(dlg);

    var privDlg = document.createElement('dialog');
    privDlg.id = 'privDlg';
    privDlg.setAttribute('aria-labelledby', 'privDlgTitle');
    privDlg.innerHTML = [
      '<div class="dlg-hd">',
      '  <h2 id="privDlgTitle" style="font-family:var(--d);font-size:28px;font-weight:400;">Privacy Policy</h2>',
      '  <button type="button" class="dlg-close" id="privDlgClose" aria-label="Close privacy policy">&times;</button>',
      '</div>',
      '<div style="font-size:13.5px;color:#D4CFC7;display:grid;gap:12px;line-height:1.6;">',
      '  <p><strong style="color:#FCFBF8;">1. Data Collected &amp; Purpose:</strong> We collect only the minimum details needed to review your enquiry and reply on your chosen channel(s): business name, optional website/Maps URL, optional ad budget range, email and/or WhatsApp number, campaign attribution tags, and separate consent choices with timestamp and version.</p>',
      '  <p><strong style="color:#FCFBF8;">2. Separate Permissions &amp; Opt-Out:</strong> WhatsApp permission and email permission are collected separately and never bundled with promotional marketing. Withdraw consent or request deletion anytime by emailing <a href="mailto:growth.veqtro@gmail.com" style="color:var(--cu2);">growth.veqtro@gmail.com</a>.</p>',
      '  <p><strong style="color:#FCFBF8;">3. Retention &amp; Healthcare Data:</strong> Enquiry data is retained only as long as needed to serve the request. Do not send patient names, medical records, or sensitive health details through this form.</p>',
      '  <p style="font-size:12px;color:#A6A098;border-top:1px solid var(--hl);padding-top:10px;">Designed with data minimisation principles aligned with India\'s phased DPDP framework; not legal advice.</p>',
      '</div>'
    ].join('');
    document.body.appendChild(privDlg);

    var lastTrigger = null;
    function openModal(plan) {
      lastTrigger = document.activeElement;
      document.getElementById('auditPlanBadge').textContent = 'SELECTED FOCUS · ' + (plan || 'Conversion Review');
      dlg.setAttribute('data-plan', plan || '');
      document.getElementById('fErr').textContent = '';
      document.getElementById('fFallback').style.display = 'none';
      document.getElementById('fSuccess').style.display = 'none';
      dlg.showModal();
      if (EVENTS) EVENTS.track('form_open', { label: plan || INDUSTRY || 'subpage' });
      var first = document.getElementById('fCompany') || document.getElementById('fUrl');
      if (first) first.focus();
    }
    function closeModal(d) {
      if (d.open) d.close();
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    }

    document.getElementById('auditDlgClose').addEventListener('click', function () { closeModal(dlg); });
    document.getElementById('privDlgClose').addEventListener('click', function () { privDlg.close(); });
    document.getElementById('openPrivacyBtn').addEventListener('click', function () { privDlg.showModal(); });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeModal(dlg); });

    var termsDlg = document.createElement('dialog');
    termsDlg.id = 'termsDlg';
    termsDlg.setAttribute('aria-labelledby', 'termsDlgTitle');
    termsDlg.innerHTML = [
      '<div class="dlg-hd">',
      '  <h2 id="termsDlgTitle" style="font-family:var(--d);font-size:28px;font-weight:400;">Terms of Service</h2>',
      '  <button type="button" class="dlg-close" id="termsDlgClose" aria-label="Close terms of service">&times;</button>',
      '</div>',
      '<div style="font-size:13.5px;color:#D4CFC7;display:grid;gap:12px;line-height:1.6;">',
      '  <p><strong style="color:#FCFBF8;">1. Scope &amp; Ownership:</strong> All pillars follow fixed written scopes. Client retains 100% ownership of domain, hosting, analytics, ad accounts, CRM accounts, WATI/Interakt instances, and approved creative assets.</p>',
      '  <p><strong style="color:#FCFBF8;">2. Performance Disclaimer:</strong> VEQTRO builds practical digital infrastructure and does not guarantee leads, revenue, Google rankings, ROAS, or conversion improvements.</p>',
      '  <p><strong style="color:#FCFBF8;">3. Payment, Warranty &amp; Cancellation:</strong> 50% advance / 50% at launch or handover on setups. Website builds include a 14-day post-handover defect-correction period for agreed functionality. Monthly retainers bill in advance per 30-day cycle and cancel with 30 days\' written notice to growth.veqtro@gmail.com. Setup fees are non-refundable once execution begins. Prices exclude GST (currently assumed at 18%, subject to accountant verification).</p>',
      '</div>'
    ].join('');
    document.body.appendChild(termsDlg);
    document.getElementById('termsDlgClose').addEventListener('click', function () { termsDlg.close(); });

    var legBtns = document.querySelectorAll('[data-legal-modal]');
    for (var l = 0; l < legBtns.length; l++) {
      legBtns[l].addEventListener('click', function () {
        var which = this.getAttribute('data-legal-modal');
        if (which === 'privacy') privDlg.showModal();
        else if (which === 'terms' || which === 'payments') termsDlg.showModal();
        else if (which === 'faq') {
          var f = document.querySelector('.faq-sec');
          if (f) f.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    var triggers = document.querySelectorAll('[data-open]');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var plan = this.getAttribute('data-plan') || 'Conversion Review';
        if (EVENTS) EVENTS.track('cta_click', { label: plan });
        openModal(plan);
      });
    }

    var form = document.getElementById('subPageAuditForm');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errEl = document.getElementById('fErr');
      var fbEl = document.getElementById('fFallback');
      var okEl = document.getElementById('fSuccess');
      errEl.textContent = '';
      fbEl.style.display = 'none';
      okEl.style.display = 'none';

      var hp = (form.website_confirm && form.website_confirm.value) || '';
      if (hp.trim() !== '') {
        form.reset();
        closeModal(dlg);
        return;
      }

      var company = (document.getElementById('fCompany').value || '').trim();
      var url = document.getElementById('fUrl').value.trim();
      var budget = document.getElementById('fBudget').value || 'Not currently running paid ads.';
      var email = document.getElementById('fEmail').value.trim();
      var wa = document.getElementById('fWa').value.trim();
      var consentEmail = document.getElementById('fConsentEmail').checked;
      var consentWa = document.getElementById('fConsentWa').checked;

      if (!company) {
        errEl.textContent = 'Please enter your business or clinic name.';
        return;
      }
      if (url && !/^https?:\/\/.+/i.test(url) && url.indexOf('.') === -1) {
        errEl.textContent = 'Please enter a valid website or Google Maps link (or leave blank).';
        return;
      }
      if (!email && !wa) {
        errEl.textContent = 'Please enter either a work email or a WhatsApp number.';
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = 'Please enter a valid email address.';
        return;
      }
      var normWa = '';
      if (wa) {
        var digits = wa.replace(/\D/g, '');
        if (digits.length < 8 || digits.length > 15) {
          errEl.textContent = 'Please enter a valid WhatsApp number (8–15 digits, India default +91).';
          return;
        }
        normWa = wa.charAt(0) === '+' ? wa : (digits.length === 10 ? '+91' + digits : '+' + digits);
      }
      if ((!email || !consentEmail) && (!normWa || !consentWa)) {
        errEl.textContent = 'Please tick the permission box for at least one contact channel you provided (email or WhatsApp).';
        if (EVENTS) EVENTS.track('form_error', { reason: 'missing_consent' });
        return;
      }

      var qs = new URLSearchParams(window.location.search);
      var pkgName = dlg.getAttribute('data-plan') || document.title;
      var payload = {
        type: 'audit_request',
        package: pkgName,
        company: company,
        url: url,
        budget: budget,
        email: email,
        phone: normWa,
        consent_email: Boolean(email && consentEmail),
        consent_whatsapp: Boolean(normWa && consentWa),
        consent_text_version: CONFIG.CONSENT_TEXT_VERSION || '2026-12-v2',
        consent_ts: new Date().toISOString(),
        industry: qs.get('industry') || INDUSTRY || '',
        utm_source: qs.get('utm_source') || '',
        utm_medium: qs.get('utm_medium') || '',
        utm_campaign: qs.get('utm_campaign') || '',
        utm_content: qs.get('utm_content') || '',
        utm_term: qs.get('utm_term') || '',
        referrer: document.referrer || '',
        landing_path: window.location.pathname
      };

      var btn = document.getElementById('fSubmitBtn');
      btn.disabled = true;
      btn.textContent = 'Sending...';
      var endpoint = (CONFIG && CONFIG.WEBHOOK_URL) || '/api/lead';

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) {
          return r.json().catch(function () { return {}; }).then(function (d) {
            throw new Error(d.error || ('HTTP ' + r.status));
          });
        }
        return r.json();
      }).then(function (data) {
        if (!data || data.ok !== true) throw new Error('Unconfirmed response');
        if (EVENTS) EVENTS.track('form_submit', { label: pkgName });
        okEl.style.display = 'block';
        okEl.textContent = 'Request received. We will reply via your permitted channel(s) ' + (CONFIG.RESPONSE_SLA_TEXT || 'within one business day') + '.';
        form.reset();
      }).catch(function () {
        if (EVENTS) EVENTS.track('form_error', { reason: 'webhook_failed' });
        var summary = 'VEQTRO request (' + pkgName + ')\nCompany: ' + company + '\nWebsite: ' + (url || 'n/a') + '\nAd Budget: ' + budget + '\nEmail: ' + (email || 'n/a') + '\nWhatsApp: ' + (normWa || 'n/a');
        errEl.textContent = 'Could not reach the automated intake endpoint right now. Nothing was submitted automatically — use a direct option below:';
        fbEl.style.display = 'block';
        fbEl.innerHTML = 'Send directly via <a href="https://wa.me/' + (CONFIG.WHATSAPP_NUMBER || '919363212934') + '?text=' + encodeURIComponent(summary) + '" target="_blank" rel="noopener noreferrer" style="color:var(--cu2);text-decoration:underline;">WhatsApp</a> or <a href="mailto:growth.veqtro@gmail.com?subject=' + encodeURIComponent('VEQTRO Request · ' + company) + '&body=' + encodeURIComponent(summary) + '" style="color:var(--cu2);text-decoration:underline;">Email (growth.veqtro@gmail.com)</a>.';
      }).finally(function () {
        btn.disabled = false;
        btn.textContent = 'Send Request →';
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderOfferFields();
    wireCurrency();
    mountAuditModal();
  });
})();
