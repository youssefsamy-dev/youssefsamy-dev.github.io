/* ===== الوضع الليلي / الفاتح =====
   ملف خارجي عشان CSP: script-src 'self' (مفيش أي inline).
   بيتحمّل في <head> قبل ملفات الـCSS، فبيتحدد الوضع قبل أول رسم — مفيش فلاش أبيض.
   تلات حالات: system (افتراضي) / light / dark. الاختيار بيتحفظ في localStorage وبيتغلب على النظام.
   data-default="dark" على <html> معناها إن الصفحة هويتها دارك، فلما الوضع system تفضل دارك. */
(function () {
  var KEY = 'ys-theme';
  var MODES = ['system', 'light', 'dark'];
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function readMode() {
    try {
      var v = localStorage.getItem(KEY);
      return (v === 'light' || v === 'dark' || v === 'system') ? v : 'system';
    } catch (e) { return 'system'; }
  }
  function systemTheme() { return (mq && mq.matches) ? 'dark' : 'light'; }
  function resolve(mode) {
    if (mode !== 'system') return mode;
    return root.getAttribute('data-default') === 'dark' ? 'dark' : systemTheme();
  }

  var mode = readMode();

  function apply() {
    root.setAttribute('data-theme', resolve(mode));
    root.setAttribute('data-theme-mode', mode);
  }
  apply();

  function label(m) {
    if (m === 'light') return 'الوضع: فاتح. اضغط للتبديل إلى غامق';
    if (m === 'dark') return 'الوضع: غامق. اضغط للتبديل إلى حسب النظام';
    return 'الوضع: حسب النظام. اضغط للتبديل إلى فاتح';
  }

  function syncButton() {
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    var text = label(mode);
    btn.setAttribute('aria-label', text);
    btn.setAttribute('title', text);
    btn.setAttribute('data-mode', mode);
  }

  function init() {
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    syncButton();
    btn.addEventListener('click', function () {
      mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
      apply();
      try { localStorage.setItem(KEY, mode); } catch (e) {}
      syncButton();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }

  if (mq) {
    var onChange = function () { if (mode === 'system') { apply(); syncButton(); } };
    if (mq.addEventListener) { mq.addEventListener('change', onChange); }
    else if (mq.addListener) { mq.addListener(onChange); }
  }
})();
