// Lucky Bakes — shared behaviour
function openLightbox(src) {
  var box = document.getElementById('lightbox');
  if (!box) return;
  document.getElementById('lightbox-img').src = src;
  box.classList.add('open');
}
function closeLightbox() {
  var box = document.getElementById('lightbox');
  if (box) box.classList.remove('open');
}
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

// Mobile menu
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// Scroll reveal
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { obs.observe(el); });
})();

// After an upcoming event ends, switch its card to a thank-you state automatically
(function () {
  document.querySelectorAll('[data-ends]').forEach(function (card) {
    var now = window.__fakeNow || Date.now();
    if (now < Date.parse(card.getAttribute('data-ends'))) return;
    var d = card.querySelector('.ue-date');
    if (d) d.textContent = 'Sunday, 6 December · It happened ✦';
    var tag = card.querySelector('.ue-tag');
    if (tag) tag.remove();
    var t = card.querySelector('.ue-menu-title');
    if (t) t.textContent = 'What Lucky served:';
    var x = card.querySelector('.ue-extras');
    if (x) x.textContent = 'Thank you to everyone who came by to say hi! 🧡';
    document.querySelectorAll('.upcoming-note').forEach(function (n) {
      n.textContent = 'Next up: Sabha, 19 December. Timings and tickets will come from The Merchants of Happiness.';
    });
  });
})();
