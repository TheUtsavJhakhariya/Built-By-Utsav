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

// X-ray lens on the hero (desktop with a mouse, 1024px+ only).
// A copy of the hero rendered as a blueprint sits on top, clipped to a circle that follows the cursor
// on a spring. Inside the lens you see the build: outlines, element names and real measured sizes.
// Click the hero to switch between a small and a large lens. Tablets and phones never get it.
(function initHeroXray() {
  const hero = $('.work-hero');
  if (!hero) return;
  const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
  const calm = reducedMotion();
  let layer = null, sheet = null, notes = null, ring = null, readout = null;
  let tx = 0, ty = 0, x = 0, y = 0, vx = 0, vy = 0, r = 0, tr = 0, big = false, raf = 0, inside = false;

  const NOTES = [
    ['.me-chip', () => 'a.me-chip'],
    ['[data-role-line]', () => 'span.role-line'],
    ['.work-hero .display', (el) => {
      const cs = getComputedStyle(el);
      return `h1.display · Bricolage ${cs.fontWeight} · ${Math.round(parseFloat(cs.fontSize))}px · ${(parseFloat(cs.letterSpacing) / parseFloat(cs.fontSize)).toFixed(2)}em`;
    }],
    ['.work-hero__stats .stat:first-child', () => 'div.stat'],
    ['.work-hero__intro', (el) => `p.intro · ${Math.round(parseFloat(getComputedStyle(el).fontSize))}px`],
  ];

  function build() {
    layer = document.createElement('div');
    layer.className = 'xray';
    layer.setAttribute('aria-hidden', 'true');
    layer.inert = true;

    sheet = hero.cloneNode(true);
    sheet.classList.remove('has-xray');
    sheet.classList.add('xray__sheet');
    sheet.removeAttribute('id');
    $$('[data-reveal]', sheet).concat([sheet]).forEach((el) => {
      el.removeAttribute('data-reveal');
      el.removeAttribute('data-reveal-done');
      el.classList.remove('is-reveal-pending', 'is-reveal-ready');
    });
    $$('[id], [data-cursor], [data-transition], [href]', sheet).forEach((el) => {
      el.removeAttribute('id');
      el.removeAttribute('data-cursor');
      el.removeAttribute('data-transition');
      el.removeAttribute('href');
    });

    notes = document.createElement('div');
    notes.className = 'xray__notes';
    sheet.appendChild(notes);

    ring = document.createElement('div');
    ring.className = 'xray__ring';
    ring.innerHTML = '<span class="xray__cross xray__cross--v"></span><span class="xray__cross xray__cross--h"></span><span class="xray__readout"></span>';
    readout = $('.xray__readout', ring);

    layer.append(sheet, ring);
    hero.appendChild(layer);
  }

  // Measure the real hero each time the lens opens, so labels match the current layout.
  function measure() {
    const h = hero.getBoundingClientRect();
    let html = '';
    NOTES.forEach(([sel, label]) => {
      const el = $(sel, hero);
      if (!el) return;
      const b = el.getBoundingClientRect();
      if (!b.width) return;
      html += `<div class="xray__box" style="left:${b.left - h.left - 6}px;top:${b.top - h.top - 6}px;width:${b.width + 12}px;height:${b.height + 12}px"><i>${esc(label(el))} · ${Math.round(b.width)}×${Math.round(b.height)}</i></div>`;
    });
    const d = $('.display', hero)?.getBoundingClientRect();
    if (d) {
      html += `<div class="xray__dim" style="left:${d.left - h.left}px;top:${d.bottom - h.top + 10}px;width:${d.width}px"><span>${Math.round(d.width)}px</span></div>`;
    }
    notes.innerHTML = html;
  }

  const tick = () => {
    if (calm) { x = tx; y = ty; } else {
      vx = (vx + (tx - x) * 0.12) * 0.72;
      vy = (vy + (ty - y) * 0.12) * 0.72;
      x += vx;
      y += vy;
    }
    r += (tr - r) * (calm ? 1 : 0.14);
    sheet.style.clipPath = `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
    ring.style.width = ring.style.height = `${r * 2}px`;
    ring.style.transform = `translate(${x - r}px, ${y - r}px)`;
    ring.style.opacity = r > 4 ? 1 : 0;
    readout.textContent = `x ${Math.round(x)}  y ${Math.round(y)}  r ${Math.round(r)}`;
    const still = Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1 && Math.abs(tr - r) < 0.1;
    if (inside || !still) raf = requestAnimationFrame(tick);
    else raf = 0;
  };
  const run = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const size = () => (big ? 170 : 100);

  const onMove = (e) => {
    const h = hero.getBoundingClientRect();
    tx = e.clientX - h.left;
    ty = e.clientY - h.top;
    if (!inside) {
      inside = true;
      if (!layer) build();
      measure();
      if (r < 1) { x = tx; y = ty; }
    }
    tr = size();
    run();
  };
  const onLeave = () => { inside = false; tr = 0; run(); };
  const onClick = (e) => {
    if (e.target.closest('a, button')) return;
    big = !big;
    tr = size();
    run();
  };

  const enable = () => {
    hero.classList.add('has-xray');
    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', onLeave);
    hero.addEventListener('click', onClick);
  };
  const disable = () => {
    hero.classList.remove('has-xray');
    hero.removeEventListener('mousemove', onMove);
    hero.removeEventListener('mouseleave', onLeave);
    hero.removeEventListener('click', onClick);
    cancelAnimationFrame(raf);
    raf = 0; r = tr = 0; inside = false;
    layer?.remove();
    layer = null;
  };

  if (mq.matches) enable();
  mq.addEventListener('change', () => (mq.matches ? enable() : disable()));
  window.addEventListener('resize', () => { if (inside && notes) measure(); });
})();
