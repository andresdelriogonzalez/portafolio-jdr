(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.getElementById('menuToggle');
    var closeBtn = document.getElementById('mobileNavClose');
    var mobileNav = document.getElementById('mobileNav');
    if (!toggle || !mobileNav) return;

    function open() {
      mobileNav.classList.add('open');
      mobileNav.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
    }

    function close() {
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
      toggle.focus();
    }

    toggle.addEventListener('click', function () {
      if (mobileNav.classList.contains('open')) close(); else open();
    });
    closeBtn.addEventListener('click', close);

    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) close();
    });
  });
})();
