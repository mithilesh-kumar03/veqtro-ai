(function () {
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Scroll-Scrubbed Rotating Timing Dial + Horizontal Kinetic Ribbon + Gentle Lens Parallax
    var dial = document.getElementById('ks-dial');
    var ribbon = document.getElementById('ks-ribbon-track');
    var lensImg = document.querySelector('.close-img-wrap img');
    if (!RM && (dial || ribbon || lensImg)) {
      var curY = window.scrollY;
      var targetY = window.scrollY;
      var ticking = false;

      function tick() {
        curY += (targetY - curY) * 0.14;
        if (dial) dial.style.transform = 'rotate(' + (curY * 0.16).toFixed(2) + 'deg)';
        if (ribbon) ribbon.style.transform = 'translate3d(' + (-curY * 0.24).toFixed(1) + 'px, 0, 0)';
        if (lensImg) {
          var rect = lensImg.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            var prog = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            lensImg.style.transform = 'scale(' + (1.02 + prog * 0.06).toFixed(3) + ') translateY(' + ((0.5 - prog) * 14).toFixed(1) + 'px)';
          }
        }
        if (Math.abs(targetY - curY) > 0.3) {
          requestAnimationFrame(tick);
        } else {
          ticking = false;
        }
      }

      window.addEventListener('scroll', function () {
        targetY = window.scrollY;
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(tick);
        }
      }, { passive: true });
    }

    // 2. Copper Range Track Progress Fill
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

    // 3. Interactive Manual vs VEQTRO Switch inside Pillar B
    var waBox = document.getElementById('wa');
    var swBtns = document.querySelectorAll('.ks-wa-switch button');
    if (waBox && swBtns.length) {
      swBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          swBtns.forEach(function (x) { x.classList.remove('on'); });
          btn.classList.add('on');
          var mode = btn.getAttribute('data-mode');
          waBox.querySelectorAll('.msg-manual').forEach(function (el) { el.remove(); });
          if (mode === 'manual') {
            waBox.querySelectorAll('.msg, .replay').forEach(function (e) { e.style.display = 'none'; });
            document.getElementById('clk').textContent = '11h 40m';
            var list = [
              ['21:14', 'mi', 'Hi, saw your ad. Do you take full-home projects?'],
              ['21:22', 'mi', 'Hello? Anyone available for fee details?'],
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
