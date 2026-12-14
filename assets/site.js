(function () {
  var langs = ['tr', 'en', 'de'];
  var asked = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var device = (navigator.language || 'tr').slice(0, 2);
  var first = [asked, saved, device].filter(function (l) { return langs.indexOf(l) >= 0; })[0] || 'en';
  var buttons = document.querySelectorAll('.lang button');
  function set(lang) {
    document.body.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === lang); });
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.v); }); });
  set(first);
})();
