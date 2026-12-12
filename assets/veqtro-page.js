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
      else if (key === 'pilot.price') el.textContent = formatMoney(OFFERS.pilot.price);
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
      '    <span class="mono-l">VEQTRO Growth Audit</span>',
      '    <h2 id="auditDlgTitle" style="font-family:var(--s);font-size:32px;font-weight:400;margin-top:4px;">Request Your Revenue Leak Audit</h2>',
      '  </div>',
      '  <button type="button" class="dlg-close" id="auditDlgClose" aria-label="Close modal">&times;</button>',
      '</div>',
      '<p id="auditPlanBadge" class="mono-l" style="margin-bottom:14px;color:var(--copper-l);"></p>',
      '<form id="subPageAuditForm" class="f-grid" novalidate>',
      '  <input type="text" name="website_confirm" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">',
      '  <label class="lbl">Company *',
      '    <input type="text" name="company" id="fCompany" required autocomplete="organization" placeholder="Your clinic, studio or firm name">',
      '  </label>',
      '  <label class="lbl">Website or Google Maps Link (optional)',
      '    <input type="text" name="url" id="fUrl" placeholder="https://yourclinic.com or Google Maps URL">',
      '  </label>',
      '  <label class="lbl">Monthly Marketing / Ad Budget',
      '    <select name="budget" id="fBudget">',
      '      <option value="Pilot ₹15,000">Pilot — ₹15,000</option>',
      '      <option value="₹15,000 – ₹35,000/mo">₹15,000 – ₹35,000 / mo</option>',
      '      <option value="₹35,000 – ₹75,000/mo" selected>₹35,000 – ₹75,000 / mo</option>',
      '      <option value="₹75,000+/mo">₹75,000+ / mo</option>',
      '    </select>',
      '  </label>',
      '  <label class="lbl">Work Email *',
      '    <input type="email" name="email" id="fEmail" required placeholder="founder@company.com">',
      '  </label>',
      '  <label class="lbl">WhatsApp Number (India +91 default) *',
      '    <input type="tel" name="wa" id="fWa" required placeholder="+91 98XXXXXXXX">',
      '  </label>',
      '  <label class="f-consent">',
      '    <input type="checkbox" id="fConsent" name="consent" required>',
      '    <span>I agree to VEQTRO contacting me on WhatsApp and email about this audit request. I can opt out at any time. <button type="button" id="openPrivacyBtn" style="background:none;border:0;color:var(--copper-l);text-decoration:underline;cursor:pointer;font-size:inherit;">Privacy Policy</button></span>',
      '  </label>',
      '  <div id="fErr" class="f-err" aria-live="polite"></div>',
      '  <div id="fFallback" style="display:none;background:rgba(184,105,46,0.12);border:1px solid var(--line-d);padding:12px;border-radius:var(--r-sm);font-size:13px;"></div>',
      '  <div id="fSuccess" style="display:none;background:rgba(4,120,87,0.16);border:1px solid rgba(52,211,153,0.4);padding:14px;border-radius:var(--r-sm);font-size:13.5px;color:#ECFDF5;" aria-live="polite"></div>',
      '  <button type="submit" id="fSubmitBtn" class="btn btn-copper">Send Audit Request →</button>',
      '</form>'
    ].join('');
    document.body.appendChild(dlg);

    var privDlg = document.createElement('dialog');
    privDlg.id = 'privDlg';
    privDlg.setAttribute('aria-labelledby', 'privDlgTitle');
    privDlg.innerHTML = [
      '<div class="dlg-hd">',
      '  <h2 id="privDlgTitle" style="font-family:var(--s);font-size:28px;font-weight:400;">Privacy Policy</h2>',
      '  <button type="button" class="dlg-close" id="privDlgClose" aria-label="Close privacy policy">&times;</button>',
      '</div>',
      '<div style="font-size:13.5px;color:#D4CFC7;display:grid;gap:12px;line-height:1.6;">',
      '  <p><strong style="color:#FCFBF8;">1. Data Collected &amp; Purpose:</strong> When you submit an audit request we collect your website/Google Maps link, monthly budget range, email address, WhatsApp number, attribution parameters (UTM tags, referrer, landing path, industry), and consent timestamp solely to prepare and deliver your audit or consultation.</p>',
      '  <p><strong style="color:#FCFBF8;">2. Retention &amp; Deletion:</strong> Kept only as long as needed to serve the request; delete on request by writing to growth.veqtro@gmail.com.</p>',
      '  <p style="font-size:12px;color:#A6A098;border-top:1px solid var(--line-d);padding-top:10px;">Reviewed by the owner; not legal advice.</p>',
      '</div>'
    ].join('');
    document.body.appendChild(privDlg);

    var lastTrigger = null;
    function openModal(plan) {
      lastTrigger = document.activeElement;
      document.getElementById('auditPlanBadge').textContent = 'SELECTED FOCUS · ' + (plan || 'Growth Audit');
      dlg.setAttribute('data-plan', plan || '');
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
      '  <h2 id="termsDlgTitle" style="font-family:var(--s);font-size:28px;font-weight:400;">Terms of Service</h2>',
      '  <button type="button" class="dlg-close" id="termsDlgClose" aria-label="Close terms of service">&times;</button>',
      '</div>',
      '<div style="font-size:13.5px;color:#D4CFC7;display:grid;gap:12px;line-height:1.6;">',
      '  <p><strong style="color:#FCFBF8;">1. Scope &amp; Deliverables:</strong> All pillars follow signed written deliverables. Client retains 100% ownership of Meta/Google ad accounts, GBP, WATI/Interakt instances, and rendered assets.</p>',
      '  <p><strong style="color:#FCFBF8;">2. Performance Disclaimer:</strong> VEQTRO installs measurable acquisition &amp; conversion ops systems and makes zero revenue, lead-count, or ROAS guarantees.</p>',
      '  <p><strong style="color:#FCFBF8;">3. Payment &amp; Cancellation:</strong> 50% advance / 50% launch on setups. Monthly retainers bill per 30-day cycle and cancel anytime with 30 days written notice to growth.veqtro@gmail.com. Setup fees are non-refundable once execution begins. Exclusive of GST (18%).</p>',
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
        var plan = this.getAttribute('data-plan') || 'Growth Audit';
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
        okEl.style.display = 'block';
        okEl.textContent = 'Request received. Our team will review your submission.';
        return;
      }

      var company = (document.getElementById('fCompany').value || '').trim();
      var url = document.getElementById('fUrl').value.trim();
      var budget = document.getElementById('fBudget').value;
      var email = document.getElementById('fEmail').value.trim();
      var wa = document.getElementById('fWa').value.trim();
      var consent = document.getElementById('fConsent').checked;

      if (!company) {
        errEl.textContent = 'Please enter your company or clinic name.';
        return;
      }
      if (url && !/^https?:\/\/.+/i.test(url) && url.indexOf('.') === -1) {
        errEl.textContent = 'Please enter a valid website or Google Maps link (or leave blank).';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = 'Please enter a valid email address.';
        return;
      }
      var digits = wa.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        errEl.textContent = 'Please enter a valid WhatsApp number (10+ digits, India default +91).';
        return;
      }
      var normWa = wa.charAt(0) === '+' ? wa : '+91' + digits.replace(/^91/, '').slice(-10);
      if (!consent) {
        errEl.textContent = 'Please tick the consent box so we may contact you via WhatsApp and email.';
        if (EVENTS) EVENTS.track('form_error', { reason: 'missing_consent' });
        return;
      }

      var qs = new URLSearchParams(window.location.search);
      var payload = {
        type: 'audit_request',
        package: dlg.getAttribute('data-plan') || document.title,
        company: company,
        url: url,
        budget: budget,
        email: email,
        phone: normWa,
        consent: true,
        consent_text_version: CONFIG.CONSENT_TEXT_VERSION || '2026-12-v1',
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
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function () {
        if (EVENTS) EVENTS.track('form_submit', { plan: payload.plan });
        okEl.style.display = 'block';
        okEl.innerHTML = 'Audit request logged. Expect your invite <strong>' + (CONFIG.RESPONSE_SLA_TEXT || 'within one business day') + '</strong>. <a href="https://wa.me/919363212934?text=' + encodeURIComponent('Hi VEQTRO, just submitted an audit request for ' + (payload.url || payload.email)) + '" target="_blank" rel="noopener noreferrer" style="color:#A7F3D0;text-decoration:underline;margin-left:6px;">Book a call now →</a>';
      }).catch(function () {
        if (EVENTS) EVENTS.track('form_error', { reason: 'webhook_failed' });
        var summary = 'Audit request (' + payload.plan + ') | URL: ' + (url || 'n/a') + ' | Budget: ' + budget + ' | Email: ' + email + ' | WA: ' + normWa;
        errEl.textContent = 'We could not reach the booking server right now, but your details are still in the form above.';
        fbEl.style.display = 'block';
        fbEl.innerHTML = 'Send immediately via <a href="https://wa.me/919363212934?text=' + encodeURIComponent(summary) + '" target="_blank" rel="noopener noreferrer" style="color:var(--copper-l);text-decoration:underline;">WhatsApp</a> or <a href="mailto:growth.veqtro@gmail.com?subject=' + encodeURIComponent('VEQTRO Audit Request') + '&body=' + encodeURIComponent(summary) + '" style="color:var(--copper-l);text-decoration:underline;">Email (growth.veqtro@gmail.com)</a>.';
      }).finally(function () {
        btn.disabled = false;
        btn.textContent = 'Send Audit Request →';
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderOfferFields();
    wireCurrency();
    mountAuditModal();
  });
})();
