// Page transitions — "Echo".
// Leaving: bracket pairs ripple out from the link you clicked until the last pair frames the
// screen, ink fills behind them, the curtain shows the next page's name, then we navigate.
// Arriving: the page loads under the curtain, then the brackets ripple back in and close on
// the active nav pill (or the page's headline), uncovering the page.
// Any internal link with data-transition="Label" uses it. Others navigate normally.

const KEY = 'curtain';
const FX = { m: 16, pad: 6, bw: 14 };
const IO = 'cubic-bezier(.76,0,.24,1)';
const OUT = 'cubic-bezier(.2,.7,.1,1)';

function readCurtainPayload() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    if (raw === '1') return { label: '' };
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function writeCurtainPayload(label) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ label }));
  } catch (err) {}
}

/* ---------- geometry helpers ---------- */
const vw = () => window.innerWidth;
const vh = () => window.innerHeight;
const screenRect = () => ({ left: FX.m + FX.pad, top: FX.m + FX.pad, right: vw() - FX.m - FX.pad, bottom: vh() - FX.m - FX.pad });
const insetOf = (r) => `inset(${r.top}px ${vw() - r.right}px ${vh() - r.bottom}px ${r.left}px)`;
const lerpRect = (a, b, t) => ({
  left: a.left + (b.left - a.left) * t,
  top: a.top + (b.top - a.top) * t,
  right: a.right + (b.right - a.right) * t,
  bottom: a.bottom + (b.bottom - a.bottom) * t,
});
const clampRect = (r) => ({
  left: Math.max(0, r.left), top: Math.max(0, r.top),
  right: Math.min(vw(), r.right), bottom: Math.min(vh(), r.bottom),
});
const bracketPos = (r) => {
  const v = { top: `${r.top - FX.pad}px`, height: `${r.bottom - r.top + FX.pad * 2}px` };
  return { L: { left: `${r.left - FX.pad}px`, ...v }, R: { left: `${r.right + FX.pad - FX.bw}px`, ...v } };
};

function fxLayer() {
  let f = $('[data-fx]');
  if (!f) {
    f = document.createElement('div');
    f.className = 'fx';
    f.setAttribute('data-fx', '');
    f.setAttribute('aria-hidden', 'true');
    document.body.appendChild(f);
  }
  return f;
}
function bracketPair(f) {
  const L = document.createElement('div');
  const R = document.createElement('div');
  L.className = 'fx-br fx-br--l';
  R.className = 'fx-br fx-br--r';
  f.append(L, R);
  return [L, R];
}
function inkLayer(f, clip) {
  const ink = document.createElement('div');
  ink.className = 'fx-ink';
  if (clip) ink.style.clipPath = clip;
  f.appendChild(ink);
  return ink;
}

/* ---------- leaving: ripple out from the link ---------- */
async function echoOut(from) {
  const f = fxLayer();
  f.innerHTML = '';
  f.classList.add('is-busy');
  const r = clampRect(from.getBoundingClientRect());
  const s = screenRect();
  const N = 5;
  const ink = inkLayer(f, insetOf(r));

  for (let k = 1; k <= N; k++) {
    const [L, R] = bracketPair(f);
    const a = bracketPos(r);
    const b = bracketPos(lerpRect(r, s, k / N));
    const last = k === N;
    const o = { duration: 520, delay: k * 60, easing: OUT, fill: 'both' };
    L.animate([{ ...a.L, opacity: 1 }, { ...b.L, opacity: last ? 1 : 0.9, offset: 0.7 }, { ...b.L, opacity: last ? 1 : 0 }], o);
    R.animate([{ ...a.R, opacity: 1 }, { ...b.R, opacity: last ? 1 : 0.9, offset: 0.7 }, { ...b.R, opacity: last ? 1 : 0 }], o);
    if (!last) setTimeout(() => { L.remove(); R.remove(); }, 600 + k * 60);
  }
  await ink.animate([{ clipPath: insetOf(r) }, { clipPath: 'inset(0px 0px 0px 0px)' }], { duration: 580, delay: 180, easing: IO, fill: 'forwards' }).finished;
}

