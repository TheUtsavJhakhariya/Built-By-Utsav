// Scroll reveal. Add data-reveal (or data-reveal="blur") to any element.
// Call scanReveal() again after rendering new content.

let io;

function scanReveal(root = document) {
  if (reducedMotion()) return;
  io ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('is-reveal-pending');
        io.unobserve(entry.target);
      }),
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  $$('[data-reveal]:not([data-reveal-done])', root).forEach((el) => {
    el.setAttribute('data-reveal-done', '');
    // Anything already on screen stays visible - no flash on load.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.classList.add('is-reveal-pending');
    requestAnimationFrame(() => el.classList.add('is-reveal-ready'));
    io.observe(el);
  });
}
