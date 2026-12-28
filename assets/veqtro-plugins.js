(function () {
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.documentElement.classList.contains('js-ready')) {
    document.documentElement.classList.add('js-ready');
  }

  function initSpotlights() {
    if (RM || !(window.matchMedia && window.matchMedia('(hover: hover)').matches)) return;
    var targets = document.querySelectorAll('.led-cell, .ctl-card, .out-dark, .pr-card, .card-box, .card-dark, .section-block:not(.light), .step-card, .offer-price-box, .vq-p-tile, .sample-card, .faq-card, .pg, .card, .note > div, .sg > div');
    for (var i = 0; i < targets.length; i++) {
      (function (el) {
        if (el.dataset.vqSpotBound) return;
        el.dataset.vqSpotBound = '1';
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
    if (!document.getElementById('scroll-rail') && document.querySelector('nav.site-nav')) {
      var rail = document.createElement('div');
      rail.id = 'scroll-rail';
      rail.className = 'vq-rail';
      rail.setAttribute('aria-hidden', 'true');
      document.body.appendChild(rail);
      var updateRail = function () {
        var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        rail.style.transform = 'scaleX(' + Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4) + ')';
      };
      window.addEventListener('scroll', updateRail, { passive: true });
      updateRail();
    }

    var els = document.querySelectorAll('.page-hero, .grid-2 > *, .grid-3 > *, .section-block, .vq-pillars-strip, .price-band, .faq-sec, .cta-strip');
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
    }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });
    for (var j = 0; j < els.length; j++) {
      var r = els[j].getBoundingClientRect();
      els[j].classList.add('vq-rv');
      if (r.top < window.innerHeight + 100) {
        els[j].classList.add('vq-in');
      } else {
        obs.observe(els[j]);
      }
    }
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
