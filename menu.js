/* top menu: the Appen panel on a computer, the whole menu on a phone */
(function () {
  var nav = document.querySelector('.nav');
  if (!nav) return;
  var burger = nav.querySelector('.nav__burger');
  var group = nav.querySelector('.nav__group');
  var drop = group.querySelector('.nav__link');
  var phone = window.matchMedia('(max-width: 1024px)');
  var timer;
  function panel(open) { clearTimeout(timer); group.classList.toggle('is-open', open); drop.setAttribute('aria-expanded', open); }
  function menu(open) { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); }
  function sync() { panel(false); menu(false); drop.tabIndex = phone.matches ? -1 : 0; }

  burger.addEventListener('click', function () { menu(!nav.classList.contains('is-open')); });
  /* a mouse opens on hover, so its click must not close again; keyboard and touch toggle */
  var over = false;
  group.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !phone.matches) { over = true; panel(true); } });
  group.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !phone.matches) { over = false; timer = setTimeout(function () { panel(false); }, 160); } });
  drop.addEventListener('click', function (e) { if (over && e.detail > 0) { panel(true); return; } panel(!group.classList.contains('is-open')); });
  group.addEventListener('focusout', function (e) { if (!over && !phone.matches && !group.contains(e.relatedTarget)) panel(false); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) { panel(false); menu(false); } });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (nav.classList.contains('is-open')) { menu(false); burger.focus(); }
    else if (group.classList.contains('is-open')) { var inside = group.contains(document.activeElement); over = false; panel(false); if (inside) drop.focus(); }
  });
  phone.addEventListener('change', sync);
  sync();
})();
