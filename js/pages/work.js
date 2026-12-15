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
      <span class="project-row__year">${esc(p.year)} ↗</span>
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

// Floating preview image on the index (mouse users only)
if (finePointer()) {
  floatEl.innerHTML = join(numbered, (p) => {
    const thumb = thumbOf(p);
    const dims = thumb?.w && thumb?.h ? ` width="${thumb.w}" height="${thumb.h}"` : '';
    return `<img src="${thumb.src}" alt="" data-slug="${p.slug}"${dims} loading="lazy" decoding="async" draggable="false">`;
  });
  window.addEventListener('mousemove', (e) => {
    floatEl.style.transform = `translate(${e.clientX + 30}px, ${e.clientY - 120}px)`;
  });
  indexEl.addEventListener('mouseover', (e) => {
    const row = e.target.closest('.project-row');
    if (!row) return;
    floatEl.classList.add('is-on');
    $$('img', floatEl).forEach((img) => img.classList.toggle('is-active', img.dataset.slug === row.dataset.slug));
  });
  indexEl.addEventListener('mouseleave', () => floatEl.classList.remove('is-on'));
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
