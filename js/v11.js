/* v11 · 舜王广告·双桥 | 全站公用 */
(function () {
  'use strict';

  /* 1. 根域名自动跳 www（全站唯一规则） */
  (function () {
    var host = location.hostname;
    if (!host) return;
    if (/^www\./i.test(host)) return;
    if (/^(localhost|127\.|0\.0\.0\.0|\[)/i.test(host)) return;
    if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(host)) return;
    if (host.indexOf('.') < 0) return;
    if (/\.(local|test|dev|lan)$/i.test(host)) return;
    location.replace(location.protocol + '//www.' + host + location.pathname + location.search + location.hash);
  })();

  document.addEventListener('DOMContentLoaded', function () {
    /* 2. 英雄区轮播 */
    document.querySelectorAll('.pvh').forEach(function (hv) {
      var slides = hv.querySelectorAll('.pvh__sl');
      if (slides.length < 2) return;
      var dotsBox = hv.querySelector('.pvh__dots');
      var kickEl = hv.querySelector('.pvh__kick');
      var h1El = hv.querySelector('h1');
      var ledeEl = hv.querySelector('.pvh__lede');
      var i = 0, timer = null, DUR = 6200, txtTimer = null;

      /* 每屏文案不同：随图片切换标题与导语 */
      function applyText(sl) {
        if (!sl || !sl.getAttribute('data-h1')) return;
        hv.classList.add('sw');
        if (txtTimer) clearTimeout(txtTimer);
        txtTimer = setTimeout(function () {
          if (kickEl && sl.getAttribute('data-kick')) kickEl.innerHTML = sl.getAttribute('data-kick');
          if (h1El) h1El.innerHTML = sl.getAttribute('data-h1');
          if (ledeEl) ledeEl.innerHTML = sl.getAttribute('data-lede') || '';
          hv.classList.remove('sw');
        }, 190);
      }

      function show(n) {
        slides[i].classList.remove('is-on');
        i = (n + slides.length) % slides.length;
        slides[i].classList.add('is-on');
        applyText(slides[i]);
        if (dotsBox) {
          [].forEach.call(dotsBox.children, function (b, k) { b.classList.toggle('on', k === i); });
        }
      }
      function play() { stop(); timer = setInterval(function () { show(i + 1); }, DUR); }
      function stop() { if (timer) { clearInterval(timer); timer = null; } }

      if (dotsBox) {
        [].forEach.call(dotsBox.children, function (b, k) {
          b.addEventListener('click', function () { show(k); play(); });
        });
      }
      hv.addEventListener('mouseenter', stop);
      hv.addEventListener('mouseleave', play);
      var sx = 0;
      hv.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; stop(); }, { passive: true });
      hv.addEventListener('touchend', function (e) {
        var dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
        play();
      });
      play();
    });

    /* 3. 图片灯箱 */
    var box = document.createElement('div');
    box.className = 'lb';
    box.innerHTML = '<span class="lb__x">×</span><div><img alt=""><div class="lb__cap"></div></div>';
    document.body.appendChild(box);
    var bimg = box.querySelector('img'), bcap = box.querySelector('.lb__cap');

    document.addEventListener('click', function (e) {
      var f = e.target.closest && e.target.closest('.shot,.wall figure,.px figure,.gx figure,.fx figure,.ch__gal figure');
      if (!f) return;
      var img = f.querySelector('img');
      if (!img) return;
      var cap = f.querySelector('figcaption');
      bimg.src = img.getAttribute('data-full') || img.src;
      bcap.textContent = (cap && cap.textContent.trim()) || img.alt || '';
      box.classList.add('on');
    });
    box.addEventListener('click', function () { box.classList.remove('on'); });
    document.addEventListener('keyup', function (e) { if (e.key === 'Escape') box.classList.remove('on'); });

    /* 4. 进场动画 */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
    }
  });
})();
