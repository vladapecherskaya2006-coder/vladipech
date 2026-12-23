/* Koi Oracle legal pages: show the reader's language (from the link, the app setting, or the browser) */
(function () {
  var L = ['ru', 'en', 'uk', 'de', 'es', 'it'];
  function pick() {
    var h = (location.hash || '').replace('#', '');
    if (L.indexOf(h) >= 0) return h;
    try { var a = JSON.parse(localStorage.getItem('koi:lang') || 'null'); if (L.indexOf(a) >= 0) return a; } catch (e) { }
    var n = (navigator.language || 'en').slice(0, 2);
    return L.indexOf(n) >= 0 ? n : 'en';
  }
  function show(l) {
    document.documentElement.lang = l;
    [].forEach.call(document.querySelectorAll('section[lang]'), function (s) { s.classList.toggle('on', s.getAttribute('lang') === l); });
    [].forEach.call(document.querySelectorAll('nav.langs a'), function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + l); });
    [].forEach.call(document.querySelectorAll('[data-t]'), function (el) { var t = el.getAttribute('data-' + l); if (t) el.textContent = t; });
    [].forEach.call(document.querySelectorAll('nav.docs a'), function (a) { a.href = a.getAttribute('href').split('#')[0] + '#' + l; });
  }
  addEventListener('hashchange', function () { show(pick()); });
  show(pick());
})();
