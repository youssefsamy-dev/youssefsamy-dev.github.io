/* ===================================================================
   الحركة مع السكرول — IntersectionObserver، صفر مكتبات، صفر inline.
   -------------------------------------------------------------------
   القواعد اللي الملف ده ملتزم بها:
   1) المحتوى ظاهر 100% من غير JS: مفيش أي حالة مخفية في الـCSS قبل ما
      الملف ده يشتغل. الإخفاء كله بيتضاف من هنا في الرانتايم.
   2) prefers-reduced-motion: reduce → الملف بيخرج من أول سطر: مفيش كلاس،
      مفيش مستمع، مفيش أي حركة.
   3) بدون IntersectionObserver (متصفح قديم) → الملف بيخرج والمحتوى عادي.
   4) تصنيف قوة الجهاز:
        low  = ظهور + إزاحة 10px، بدون stagger وبدون blur
        mid  = ظهور + إزاحة 16px + stagger بين عناصر القسم
        high = نفس الـmid + blur خفيف في البداية + بارالاكس 10px على الصور
      التصنيف من عدد الأنوية والذاكرة، وبينزل درجة لو أول فريمات كانت بطيئة.
   5) كل التعديلات على العناصر بـclassList وبـCSSOM property setters بس —
      مفيش setAttribute('style') ولا cssText (CSP: style-src 'self').
   =================================================================== */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduced = function () { return !!(mq && mq.matches); };

  if (reduced()) return;
  if (!('IntersectionObserver' in window)) return;

  /* ===== 1) قوة الجهاز ===== */
  var cores = navigator.hardwareConcurrency || 2;
  var memory = navigator.deviceMemory || 4; /* Safari مبيديش deviceMemory → بنفترض 4 */
  var score = (cores >= 6 && memory >= 4) ? 3 : ((cores >= 4 && memory >= 2) ? 2 : 1);
  var NAMES = { 1: 'low', 2: 'mid', 3: 'high' };

  /* ===== 2) العناصر اللي تحت الشاشة ===== */
  var all = [].slice.call(document.querySelectorAll('main > section, .ft'));
  var vh = window.innerHeight || docEl.clientHeight;
  var watched = [];
  var i, el;

  for (i = 0; i < all.length; i++) {
    el = all[i];
    if (el.classList.contains('hero')) continue;          /* الهيرو مستثنى دايمًا */
    if (el.getBoundingClientRect().top <= vh * 0.92) continue; /* ظاهر أو شبه ظاهر: منلمسوش */
    watched.push(el);
  }
  if (!watched.length) return;                            /* صفحة قصيرة: مفيش حاجة نعملها */

  docEl.setAttribute('data-motion', NAMES[score]);
  for (i = 0; i < watched.length; i++) watched[i].classList.add('rv');

  /* ===== 3) الظهور عند الدخول ===== */
  var io = new IntersectionObserver(function (entries) {
    for (var k = 0; k < entries.length; k++) {
      if (!entries[k].isIntersecting) continue;
      entries[k].target.classList.add('rv-in');
      io.unobserve(entries[k].target);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });

  for (i = 0; i < watched.length; i++) io.observe(watched[i]);

  /* شبكة أمان: لو المراقب ما اشتغلش لأي سبب، أي حاجة وصلت الشاشة بتتفتح */
  function sweep() {
    var h = window.innerHeight || docEl.clientHeight;
    for (var k = 0; k < watched.length; k++) {
      var r = watched[k].getBoundingClientRect();
      if (r.top < h && r.bottom > 0) watched[k].classList.add('rv-in');
    }
  }
  window.addEventListener('load', function () { setTimeout(sweep, 0); }, { once: true });
  window.addEventListener('pageshow', sweep);
  window.addEventListener('resize', sweep, { passive: true });

  /* ===== 4) قياس فريمات سريع: جهاز بطيء فعليًا بينزل درجة ===== */
  function probe() {
    var t0 = 0, frames = 0, worst = 0, last = 0;
    function frame(t) {
      if (!t0) { t0 = t; last = t; }
      var d = t - last;
      last = t;
      frames++;
      if (d > worst) worst = d;
      if (t - t0 < 420) { requestAnimationFrame(frame); return; }
      var avg = (t - t0) / Math.max(1, frames);
      if ((worst > 120 || avg > 30) && score > 1) {
        score -= 1;
        docEl.setAttribute('data-motion', NAMES[score]);
      }
    }
    requestAnimationFrame(frame);
  }
  probe();

  /* ===== 5) بارالاكس خفيف — للتصنيف العالي بس ===== */
  if (score === 3) {
    var px = [].slice.call(document.querySelectorAll('.photos img'));
    var ticking = false;
    var render = function () {
      ticking = false;
      var h = window.innerHeight || docEl.clientHeight;
      for (var k = 0; k < px.length; k++) {
        var r = px[k].getBoundingClientRect();
        if (r.bottom < -80 || r.top > h + 80) continue;
        var mid = r.top + r.height / 2 - h / 2;
        var y = Math.max(-10, Math.min(10, mid * -0.045));
        px[k].style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(1.08)';
      }
    };
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(render);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    render();
  }

  /* ===== 6) لو المستخدم غيّر إعداد تقليل الحركة وهو فاتح ===== */
  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function () {
      if (!reduced()) return;
      docEl.removeAttribute('data-motion');
      for (var k = 0; k < watched.length; k++) watched[k].classList.remove('rv', 'rv-in');
      io.disconnect();
    });
  }
})();
