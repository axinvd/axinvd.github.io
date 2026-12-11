// Marks the section being read in the index with aria-current="location". It writes
// no text, moves nothing and changes no scrolling; without it the index is plain links.
(function () {
  var links = [].slice.call(document.querySelectorAll('.index a[href^="#"]'));
  var sections = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if (!links.length || sections.indexOf(null) >= 0) return;
  var root = document.documentElement;
  var queued = false;

  function update() {
    queued = false;
    var line = innerHeight * 0.35;
    var cur = -1;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= line) cur = i;
    }
    if (scrollY + innerHeight >= root.scrollHeight - 2) cur = sections.length - 1;
    for (var j = 0; j < links.length; j++) {
      if (j === cur) links[j].setAttribute('aria-current', 'location');
      else links[j].removeAttribute('aria-current');
    }
  }
  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }

  update();
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
})();
