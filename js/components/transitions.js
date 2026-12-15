// Page transitions: a curtain slides up with the next page's name, then we navigate.
// Any internal link with data-transition="Label" uses it. Others navigate normally.

const KEY = 'curtain';
const COVER_MS = 700;

function readCurtainPayload() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    if (raw === '1') return { label: '', sub: 'Built by Utsav' };
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function writeCurtainPayload(label, sub) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ label, sub }));
  } catch (err) {}
}

function initTransitions() {
  const curtain = $('[data-curtain]');
  if (!curtain) return;
  const label = $('[data-curtain-label]');
  const sub = $('[data-curtain-sub]');

  // Arriving: page loaded under the curtain → restore the title, then slide it away.
  if (document.documentElement.classList.contains('is-arriving')) {
    const payload = readCurtainPayload();
    if (payload) {
      if (label) label.textContent = payload.label || '';
      if (sub) sub.textContent = payload.sub || 'Built by Utsav';
    }
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    requestAnimationFrame(() => {
      curtain.classList.add('is-out');
      curtain.addEventListener('animationend', () => {
        document.documentElement.classList.remove('is-arriving');
        curtain.classList.remove('is-out');
      }, { once: true });
    });
  }

  // Back/forward cache: make sure the curtain is not left covering the page.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) curtain.classList.remove('is-in', 'is-out');
  });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-transition]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;

    // Same page: just scroll to top.
    if (url.pathname === location.pathname && url.search === location.search) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (reducedMotion()) return;

    e.preventDefault();
    const nextLabel = a.dataset.transition;
    const nextSub = a.dataset.transitionSub || 'Built by Utsav';
    label.textContent = nextLabel;
    sub.textContent = nextSub;
    curtain.classList.remove('is-out');
    curtain.classList.add('is-in');
    writeCurtainPayload(nextLabel, nextSub);
    setTimeout(() => (location.href = url.href), COVER_MS);
  });
}
