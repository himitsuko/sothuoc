(function () {
  function apply() {
    var hash = (location.hash || '').toLowerCase();
    var lang = hash === '#vi' ? 'vi' : 'en';
    document.documentElement.lang = lang;

    document.querySelectorAll('main > article[id="vi"], main > article[id="en"]').forEach(function (el) {
      el.hidden = el.id !== lang;
    });

    var divider = document.querySelector('main > hr.lang-divider');
    if (divider) divider.hidden = true;

    document.querySelectorAll('.lang-switch a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').toLowerCase();
      if (href === '#' + lang) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    document.querySelectorAll('[data-vi][data-en]').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + lang);
    });

    document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var base = href.split('#')[0];
      a.href = base + '#' + lang;
    });
  }
  window.addEventListener('hashchange', apply);
  document.addEventListener('DOMContentLoaded', apply);
})();
