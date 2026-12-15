// Custom cursor. Any element with data-cursor="Label" shows that label on hover.

function initCursor() {
  if (!finePointer()) return;
  const el = $('[data-cursor-el]');
  const box = $('[data-cursor-box]');
  if (!el || !box) return;

  document.documentElement.classList.add('has-fine-pointer');
  let label = null;

  window.addEventListener('mousemove', (e) => {
    el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    const target = e.target.closest?.('[data-cursor]');
    const next = target ? target.dataset.cursor : '';
    if (next !== label) {
      label = next;
      box.textContent = next;
      box.classList.toggle('has-label', !!next);
    }
  });
}
