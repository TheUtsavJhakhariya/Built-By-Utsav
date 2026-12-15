// Header: active nav state. Stays sticky at the top while scrolling.

function initHeader() {
  const page = document.body.dataset.page;
  $$('[data-nav]').forEach((a) => {
    const on = a.dataset.nav === page;
    a.classList.toggle('is-active', on);
    if (on) a.setAttribute('aria-current', 'page');
  });
}
