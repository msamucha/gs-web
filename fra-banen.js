/* Fra banen: 12 more articles per press; the button leaves when there are none left */
(function () {
  var btn = document.querySelector('.fb-btn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var next = [].slice.call(document.querySelectorAll('.fb-list li:not(.is-on)'));
    next.slice(0, 12).forEach(function (li) { li.classList.add('is-on'); });
    if (next.length <= 12) btn.hidden = true;
    if (next[0]) next[0].querySelector('a').focus({ preventScroll: true });
  });
})();
