// Fade-in on scroll and a small gallery lightbox. The site works without this file.
(function () {
  document.documentElement.classList.add('js');
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var box = document.querySelector('.lightbox');
  if (!box || typeof box.showModal !== 'function') return;
  var img = box.querySelector('img');
  var cap = box.querySelector('.lb-cap');
  document.querySelectorAll('.zoom').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      var thumb = a.querySelector('img');
      img.src = a.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = a.getAttribute('data-caption') + ' (Image generated with AI)';
      box.showModal();
    });
  });
  box.addEventListener('click', function (ev) { if (ev.target === box) box.close(); });
})();
