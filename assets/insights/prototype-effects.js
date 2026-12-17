(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobileMenu = document.getElementById('mob');
  let lenis = null;
  let frame = 0;
  const syncMenu = () => {
    if (!lenis) return;
    if (mobileMenu?.classList.contains('open')) lenis.stop();
    else lenis.start();
  };
  function startScroll() {
    if (reduced.matches || typeof window.Lenis === 'undefined') return;
    lenis = new window.Lenis({lerp: .075, smoothWheel: true, wheelMultiplier: .85});
    function animate(time) { lenis.raf(time); frame = requestAnimationFrame(animate); }
    frame = requestAnimationFrame(animate);
    syncMenu();
  }
  startScroll();
  if (mobileMenu) {
    mobileMenu.setAttribute('data-lenis-prevent', '');
    new MutationObserver(syncMenu).observe(mobileMenu, {attributes: true, attributeFilter: ['class']});
  }
  const targets = [...document.querySelectorAll('.hero-content, .insight-card, .prototype-contact-band, .article-content > h2, .article-content > h3, .article-content > p, .article-content > ul, .workflow-value-section, .workflow-useful-test')];
  let observer;
  if (!reduced.matches && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {rootMargin: '0px 0px -8% 0px'});
    targets.forEach((element, index) => {
      // These use centered transforms for their wider article layout.
      if (element.matches('.workflow-value-section, .workflow-useful-test')) return;
      element.classList.add('prototype-reveal');
      if (element.matches('.insight-card')) element.style.transitionDelay = ((index % 4) * 70) + 'ms';
      observer.observe(element);
    });
  }
  const grid = document.querySelector('.insights-grid');
  if (grid) new MutationObserver(() => {
    lenis?.resize();
    grid.querySelectorAll('.insight-card:not([hidden])').forEach(card => observer?.observe(card));
  }).observe(grid, {subtree: true, attributes: true, attributeFilter: ['hidden']});
  reduced.addEventListener('change', () => {
    cancelAnimationFrame(frame);
    lenis?.destroy();
    lenis = null;
    targets.forEach(element => element.classList.add('is-visible'));
    if (!reduced.matches) startScroll();
  });
  window.addEventListener('pagehide', () => { cancelAnimationFrame(frame); lenis?.destroy(); });
})();
