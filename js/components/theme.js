// Light / dark toggle. Saved in localStorage; applied before paint in each page's <head>.
// Switching reveals the new theme as a circle growing out of the toggle you pressed
// (View Transitions API). Browsers without it, or with reduced motion, switch instantly.

const current = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function paintLabels() {
  const label = current() === 'dark' ? 'Dark' : 'Light';
  $$('[data-theme-label]').forEach((el) => (el.textContent = label));
}

function setTheme(next) {
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
  paintLabels();
}

let switching = false;

function revealTheme(next, from) {
  const html = document.documentElement;
  if (!document.startViewTransition || reducedMotion()) { setTheme(next); return; }
  if (switching) return;
  switching = true;

  // Start from the knob (it's where the eye is), falling back to the button.
  const r = (from.querySelector('.theme-toggle__knob') || from).getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  html.classList.add('is-theme-switching');
  const vt = document.startViewTransition(() => setTheme(next));
  vt.ready.then(() => {
    html.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 620, easing: 'cubic-bezier(.65,0,.25,1)', pseudoElement: '::view-transition-new(root)' }
    );
  }).catch(() => {});
  vt.finished.finally(() => { html.classList.remove('is-theme-switching'); switching = false; });
}

function initTheme() {
  paintLabels();
  $$('[data-theme-toggle]').forEach((btn) =>
    btn.addEventListener('click', () => revealTheme(current() === 'dark' ? 'light' : 'dark', btn))
  );
}
