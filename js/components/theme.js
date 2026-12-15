// Light / dark toggle. Saved in localStorage; applied before paint in head.html.

const current = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function paintLabels() {
  const label = current() === 'dark' ? 'Dark' : 'Light';
  $$('[data-theme-label]').forEach((el) => (el.textContent = label));
}

function initTheme() {
  paintLabels();
  $$('[data-theme-toggle]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
      paintLabels();
    })
  );
}
