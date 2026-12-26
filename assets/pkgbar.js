/* ===================================================================
   شريط التواصل الثابت (pkgbar)
   -------------------------------------------------------------------
   الشريط مثبّت تحت، وارتفاعه بيتغير مع عرض الشاشة (السطر بيلف).
   عشان كده بنقيس ارتفاعه الفعلي ونحطّه padding أسفل الصفحة، بدل رقم
   ثابت في الـCSS كان بيسيب الشريط يزحف على الفوتر على شاشات صغيرة.
   =================================================================== */
(function () {
  var bar = document.querySelector('.pkgbar');
  if (!bar) return;
  var root = document.documentElement;

  function sync() {
    var h = Math.ceil(bar.getBoundingClientRect().height);
    if (!h) return;
    root.style.setProperty('--pkgbar-h', h + 'px');
    document.body.style.paddingBottom = (h + 12) + 'px';
  }

  sync();
  window.addEventListener('resize', sync);
  window.addEventListener('orientationchange', sync);
  window.addEventListener('load', sync);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
  if (window.ResizeObserver) new ResizeObserver(sync).observe(bar);
})();
