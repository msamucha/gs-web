/* top menu: the Appen panel on a computer, the whole menu on a phone */
(function () {
  var nav = document.querySelector('.nav');
  if (!nav) return;
  var burger = nav.querySelector('.nav__burger');
  var group = nav.querySelector('.nav__group');
  var drop = group.querySelector('.nav__link');
  var phone = window.matchMedia('(max-width: 1024px)');
  var timer;
  /* the photo next to the list: pictures load the first time the menu opens, then follow pointer and keyboard */
  var photo = nav.querySelector('.nav__photo');
  var items = group.querySelectorAll('.nav__item[data-foto]'), pics = {}, loaded = false;
  function load(name) {
    if (!pics[name]) {
      var shot = pics[name] = document.createElement('span');
      shot.className = 'nav__shot';
      shot.innerHTML = '<img class="nav__back" alt="" src="images/menu-bag-' + name + '.webp"><img class="nav__ui" alt="" src="images/menu-ui-' + name + '.webp">';
      photo.insertBefore(shot, photo.firstChild);
      shot.offsetWidth; /* so the first one fades in too */
    }
    return pics[name];
  }
  function show(item) {
    var pic = load(item.dataset.foto);
    for (var n in pics) pics[n].classList.toggle('is-on', pics[n] === pic);
    photo.href = item.getAttribute('href');
    photo.querySelector('.nav__cap b').textContent = item.querySelector('.nav__name').textContent;
    photo.querySelector('.nav__cap span').textContent = item.querySelector('.nav__what').textContent;
  }
  function ready() {
    if (!photo || !items.length) return;
    if (phone.matches || !loaded) show(items[0]);
    if (!phone.matches && !loaded) { loaded = true; items.forEach(function (i) { load(i.dataset.foto); }); }
  }
  items.forEach(function (i) {
    ['pointerenter', 'focus'].forEach(function (e) { i.addEventListener(e, function () { if (photo && !phone.matches) show(i); }); });
  });
  function panel(open) { if (open) ready(); clearTimeout(timer); group.classList.toggle('is-open', open); drop.setAttribute('aria-expanded', open); }
  function menu(open) { if (open) ready(); nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); }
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
