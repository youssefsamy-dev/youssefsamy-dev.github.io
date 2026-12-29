/* ===== الشريط الثابت: يظهر بعد ما الزائر يعدّي الشاشة الأولى =====
   من غير JS الشريط ظاهر عادي (زي الأول). الشاشة الأولى فيها زرار واتساب
   بنفس الكلام، فبنخفي الشريط وزر الوضع وهما لسه في أول شاشة.
   كل التعديل بـdataset وclassList — مفيش أي inline style (CSP: style-src 'self'). */
(function () {
  'use strict';
  var hero = document.querySelector('.hero');
  var root = document.documentElement;
  if (!hero || !('IntersectionObserver' in window)) return;

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      root.setAttribute('data-cta', entries[i].isIntersecting ? 'hero' : 'after');
    }
  }, { threshold: 0.06 });

  io.observe(hero);
})();
