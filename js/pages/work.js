// Work (home) page: project list with filters, index/gallery views, hover preview.

initApp();

const state = { filter: 'All', view: 'index' };
const indexEl = $('[data-project-index]');
const galleryEl = $('[data-project-gallery]');
const floatEl = $('[data-float]');

const numbered = projects.map((p, i) => ({ ...p, n: pad2(i + 1) }));
const visible = () => numbered.filter((p) => state.filter === 'All' || p.category === state.filter);

/** Resolve thumb / cover whether stored as a string path or an image object. */
const asImage = (value, fallback) => {
  if (value && typeof value === 'object' && value.src) return value;
  if (typeof value === 'string' && value) return { src: value, alt: fallback?.alt || '' };
  if (fallback && typeof fallback === 'object') return fallback;
  if (typeof fallback === 'string') return { src: fallback, alt: '' };
  return null;
};

const thumbOf = (p) => asImage(p.thumb, p.cover);
const thumbHoverOf = (p) => asImage(p.thumbHover, null);
const coverOf = (p) => asImage(p.cover, null);

const imgTag = (img, className = '') => {
  if (!img?.src) return '';
  const cls = className ? ` class="${className}"` : '';
  const dims = img.w && img.h ? ` width="${img.w}" height="${img.h}"` : '';
  return `<img${cls} src="${img.src}" alt="${esc(img.alt || '')}"${dims} loading="lazy" decoding="async" draggable="false">`;
};

$('[data-project-count]').textContent = `${pad2(projects.length)}+`; // more shipped than shown here

function renderFilters() {
  const counts = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length);
  $('[data-filters]').innerHTML = join(
    categories.filter((c) => counts(c) > 0),
    (c) => `<button type="button" class="pill${c === state.filter ? ' is-active' : ''}" data-filter="${esc(c)}" aria-pressed="${c === state.filter}">${esc(c)} <sup>${counts(c)}</sup></button>`
  );
}

function renderIndex() {
  indexEl.innerHTML = join(
    visible(),
    (p) => {
      const cover = coverOf(p);
      return `
    <a class="project-row" href="${caseUrl(p.slug)}" data-slug="${p.slug}" data-cursor="View case" data-transition="${esc(p.title)}" data-transition-sub="Case study ${p.n} / ${pad2(projects.length)}">
      <span class="project-row__n">${p.n}</span>
      ${imgTag(cover, 'project-row__cover')}
      <span class="project-row__title">${esc(p.title)}</span>
      <span class="project-row__kind">${esc(p.kind)}<br><span class="mute">${esc(p.role)}</span></span>
      <span class="project-row__year">${esc(p.year)} <span class="project-row__arrow">↗</span></span>
    </a>`;
    }
  );
}

function renderGallery() {
  galleryEl.innerHTML = join(
    visible(),
    (p) => {
      const thumb = thumbOf(p);
      const hover = thumbHoverOf(p);
      return `
    <a class="project-card" href="${caseUrl(p.slug)}" data-cursor="View case" data-transition="${esc(p.title)}" data-transition-sub="Case study ${p.n} / ${pad2(projects.length)}" data-reveal>
      <div class="project-card__media${hover ? ' project-card__media--hover' : ''}">
        ${imgTag(thumb, 'project-card__img')}
        ${hover ? imgTag(hover, 'project-card__img project-card__img--hover') : ''}
      </div>
      <div class="project-card__head">
        <span class="project-card__title">${esc(p.title)} <span class="mute">- ${esc(p.sub)}</span></span>
        <span class="eyebrow">${p.n}</span>
      </div>
      <div class="tags">${join(p.tags, (t) => `<span class="tag">${esc(t)}</span>`)}</div>
    </a>`;
    }
  );
}

function render() {
  renderFilters();
  renderIndex();
  renderGallery();
  indexEl.hidden = state.view !== 'index';
  galleryEl.hidden = state.view !== 'gallery';
  $$('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
  scanReveal();
}

// Filters + view toggle
$('[data-filters]').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-filter]');
  if (!btn) return;
  state.filter = btn.dataset.filter;
  render();
});
$$('[data-view]').forEach((b) =>
  b.addEventListener('click', () => { state.view = b.dataset.view; render(); })
);

// Floating preview on the index (mouse users only).
// One card chases the cursor with a lag, leans and skews into its speed,
// and slides vertically between project images instead of swapping them.
if (finePointer()) {
  const calm = reducedMotion();
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const ease = calm ? 0.35 : 0.1;
  let built = false, active = false, running = false, shownSlug = '';
  let mx = 0, my = 0, x = 0, y = 0, rot = 0, skew = 0, hiddenSince = 0;
  let strip = null;

  // Build the image strip on first hover so the page load stays light.
  const build = () => {
    if (built) return;
    built = true;
    floatEl.innerHTML = `<div class="float-preview__strip">${join(numbered, (p) => {
      const t = thumbOf(p);
      if (!t?.src) return '<div class="float-preview__slide"></div>';
      const dims = t.w && t.h ? ` width="${t.w}" height="${t.h}"` : '';
      return `<div class="float-preview__slide"><img src="${t.src}" alt=""${dims} decoding="async" draggable="false"></div>`;
    })}</div>`;
    strip = $('.float-preview__strip', floatEl);
  };

  const tick = () => {
    const nx = x + (mx - x) * ease;
    const ny = y + (my - y) * ease;
    const vx = nx - x;
    x = nx;
    y = ny;
    if (!calm) {
      rot += (clamp(vx * 0.6, -14, 14) - rot) * 0.15;
      skew += (clamp(vx * 0.4, -10, 10) - skew) * 0.15;
    }
    floatEl.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${rot}deg) skewX(${-skew}deg)`;
    const settled = Math.abs(mx - x) < 0.1 && Math.abs(my - y) < 0.1 && Math.abs(rot) < 0.05 && Math.abs(skew) < 0.05;
    if (active || !settled) requestAnimationFrame(tick);
    else running = false;
  };
  const run = () => { if (!running) { running = true; requestAnimationFrame(tick); } };

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (active) run();
  }, { passive: true });

  indexEl.addEventListener('mouseover', (e) => {
    const row = e.target.closest('.project-row');
    if (!row) return;
    build();
    if (!active) {
      // Card was fully hidden: start it under the cursor instead of flying in from its old spot.
      if (performance.now() - hiddenSince > 550) { x = mx; y = my; rot = 0; skew = 0; }
      active = true;
      floatEl.classList.add('is-on');
      run();
    }
    if (row.dataset.slug === shownSlug) return;
    shownSlug = row.dataset.slug;
    const i = Math.max(0, numbered.findIndex((p) => p.slug === shownSlug));
    strip.style.transform = `translateY(${-i * 100}%)`;
  });

  indexEl.addEventListener('mouseleave', () => {
    active = false;
    shownSlug = '';
    hiddenSince = performance.now();
    floatEl.classList.remove('is-on');
    run();
  });
}

// "Same method" teaser
$('[data-method-teaser]').innerHTML = join(
  method,
  (m, i) => `
  <div class="method-step" data-reveal>
    <span class="method-step__n">${pad2(i + 1)}</span>
    <span class="method-step__name">${esc(m.name)}</span>
    <span class="method-step__text">${esc(m.short)}</span>
  </div>`
);

render();
