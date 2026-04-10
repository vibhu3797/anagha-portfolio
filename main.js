// Mobile hamburger
(function() {
  var toggle = document.getElementById('menuToggle');
  var drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', function() {
    var isOpen = toggle.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
    drawer.classList.toggle('visible', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  drawer.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
      drawer.classList.remove('visible');
      document.body.style.overflow = '';
    });
  });
})();

// Fade-in on scroll
(function() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(function(el) {
    observer.observe(el);
  });
})();
