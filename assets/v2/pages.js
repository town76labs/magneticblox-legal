/* MagneticBlox 2.0: TR/EN switch for the Privacy, Terms, Support and 404 pages.
   The first choice is made by the small inline script in <head> (?lang=, then the saved choice, then the browser language). */
(function () {
  var root = document.documentElement;

  function apply(lang, remember) {
    root.setAttribute('data-ui', lang);
    root.lang = lang;
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });
    if (remember) {
      try { localStorage.setItem('mb_lang', lang); } catch (e) {}
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) {}
    }
  }

  apply(root.getAttribute('data-ui') === 'en' ? 'en' : 'tr', false);
  document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () { apply(btn.getAttribute('data-set-lang'), true); });
  });
})();