/* ---------- arriving: ripple back in onto the page ---------- */
function arrivalTarget() {
  const pill = $('.site-nav .is-active');
  if (pill && pill.offsetWidth && pill.getBoundingClientRect().top < vh()) return pill;
  const h1 = $('main h1') || $('h1');
  return h1 || $('.site-header__logo');
}

async function echoIn(curtain) {
  const f = fxLayer();
  f.innerHTML = '';
  f.classList.add('is-busy');
  const s = screenRect();
  const ink = inkLayer(f);
  // Swap the curtain for our own ink layer (same colour, so it's seamless).
  document.documentElement.classList.remove('is-arriving');
  curtain.classList.remove('is-covered');

  const target = arrivalTarget();
  const t = clampRect(target ? target.getBoundingClientRect() : { left: vw() / 2 - 40, top: 30, right: vw() / 2 + 40, bottom: 50 });
  const N = 4;
  const done = [ink.animate([{ clipPath: 'inset(0px 0px 0px 0px)' }, { clipPath: insetOf(t) }], { duration: 640, easing: IO, fill: 'forwards' }).finished];
  for (let k = 0; k < N; k++) {
    const [L, R] = bracketPair(f);
    const a = bracketPos(lerpRect(s, t, k / N));
    const b = bracketPos(t);
    const lastOne = k === N - 1;
    const o = { duration: 580, delay: k * 70, easing: IO, fill: 'both' };
    done.push(L.animate([{ ...a.L, opacity: k ? 0 : 1 }, { ...a.L, opacity: 0.9, offset: 0.15 }, { ...b.L, opacity: lastOne ? 1 : 0 }], o).finished);
    done.push(R.animate([{ ...a.R, opacity: k ? 0 : 1 }, { ...a.R, opacity: 0.9, offset: 0.15 }, { ...b.R, opacity: lastOne ? 1 : 0 }], o).finished);
  }
  await Promise.all(done);
  await new Promise((r) => setTimeout(r, 140));
  await Promise.all([...f.children].map((e) => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished));
  f.innerHTML = '';
  f.classList.remove('is-busy');
}

function initTransitions() {
  const curtain = $('[data-curtain]');
  if (!curtain) return;
  const label = $('[data-curtain-label]');
  const html = document.documentElement;

  // Arriving: page loaded under the curtain → restore the title, then echo in.
  if (html.classList.contains('is-arriving')) {
    const payload = readCurtainPayload();
    if (payload && label) label.textContent = payload.label || '';
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    curtain.classList.add('is-covered');
    // Wait one frame so page scripts have rendered (case-study headline etc.).
    requestAnimationFrame(() => requestAnimationFrame(async () => {
      if (reducedMotion()) { html.classList.remove('is-arriving'); curtain.classList.remove('is-covered'); return; }
      const inner = [...curtain.children];
      await Promise.all(inner.map((c) => c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }).finished));
      await echoIn(curtain);
      inner.forEach((c) => c.getAnimations().forEach((a) => a.cancel()));
    }));
    // Failsafe: never leave the page covered.
    setTimeout(() => {
      html.classList.remove('is-arriving');
      curtain.classList.remove('is-covered');
      const f = $('[data-fx]');
      if (f && !f.getAnimations({ subtree: true }).some((a) => a.playState === 'running')) { f.innerHTML = ''; f.classList.remove('is-busy'); }
    }, 4000);
  }

  // Back/forward cache: make sure nothing is left covering the page.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    curtain.classList.remove('is-in', 'is-out', 'is-covered');
    const f = $('[data-fx]');
    if (f) { f.innerHTML = ''; f.classList.remove('is-busy'); }
  });

  let leaving = false;
  document.addEventListener('click', async (e) => {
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
    if (leaving) return;
    leaving = true;
    const nextLabel = a.dataset.transition;
    writeCurtainPayload(nextLabel);
    await echoOut(a);
    // Hand over to the curtain (same ink) with the page name, then go.
    label.textContent = nextLabel;
    curtain.classList.add('is-covered');
    [...curtain.children].forEach((c) => c.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: OUT, fill: 'both' }));
    setTimeout(() => {
      location.href = url.href;
      setTimeout(() => { leaving = false; }, 1500);
    }, 260);
  });
}
