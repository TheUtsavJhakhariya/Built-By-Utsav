// Mobile menu (shown under 760px).

function initMenu() {
  const menu = $('[data-menu]');
  const openBtn = $('[data-menu-open]');
  const closeBtn = $('[data-menu-close]');
  if (!menu || !openBtn) return;

  const open = () => {
    menu.hidden = false;
    menu.classList.remove('is-closing');
    document.body.style.overflow = 'hidden';
    openBtn.setAttribute('aria-expanded', 'true');
    closeBtn?.focus();
  };
  const close = (instant = false) => {
    document.body.style.overflow = '';
    openBtn.setAttribute('aria-expanded', 'false');
    if (instant) { menu.hidden = true; return; }
    menu.classList.add('is-closing');
    setTimeout(() => { menu.hidden = true; menu.classList.remove('is-closing'); }, 500);
  };

  openBtn.addEventListener('click', open);
  closeBtn?.addEventListener('click', () => close());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) close(); });
  window.addEventListener('resize', () => { if (window.innerWidth >= 760 && !menu.hidden) close(true); });
}
