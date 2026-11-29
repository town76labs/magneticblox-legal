/* MagneticBlox landing: keep campaign parameters across languages, and show the download bar on phones. */
(function () {
  if (window.location.search) {
    document.querySelectorAll('.language-link').forEach(function (link) {
      var url = new URL(link.href, window.location.href);
      url.search = window.location.search;
      link.href = url.href;
    });
  }
  var bar = document.querySelector('.mobile-download');
  var targets = ['hero-download', 'final-download'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if (!bar || !targets.length || !('IntersectionObserver' in window)) return;
  var visible = new Map();
  function update() {
    var anyVisible = Array.from(visible.values()).some(Boolean);
    bar.hidden = anyVisible || window.scrollY < 250;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { visible.set(entry.target, entry.isIntersecting); });
    update();
  });
  targets.forEach(function (t) { observer.observe(t); });
  window.addEventListener('scroll', update, { passive: true });
})();
