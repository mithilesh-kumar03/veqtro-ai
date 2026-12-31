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
    privDlg.addEventListener('click', function (e) { if (e.target === privDlg) privDlg.close(); });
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
    termsDlg.addEventListener('click', function (e) { if (e.target === termsDlg) termsDlg.close(); });

    var fCfg = (CONFIG && CONFIG.FOUNDER) || {};
    var fName = fCfg.name || 'Mithilesh Kumar';
    var fRole = fCfg.role || 'Founder';
    var fInitials = fName.trim().split(/\s+/).map(function (p) { return p.charAt(0); }).slice(0, 2).join('').toUpperCase() || 'MK';
    var fWa = (CONFIG && CONFIG.WHATSAPP_NUMBER) || '919363212934';
    var fEmail = (CONFIG && CONFIG.EMAIL) || 'growth.veqtro@gmail.com';
    var fBooking = (CONFIG && CONFIG.BOOKING_URL) || 'https://calendly.com/growth-veqtro/veqtro-client-discovery-call';
    var fBio = fCfg.bio || 'Founder-led growth and conversion partner based in Chennai. Every audit, campaign, WhatsApp workflow, and website build is scoped transparently and configured directly inside your own accounts — no junior handoffs, no lock-ins, and no unrealistic guarantees.';

    var founderDlg = document.createElement('dialog');
    founderDlg.id = 'founderDlg';
    founderDlg.setAttribute('aria-labelledby', 'founderDlgTitle');
    founderDlg.innerHTML = [
      '<div class="dlg-hd">',
      '  <div>',
      '    <span style="display:block;font-family:var(--m);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#E0A06A;margin-bottom:4px;">Direct Founder Access &middot; Chennai</span>',
      '    <h2 id="founderDlgTitle" style="font-family:var(--d);font-size:28px;font-weight:400;margin:0;"></h2>',
      '  </div>',
      '  <button type="button" class="dlg-close" id="founderDlgClose" aria-label="Close founder information">&times;</button>',
      '</div>',
      '<div style="display:flex;flex-wrap:wrap;gap:18px;align-items:center;">',
      fCfg.photo
        ? '  <img id="founderDlgPhoto" width="76" height="76" alt="" style="border-radius:14px;object-fit:cover;border:1px solid rgba(200,125,59,.45);flex:none;" />'
        : '  <div aria-hidden="true" style="width:76px;height:76px;border-radius:14px;background:linear-gradient(145deg,#17171E,#0B0B10);border:1px solid rgba(200,125,59,.45);display:grid;place-items:center;font-family:var(--d);font-size:32px;letter-spacing:.08em;color:#E0A06A;flex:none;">' + fInitials + '</div>',
      '  <div style="flex:1 1 220px;min-width:0;">',
      '    <p id="founderDlgBio" style="font-size:13.5px;color:#D4CFC7;line-height:1.6;margin:0;"></p>',
      '    <div style="display:flex;flex-wrap:wrap;gap:12px 18px;margin-top:14px;font-family:var(--m);font-size:12px;">',
      '      <a id="founderDlgWa" target="_blank" rel="noopener noreferrer" style="color:#E0A06A;text-decoration:none;border-bottom:1px solid rgba(224,160,106,.38);padding-bottom:1px;">+91 93632 12934 (WhatsApp)</a>',
      '      <a id="founderDlgMail" style="color:#E0A06A;text-decoration:none;border-bottom:1px solid rgba(224,160,106,.38);padding-bottom:1px;"></a>',
      (fCfg.linkedin ? '      <a id="founderDlgLi" target="_blank" rel="noopener noreferrer" style="color:#E0A06A;text-decoration:none;border-bottom:1px solid rgba(224,160,106,.38);padding-bottom:1px;">LinkedIn</a>' : ''),
      '    </div>',
      '  </div>',
      '</div>',
      '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;align-items:center;">',
      '  <a id="founderDlgBook" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;background:#C87D3B;color:#09090D;border:1px solid #C87D3B;border-radius:999px;padding:10px 20px;font-size:12.5px;font-weight:600;text-decoration:none;cursor:pointer;">Book Discovery Call &rarr;</a>',
      '  <button type="button" id="founderDlgDone" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;color:#F2EFEA;border:1px solid rgba(242,239,234,.28);border-radius:999px;padding:10px 20px;font-size:12.5px;font-weight:500;cursor:pointer;">Close</button>',
      '</div>'
    ].join('');
    document.body.appendChild(founderDlg);
    document.getElementById('founderDlgTitle').textContent = fName + (fRole ? ' · ' + fRole : '');
    document.getElementById('founderDlgBio').textContent = fBio;
    document.getElementById('founderDlgWa').href = 'https://wa.me/' + encodeURIComponent(fWa);
    var mailEl = document.getElementById('founderDlgMail');
    mailEl.href = 'mailto:' + encodeURIComponent(fEmail);
    mailEl.textContent = fEmail;
    document.getElementById('founderDlgBook').href = fBooking;
    if (fCfg.photo) {
      var pEl = document.getElementById('founderDlgPhoto');
      pEl.src = fCfg.photo;
      pEl.alt = fName;
    }
    if (fCfg.linkedin) {
      document.getElementById('founderDlgLi').href = fCfg.linkedin;
    }
    document.getElementById('founderDlgClose').addEventListener('click', function () { founderDlg.close(); });
    document.getElementById('founderDlgDone').addEventListener('click', function () { founderDlg.close(); });
    founderDlg.addEventListener('click', function (e) { if (e.target === founderDlg) founderDlg.close(); });

    var legBtns = document.querySelectorAll('[data-legal-modal]');
    for (var l = 0; l < legBtns.length; l++) {
      legBtns[l].addEventListener('click', function () {
        var which = this.getAttribute('data-legal-modal');
        if (which === 'founder') founderDlg.showModal();
        else if (which === 'privacy') privDlg.showModal();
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

  /* =====================================================================
     FLAGSHIP SUB-PAGE CRAFT LAYER (matches index.html WebGL & atmosphere)
     ===================================================================== */
  var PILLAR_META = {
    '/paid-ads-maps-seo': {
      code: 'Pillar A',
      launchKey: 'A.launch',
      priceKey: 'A.setup',
      fallbackPrice: '₹15,000–₹30,000',
      fallbackLaunch: '5–10 Days Launch',
      tier: 'Ads + Local Maps',
      model: 'Client Ad Accounts',
      retainer: 'From ₹7.5k/mo opt.'
    },
    '/paid-ads-maps-seo.html': null,
    '/whatsapp-conversion-ops': {
      code: 'Pillar B',
      launchKey: 'B.launch',
      priceKey: 'B.setup',
      fallbackPrice: '₹20,000–₹60,000',
      fallbackLaunch: '5–14 Days Launch',
      tier: 'Instant / Full Ops',
      model: 'Client WATI / Interakt',
      retainer: '₹7.5k–₹18k/mo opt.'
    },
    '/whatsapp-conversion-ops.html': null,
    '/content-motion-studio': {
      code: 'Pillar C',
      launchKey: 'C.launch',
      priceKey: 'C.setup',
      fallbackPrice: '₹25,000–₹45,000',
      fallbackLaunch: '7–14 Days Launch',
      tier: 'Kit + Monthly Studio',
      model: '100% Source Ownership',
      retainer: '₹18k–₹35k/mo'
    },
    '/content-motion-studio.html': null,
    '/websites-and-crm': {
      code: 'Pillar D',
      launchKey: 'D.D1.days',
      priceKey: 'D.web',
      fallbackPrice: '₹25,000–₹55,000',
      fallbackLaunch: '7–14 Days Delivery',
      tier: 'Web + CRM + Tracking',
      model: 'Client Domain & CRM',
      retainer: '14-Day Bug Warranty'
    },
    '/websites-and-crm.html': null
  };
  PILLAR_META['/paid-ads-maps-seo.html'] = PILLAR_META['/paid-ads-maps-seo'];
  PILLAR_META['/whatsapp-conversion-ops.html'] = PILLAR_META['/whatsapp-conversion-ops'];
  PILLAR_META['/content-motion-studio.html'] = PILLAR_META['/content-motion-studio'];
  PILLAR_META['/websites-and-crm.html'] = PILLAR_META['/websites-and-crm'];

  function enhanceHero() {
    var hero = document.querySelector('.page-hero');
    if (!hero) return;
    var path = window.location.pathname;
    var meta = PILLAR_META[path];

    // Wrap existing hero content inside .hero-main-col for flagship asymmetric split
    if (!hero.querySelector('.hero-main-col')) {
      var mainCol = document.createElement('div');
      mainCol.className = 'hero-main-col';
      while (hero.firstChild) mainCol.appendChild(hero.firstChild);
      hero.appendChild(mainCol);

      var firstSpan = mainCol.querySelector('.mono');
      if (firstSpan) firstSpan.classList.add('hero-kicker');
    }

    if (path.indexOf('websites-and-crm') !== -1) hero.classList.add('hero-long');

    // Append frosted telemetry quick-spec card synced to canonical OFFERS
    if (meta && !hero.querySelector('.hero-spec-card')) {
      var card = document.createElement('aside');
      card.className = 'hero-spec-card';
      card.setAttribute('aria-label', meta.code + ' quick specification');
      card.innerHTML = [
        '<div class="hero-spec-card__head">',
        '  <span class="mono">' + meta.code + ' Spec</span>',
        '  <span class="hero-spec-pill" data-offer="' + meta.launchKey + '">' + meta.fallbackLaunch + '</span>',
        '</div>',
        '<div>',
        '  <span class="mono" style="font-size:.68rem;color:var(--soft);">Fixed-Scope Range</span>',
        '  <div class="hero-spec-price" data-offer="' + meta.priceKey + '">' + meta.fallbackPrice + '</div>',
        '</div>',
        '<ul class="hero-spec-rows">',
        '  <li><span>Structure</span><span>' + meta.tier + '</span></li>',
        '  <li><span>Ownership</span><span>' + meta.model + '</span></li>',
        '  <li><span>Ongoing</span><span>' + meta.retainer + '</span></li>',
        '  <li><span>Terms</span><span>50% / 50% Split</span></li>',
        '</ul>'
      ].join('');
      hero.appendChild(card);
    }

    // Inject the EXACT WebGL liquid-copper shader canvas from index.html
    var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm || hero.querySelector('canvas.vq-sub-gl')) return;
    var c = document.createElement('canvas');
    c.className = 'vq-sub-gl';
    c.setAttribute('aria-hidden', 'true');
    hero.insertBefore(c, hero.firstChild);

    var gl = c.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) { c.remove(); return; }

    var vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
    var fs = [
      'precision highp float;uniform vec2 r,m;uniform float t,s;',
      'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
      'float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}',
      'float F(vec2 p){vec2 q=vec2(fb(p+.1*t),fb(p+vec2(5.2,1.3)-.1*t));vec2 w=vec2(fb(p+3.*q+vec2(1.7,9.2)+.12*t),fb(p+3.*q+vec2(8.3,2.8)-.1*t));return fb(p+(3.+s)*w);}',
      'void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y*1.65;vec2 d=uv-m;float di=length(d*vec2(r.x/r.y,1.));p+=normalize(d+1e-4)*.14*exp(-di*4.);',
      'float f=F(p),fx=F(p+vec2(.012,0.))-f,fy=F(p+vec2(0.,.012))-f;vec3 N=normalize(vec3(-fx*16.,-fy*16.,1.));',
      'float sp=pow(max(dot(N,normalize(vec3(.4,.6,.7))),0.),26.);float fr=pow(1.-N.z,2.);',
      'float band=smoothstep(.15,.95,abs(sin(f*7.+t*.3)));',
      'vec3 c=mix(vec3(.035,.035,.05),vec3(.56,.33,.13),smoothstep(.18,.62,f));c=mix(c,vec3(.78,.49,.23),band*.55);c+=vec3(.88,.63,.42)*(sp*.75+fr*.5);',
      'c*=(1.-.45*s)*(1.+.07*sin(t*1.05));c*=smoothstep(1.55,.15,length(uv-.5)*1.45);c+=(h(gl_FragCoord.xy+t)-.5)*.012;gl_FragColor=vec4(c,1.);}'
    ].join('\n');

    var mk = function (ty, src) { var sh = gl.createShader(ty); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
    var pr = gl.createProgram();
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, vs));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { c.remove(); return; }
    gl.useProgram(pr);
    var b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(pr, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    var ur = gl.getUniformLocation(pr, 'r');
    var ut = gl.getUniformLocation(pr, 't');
    var um = gl.getUniformLocation(pr, 'm');
    var us = gl.getUniformLocation(pr, 's');
    var mx = 0.68, my = 0.48, tx = 0.68, ty = 0.48, vis = true;

    var rs = function () {
      var scale = window.innerWidth < 768 ? 0.5 : 0.65;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5) * scale;
      c.width = Math.max(1, Math.floor(c.clientWidth * dpr));
      c.height = Math.max(1, Math.floor(c.clientHeight * dpr));
      gl.viewport(0, 0, c.width, c.height);
    };
    rs();
    window.addEventListener('resize', rs, { passive: true });
    window.addEventListener('pointermove', function (e) {
      var rect = c.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      tx = (e.clientX - rect.left) / rect.width;
      ty = 1 - (e.clientY - rect.top) / rect.height;
    }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(c);
    }
    c.addEventListener('webglcontextlost', function (e) { vis = false; e.preventDefault(); });

    (function loop(now) {
      requestAnimationFrame(loop);
      if (!vis) return;
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      var sc = Math.min(Math.max((window.scrollY || 0) / Math.max(1, window.innerHeight), 0), 1);
      gl.uniform2f(ur, c.width, c.height);
      gl.uniform1f(ut, now / 1000);
      gl.uniform2f(um, mx, my);
      gl.uniform1f(us, sc);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    })(0);
  }

  function enhanceChrome() {
    // 1. Sticky frosted header state
    var nav = document.querySelector('nav.site-nav');
    if (nav) {
      var syncNav = function () { nav.classList.toggle('is-scrolled', (window.scrollY || 0) > 28); };
      syncNav();
      window.addEventListener('scroll', syncNav, { passive: true });

      // 2. Real mobile navigation menu drawer (fixes missing links < 980px)
      var navIn = nav.querySelector('.nav-in');
      if (navIn && !navIn.querySelector('.vq-menu-btn')) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vq-menu-btn';
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Open service navigation');
        btn.textContent = 'Pillars ☰';
        navIn.appendChild(btn);

        var drawer = document.createElement('div');
        drawer.className = 'vq-mobile-nav';
        drawer.setAttribute('role', 'dialog');
        drawer.setAttribute('aria-modal', 'true');
        drawer.setAttribute('aria-label', 'Service pillars');
        drawer.setAttribute('aria-hidden', 'true');
        var curPath = window.location.pathname;
        var links = [
          { href: '/', label: 'Home Overview', code: '00' },
          { href: '/paid-ads-maps-seo', label: 'Ads & Maps SEO', code: 'A' },
          { href: '/whatsapp-conversion-ops', label: 'WhatsApp Ops', code: 'B' },
          { href: '/content-motion-studio', label: 'Content Studio', code: 'C' },
          { href: '/websites-and-crm', label: 'Websites & Lead Systems', code: 'D' }
        ];
        drawer.innerHTML = [
          '<button type="button" class="vq-mobile-close" aria-label="Close navigation">&times;</button>',
          '<ul class="vq-mobile-links">',
          links.map(function (l) {
            var active = (l.href !== '/' && curPath.indexOf(l.href) === 0) ? ' aria-current="page"' : '';
            return '<li><a href="' + l.href + '"' + active + '>' + l.label + '<span>' + l.code + '</span></a></li>';
          }).join(''),
          '</ul>',
          '<p class="mono" style="color:var(--soft);font-size:.7rem;">VEQTRO &middot; Chennai, Tamil Nadu, India</p>'
        ].join('');
        document.body.appendChild(drawer);

        var toggle = function (open) {
          drawer.classList.toggle('is-open', open);
          drawer.setAttribute('aria-hidden', String(!open));
          btn.setAttribute('aria-expanded', String(open));
          document.body.style.overflow = open ? 'hidden' : '';
          if (open) drawer.querySelector('.vq-mobile-close').focus();
          else btn.focus();
        };
        btn.addEventListener('click', function () { toggle(true); });
        drawer.querySelector('.vq-mobile-close').addEventListener('click', function () { toggle(false); });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && drawer.classList.contains('is-open')) toggle(false);
        });
      }
    }

    // 3. Pillar-to-Pillar Cross-Navigation Strip before footer
    var main = document.querySelector('main');
    if (main && !main.querySelector('.vq-pillars-strip')) {
      var curPath2 = window.location.pathname;
      var strip = document.createElement('section');
      strip.className = 'vq-pillars-strip';
      strip.setAttribute('aria-label', 'Explore all VEQTRO growth pillars');
      var all = [
        { href: '/paid-ads-maps-seo', code: 'Pillar A', name: 'Ads & Maps SEO', price: '₹15k–₹30k setup' },
        { href: '/whatsapp-conversion-ops', code: 'Pillar B', name: 'WhatsApp Ops', price: '₹20k–₹60k setup' },
        { href: '/content-motion-studio', code: 'Pillar C', name: 'Content Studio', price: '₹25k–₹45k kit' },
        { href: '/websites-and-crm', code: 'Pillar D', name: 'Websites & Lead Systems', price: '₹12k–₹55k scope' }
      ];
      strip.innerHTML = [
        '<div class="vq-pillars-strip__head">',
        '  <div><span class="mono">Connected System</span><h2>Explore All Four Pillars</h2></div>',
        '  <a href="/#pillars" class="btn btn-outline" style="padding:.55rem 1.2rem;font-size:.8rem;">Full Overview on Home →</a>',
        '</div>',
        '<div class="vq-pillar-links">',
        all.map(function (p) {
          var isCur = curPath2.indexOf(p.href) === 0 ? ' aria-current="page"' : '';
          return '<a class="vq-p-tile" href="' + p.href + '"' + isCur + '>' +
            '<span class="vq-p-tile__code">' + p.code + '</span>' +
            '<span class="vq-p-tile__name">' + p.name + '</span>' +
            '<span class="vq-p-tile__price">' + p.price + '</span>' +
          '</a>';
        }).join(''),
        '</div>'
      ].join('');
      var ctaStrip = main.querySelector('.cta-strip');
      if (ctaStrip) main.insertBefore(strip, ctaStrip);
      else main.appendChild(strip);
    }

    // 4. Add monumental copper-outlined VEQTRO footer wordmark matching index.html
    var ft = document.querySelector('footer.ft');
    if (ft && !ft.querySelector('.ft-wordmark')) {
      var wm = document.createElement('p');
      wm.className = 'ft-wordmark';
      wm.setAttribute('aria-hidden', 'true');
      wm.textContent = 'VEQTRO';
      var bottom = ft.querySelector('.ft-bottom');
      if (bottom && bottom.parentNode) bottom.parentNode.insertBefore(wm, bottom);
      else ft.appendChild(wm);
    }

    // 5. Bind copper cursor-spotlight aura on dynamically created/sub-page cards
    var spotTargets = document.querySelectorAll('.card-dark, .section-block:not(.light), .step-card, .offer-price-box, .vq-p-tile');
    var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hasHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    for (var s = 0; s < spotTargets.length; s++) {
      (function (el) {
        if (el.dataset.vqSpotBound) return;
        el.dataset.vqSpotBound = '1';
        el.classList.add('vq-spot');
        if (!rm && hasHover) {
          el.addEventListener('pointermove', function (e) {
            var r = el.getBoundingClientRect();
            el.style.setProperty('--vq-mx', (e.clientX - r.left).toFixed(1) + 'px');
            el.style.setProperty('--vq-my', (e.clientY - r.top).toFixed(1) + 'px');
          });
        }
      })(spotTargets[s]);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    enhanceHero();
    enhanceChrome();
    renderOfferFields();
    wireCurrency();
    mountAuditModal();
  });
})();
