(function () {
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Cursor Spotlight Tracking in Nocturnal Hero
    var hero = document.querySelector('.hero');
    if (hero && !RM) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        hero.style.setProperty('--hx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        hero.style.setProperty('--hy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    }

    // 2. Scroll-Linked Subtle Orbital Rotation + Parallax
    var orbit = document.querySelector('.na-orbit-ring');
    if (orbit && !RM) {
      window.addEventListener('scroll', function () {
        orbit.style.transform = 'rotate(' + (window.scrollY * 0.08).toFixed(1) + 'deg)';
      }, { passive: true });
    }

    // 3. Custom Metallic Fill Track on Estimator Sliders
    function syncSliderFill(inp) {
      var min = parseFloat(inp.min || 0);
      var max = parseFloat(inp.max || 100);
      var val = parseFloat(inp.value || 0);
      var pct = Math.max(0, Math.min(100, ((val - min) / Math.max(1, max - min)) * 100));
      inp.style.setProperty('--pct', pct.toFixed(1) + '%');
    }
    var ranges = document.querySelectorAll('#estimator input[type="range"]');
    for (var i = 0; i < ranges.length; i++) {
      syncSliderFill(ranges[i]);
      ranges[i].addEventListener('input', function () { syncSliderFill(this); });
    }
    document.querySelectorAll('.cur-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        setTimeout(function () { ranges.forEach(syncSliderFill); }, 20);
      });
    });

    // 4. Interactive Manual vs VEQTRO Switch inside Pillar B
    var waBox = document.getElementById('wa');
    var swBtns = document.querySelectorAll('.na-wa-switch button');
    if (waBox && swBtns.length) {
      swBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          swBtns.forEach(function (x) { x.classList.remove('on'); });
          btn.classList.add('on');
          var mode = btn.getAttribute('data-mode');
          var existingManual = waBox.querySelectorAll('.msg-manual');
          existingManual.forEach(function (el) { el.remove(); });
          if (mode === 'manual') {
            waBox.querySelectorAll('.msg, .replay').forEach(function (e) { e.style.display = 'none'; });
            document.getElementById('clk').textContent = '11h 40m';
            var list = [
              ['21:14', 'mi', 'Hi, saw your ad. Do you take full-home projects?'],
              ['21:22', 'mi', 'Hello? Anyone available for project fee details?'],
              ['10:42 (+13h)', 'mo', 'Hi sir, please check brochure link.']
            ];
            list.forEach(function (item) {
              var d = document.createElement('div');
              d.className = 'msg msg-manual ' + item[1] + ' on';
              d.innerHTML = item[2] + '<small>' + item[0] + '</small>';
              waBox.appendChild(d);
            });
          } else {
            waBox.querySelectorAll('.msg, .replay').forEach(function (e) { e.style.display = ''; });
            var replay = waBox.querySelector('.replay');
            if (replay) replay.click();
          }
        });
      });
    }
  });
})();
