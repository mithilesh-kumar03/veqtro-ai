(function () {
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.documentElement.classList.contains('js-ready')) {
    document.documentElement.classList.add('js-ready');
  }

  function initSpotlights() {
    if (RM || !(window.matchMedia && window.matchMedia('(hover: hover)').matches)) return;
    var targets = document.querySelectorAll('.led-cell, .ctl-card, .out-dark, .pr-card, .card-box, .card-dark, .sample-card, .faq-card, .pg, .card, .note > div, .sg > div');
    for (var i = 0; i < targets.length; i++) {
      (function (el) {
        el.classList.add('vq-spot');
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect();
          el.style.setProperty('--vq-mx', (e.clientX - r.left).toFixed(1) + 'px');
          el.style.setProperty('--vq-my', (e.clientY - r.top).toFixed(1) + 'px');
        });
      })(targets[i]);
    }
  }

  function initSubpageRevealAndRail() {
    var nav = document.querySelector('nav.site-nav');
    if (nav && !document.getElementById('scroll-rail')) {
      var rail = document.createElement('div');
      rail.className = 'vq-rail';
      rail.setAttribute('aria-hidden', 'true');
      nav.appendChild(rail);
      var updateRail = function () {
        var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        rail.style.transform = 'scaleX(' + Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4) + ')';
        nav.style.boxShadow = window.scrollY > 10 ? '0 8px 28px rgba(17, 18, 22, 0.06)' : 'none';
      };
      window.addEventListener('scroll', updateRail, { passive: true });
      updateRail();
    }

    var els = document.querySelectorAll('.page-hero, .grid-2 > *, .price-band, .faq-sec, .cta-strip');
    if (!els.length) return;
    if (RM || !('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('vq-in');
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      for (var k = 0; k < entries.length; k++) {
        if (entries[k].isIntersecting) {
          entries[k].target.classList.add('vq-in');
          obs.unobserve(entries[k].target);
        }
      }
    }, { threshold: 0.08 });
    for (var j = 0; j < els.length; j++) {
      els[j].classList.add('vq-rv');
      obs.observe(els[j]);
    }
  }

  function initTelemetryCountUp() {
    var nums = document.querySelectorAll('.led-num[data-countup]');
    if (!nums.length || RM) return;
    function animateCell(el) {
      var kind = el.getAttribute('data-countup');
      var t0 = performance.now();
      var dur = 680;
      function frame(now) {
        var p = Math.min(1, (now - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        if (kind === 'lt10s') {
          el.textContent = '< ' + Math.max(1, Math.round(e * 10)) + 's';
        } else if (kind === '24h2h') {
          el.textContent = Math.max(1, Math.round(e * 24)) + 'h + ' + Math.max(1, Math.round(e * 2)) + 'h';
        } else if (kind === '247') {
          el.textContent = Math.max(1, Math.round(e * 24)) + '/' + Math.max(1, Math.round(e * 7));
        }
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    if (!('IntersectionObserver' in window)) return;
    var done = false;
    var obs = new IntersectionObserver(function (entries) {
      if (!done && entries.some(function (x) { return x.isIntersecting; })) {
        done = true;
        for (var i = 0; i < nums.length; i++) animateCell(nums[i]);
        obs.disconnect();
      }
    }, { threshold: 0.25 });
    obs.observe(nums[0].closest('.ledger') || nums[0]);
  }

  function initFaqAccordions() {
    var cards = document.querySelectorAll('.faq-sec .faq-card');
    if (!cards.length) return;
    for (var i = 0; i < cards.length; i++) {
      (function (card, idx) {
        var h3 = card.querySelector('h3');
        var p = card.querySelector('p');
        if (!h3 || !p) return;
        var qText = h3.textContent;
        var aText = p.textContent;
        card.classList.add('vq-acc');
        if (idx === 0) card.classList.add('open');

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vq-acc-btn';
        btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
        var heading = document.createElement('h3');
        heading.textContent = qText;
        var icon = document.createElement('span');
        icon.className = 'vq-acc-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = '+';
        btn.appendChild(heading);
        btn.appendChild(icon);

        var panel = document.createElement('div');
        panel.className = 'vq-acc-panel';
        var inner = document.createElement('div');
        inner.className = 'vq-acc-inner';
        var para = document.createElement('p');
        para.textContent = aText;
        inner.appendChild(para);
        panel.appendChild(inner);

        card.innerHTML = '';
        card.appendChild(btn);
        card.appendChild(panel);

        btn.addEventListener('click', function () {
          var isOpen = card.classList.toggle('open');
          btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
      })(cards[i], i);
    }
  }

  function initFloatingDock() {
    var dock = document.createElement('div');
    dock.className = 'vq-dock';
    dock.setAttribute('aria-label', 'Quick page navigation');

    var topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'vq-dock-btn';
    topBtn.textContent = '↑ Top';
    topBtn.setAttribute('aria-label', 'Scroll back to top');
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    });

    var auditBtn = document.createElement('button');
    auditBtn.type = 'button';
    auditBtn.className = 'vq-dock-btn primary';
    auditBtn.textContent = 'Request Audit →';
    auditBtn.addEventListener('click', function () {
      var trigger = document.querySelector('[data-open]');
      if (trigger) trigger.click();
    });

    dock.appendChild(topBtn);
    dock.appendChild(auditBtn);
    document.body.appendChild(dock);

    var footerVisible = false;
    var toggle = function () {
      dock.classList.toggle('on', window.scrollY > 460 && !footerVisible);
    };
    var ft = document.querySelector('footer.ft, footer#contact');
    if (ft && 'IntersectionObserver' in window) {
      var ftObs = new IntersectionObserver(function (entries) {
        footerVisible = entries.some(function (e) { return e.isIntersecting; });
        toggle();
      }, { threshold: 0.05 });
      ftObs.observe(ft);
    }
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSpotlights();
    initSubpageRevealAndRail();
    initFaqAccordions();
    initFloatingDock();
  });
})();
