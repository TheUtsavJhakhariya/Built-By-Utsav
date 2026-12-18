// Case study page. Reads ?p=<slug>, finds the project in js/data/projects.js
// and renders only the sections that project has. Numbering and the contents
// list adjust automatically.

initApp();

const root = $('[data-case-root]');
const slug = slugFromUrl();
const project = getProject(slug);

/* ── Image helpers ── */

const dimAttrs = (img) => (img?.w && img?.h ? ` width="${img.w}" height="${img.h}"` : '');

const captionOf = (f) => (f?.caption ? f.caption : '');

const layoutOf = (f) => f.layout || (f.span === 'full' ? 'full' : 'half');

/** Build an <img> (and optional <picture>) for a data image object. */
const mediaHtml = (img, { priority = false, className = '' } = {}) => {
  if (!img?.src) return '';
  const cls = className ? ` class="${className}"` : '';
  const load = priority
    ? ' fetchpriority="high" decoding="async"'
    : ' loading="lazy" decoding="async"';
  const imgTag = `<img${cls} src="${img.src}" alt="${esc(img.alt || '')}"${dimAttrs(img)}${load} draggable="false">`;
  if (!img.mobile?.src) return imgTag;
  return `<picture>
      <source media="(max-width: 759px)" srcset="${img.mobile.src}">
      ${imgTag}
    </picture>`;
};

/** Mobile-only stack: several phone-sized images shown instead of one wide image. */
const mobileStackHtml = (f) =>
  Array.isArray(f.mobile) && f.mobile.length
    ? `<div class="figure__mstack">${f.mobile
        .map((m) => `<img src="${m.src}" alt="${esc(f.alt || '')}"${dimAttrs(m)} loading="lazy" decoding="async" draggable="false">`)
        .join('')}</div>`
    : '';

const figure = (f) => {
  if (!f?.src) return '';
  const stack = mobileStackHtml(f);
  // With a mobile stack, the wide image only shows on desktop, so no sideways scroll is needed
  const layout = stack && layoutOf(f) === 'scroll' ? 'full' : layoutOf(f);
  if (layout === 'carousel') return '';
  const caption = captionOf(f);
  const media = mediaHtml(stack ? { ...f, mobile: undefined } : f);
  const body = stack
    ? `<div class="figure__media figure__media--desk">${media}</div>${stack}`
    : layout === 'scroll'
      ? `<div class="figure__scroll">
          <span class="figure__swipe" aria-hidden="true">Swipe →</span>
          <div class="figure__scroll-track">${media}</div>
        </div>`
      : `<div class="figure__media">${media}</div>`;

  return `
    <figure class="figure figure--${layout}${stack ? ' figure--mstack' : ''}" data-reveal>
      ${body}
      ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}
    </figure>`;
};

/** Horizontal phone-screen carousel for consecutive layout:'carousel' figures. */
const carouselHtml = (slides, { ariaLabel = 'Key screens', slideHeight } = {}) => {
  const items = (slides || []).filter((s) => s?.src);
  if (!items.length) return '';
  const total = items.length;
  const h = slideHeight;
  const desktop = h == null ? '' : typeof h === 'object' ? h.desktop : h;
  const mobile = h && typeof h === 'object' ? h.mobile : '';
  const styleParts = [];
  if (desktop != null && desktop !== '') styleParts.push(`--carousel-h:${String(desktop).match(/[a-z%]/i) ? desktop : `${desktop}px`}`);
  if (mobile) styleParts.push(`--carousel-h-mobile:${mobile}`);
  const style = styleParts.length ? ` style="${styleParts.join(';')}"` : '';
  return `
    <div class="figure-carousel" data-carousel data-reveal role="region" aria-roledescription="carousel" aria-label="${esc(ariaLabel)}"${style}>
      <div class="figure-carousel__controls">
        <button type="button" class="figure-carousel__btn" data-carousel-prev aria-label="Previous screen" disabled>[ ← ]</button>
        <button type="button" class="figure-carousel__btn" data-carousel-next aria-label="Next screen">[ → ]</button>
      </div>
      <div class="figure-carousel__track" data-carousel-track>
        ${join(items, (s, i) => {
          const name = s.label || s.caption || '';
          const label = captionOf({ ...s, caption: name }) || name;
          return `
          <div class="figure-carousel__slide" role="group" aria-roledescription="slide" aria-label="${esc(`Screen ${i + 1} of ${total}: ${name}`)}">
            <div class="figure-carousel__media">${mediaHtml(s)}</div>
            <p class="figure-carousel__label"><span class="figure-carousel__n">${pad2(i + 1)}</span> ${esc(label)}</p>
          </div>`;
        })}
      </div>
    </div>`;
};

/** Render figures, grouping consecutive carousel slides into one component. */
const figuresBlock = (list, { carouselLabel = 'Key screens', slideHeight } = {}) => {
  const items = (list || []).filter((f) => f?.src && layoutOf(f) !== 'side');
  if (!items.length) return '';
  const parts = [];
  let carousel = [];
  const flushCarousel = () => {
    if (!carousel.length) return;
    parts.push(carouselHtml(carousel, { ariaLabel: carouselLabel, slideHeight }));
    carousel = [];
  };
  items.forEach((f) => {
    if (layoutOf(f) === 'carousel') carousel.push(f);
    else {
      flushCarousel();
      parts.push(figure(f));
    }
  });
  flushCarousel();
  return `<div class="figures">${parts.join('')}</div>`;
};

const sideFigure = (list) => (list || []).find((f) => f?.src && layoutOf(f) === 'side');

const decisionItems = (p) => {
  if (!p.decisions) return [];
  return Array.isArray(p.decisions) ? p.decisions : p.decisions.items || [];
};

const decisionFigures = (p) => {
  if (!p.decisions || Array.isArray(p.decisions)) return [];
  return p.decisions.figures || [];
};

const sectionFigures = (block) => {
  const list = (block?.figures || []).filter((f) => f?.src);
  if (!list.length) return { side: null, rest: '' };
  const side = sideFigure(list);
  const rest = figuresBlock(list);
  return { side, rest };
};

/* ── Section builders: each returns '' when the project has no data for it ── */

const sections = {
  overview: (p) => {
    if (!p.overview) return null;
    const overviewText = typeof p.overview === 'string' ? p.overview : p.overview.text || p.overview.body || '';
    const figs = sectionFigures(typeof p.overview === 'object' ? p.overview : null);
    /* [[phrase]] in project data becomes an orange accent span after escaping. */
    const withAccent = esc(overviewText).replace(/\[\[(.+?)\]\]/g, '<span class="accent">$1</span>');
    const text = `
      <p class="case-overview__text" data-reveal>${withAccent}</p>
      ${p.glance?.length ? `<div class="glance">${join(p.glance, (g) => `
        <div class="glance__item" data-reveal><span class="glance__label">${esc(g.label)}</span><span class="glance__value">${esc(g.value)}</span></div>`)}</div>` : ''}`;
    return {
      label: 'Overview',
      html: figs.side
        ? `<div class="case-side"><div class="case-side__text">${text}</div>${figure(figs.side)}</div>${figs.rest}`
        : `${text}${figs.rest}`,
    };
  },

  challenge: (p) => {
    if (!p.challenge) return null;
    const figs = sectionFigures(p.challenge);
    const text = `
      <div class="case-challenge__text">
        <h2 class="h2">${esc(p.challenge.title)}</h2>
        <p class="body">${esc(p.challenge.body)}</p>
      </div>
      ${p.quote ? `
      <blockquote class="case-quote" data-reveal="blur">
        <span class="case-quote__text">“${esc(p.quote.text)}”</span>
        <span class="case-quote__by">- ${esc(p.quote.by)}</span>
      </blockquote>` : ''}`;
    const inner = figs.side
      ? `<div class="case-side"><div class="case-side__text"><div class="case-challenge">${text}</div></div>${figure(figs.side)}</div>`
      : `<div class="case-challenge">${text}</div>`;
    return {
      label: 'Challenge',
      eyebrow: 'The challenge',
      html: `${inner}${figs.rest}`,
    };
  },

  approach: (p) => {
    if (!p.approach?.phases?.length) return null;
    const figs = sectionFigures(p.approach);
    const text = `
      <h2 class="h2">${esc(p.approach.title || 'How it came together.')}</h2>
      <div class="phases">${join(p.approach.phases, (ph, i) => `
        <div class="phase${i === 0 ? ' is-open' : ''}">
          <button type="button" class="phase__head" aria-expanded="${i === 0}" aria-controls="phase-${i}">
            <span class="phase__n">${pad2(i + 1)}</span>
            <span class="phase__name">${esc(ph.name)}</span>
            <span class="phase__when">${esc(ph.when || '')}</span>
            <span class="phase__icon" aria-hidden="true">+</span>
          </button>
          <div class="phase__body" id="phase-${i}"${i === 0 ? '' : ' hidden'}>
            <p>${esc(ph.did)}</p>
            ${ph.artifacts ? `<div class="glance__label">Artifacts<br><span class="mute">${esc(ph.artifacts)}</span></div>` : ''}
          </div>
        </div>`)}
      </div>`;
    const inner = figs.side
      ? `<div class="case-side"><div class="case-side__text">${text}</div>${figure(figs.side)}</div>`
      : text;
    return {
      label: 'Approach',
      html: `${inner}${figs.rest}`,
    };
  },

  flavours: (p) => {
    if (!p.flavours?.items?.length) return null;
    const items = p.flavours.items;
    const first = items[0];
    const firstAlt = first.alt || `${first.name} protein bar wrapper`;
    const tagline = p.line || 'Protein that bites back.';
    return {
      label: 'Flavours',
      html: `
        <div class="flavours-block">
          <h2 class="h2">${esc(p.flavours.title || 'The flavours.')}</h2>
          ${p.flavours.intro ? `<p class="flavours__intro">${esc(p.flavours.intro)}</p>` : ''}
          <div
            class="flavour-stage"
            data-flavour-stage
            tabindex="0"
            role="region"
            aria-roledescription="carousel"
            aria-label="KRONCH flavours"
            style="--flavour-main:${esc(first.main)};--flavour-ink:${esc(first.ink)}"
          >
            <div class="flavour-stage__media">
              <img
                class="flavour-stage__img"
                data-flavour-img
                data-lightbox-set="flavours"
                data-lightbox-open="0"
                src="${first.src}"
                alt="${esc(firstAlt)}"
                ${dimAttrs(first)}
                decoding="async"
                draggable="false"
              >
            </div>
            <div class="flavour-stage__chrome">
              <div class="flavour-stage__top">
                <span class="flavour-stage__count" data-flavour-count>${pad2(1)} / ${pad2(items.length)}</span>
                <span class="flavour-stage__tag">${esc(tagline)}</span>
              </div>
              <div aria-hidden="true"></div>
              <div class="flavour-stage__bottom">
                <p class="flavour-stage__name" data-flavour-name>${esc(first.name)}</p>
                <div class="flavour-stage__nav">
                  <button type="button" class="flavour-stage__btn" data-flavour-prev aria-label="Previous flavour">[ ← ]</button>
                  <button type="button" class="flavour-stage__btn" data-flavour-next aria-label="Next flavour">[ → ]</button>
                </div>
              </div>
            </div>
            <div class="sr-only" data-flavour-live aria-live="polite">${esc(first.name)}, 1 of ${items.length}</div>
          </div>
          <div class="flavour-pills" data-flavour-pills aria-label="Flavour list">
            ${join(items, (item, i) => `
              <button
                type="button"
                class="flavour-pill"
                data-flavour-pill="${i}"
                aria-pressed="${i === 0 ? 'true' : 'false'}"
                style="--flavour-main:${esc(item.main)};--flavour-ink:${esc(item.ink)}"
              ><span class="flavour-pill__dot" aria-hidden="true"></span>${esc(item.name)}</button>`)}
          </div>
        </div>`,
    };
  },

  features: (p) => {
    if (!p.features?.groups?.length) return null;
    return {
      label: 'Features',
      html: `
        <h2 class="h2">${esc(p.features.title || 'What it can do.')}</h2>
        ${p.features.intro ? `<p class="features__intro">${esc(p.features.intro)}</p>` : ''}
        <div class="features-grid">
          ${join(p.features.groups, (g) => `
          <div class="feature-group" data-reveal>
            <h3 class="feature-group__name">${esc(g.name)}</h3>
            <ul class="feature-group__list">
              ${join(g.items || [], (item) => `<li>${esc(item)}</li>`)}
            </ul>
          </div>`)}
        </div>`,
    };
  },

  process: (p) =>
    p.process?.length && {
      label: p.processLabel || 'The work',
      html: figuresBlock(p.process, {
        carouselLabel: p.processLabel || 'Key screens',
        slideHeight: p.processSlideHeight,
      }),
    },

  decisions: (p) => {
    const items = decisionItems(p);
    if (!items.length) return null;
    const figs = decisionFigures(p);
    return {
      label: 'Decisions',
      eyebrow: 'Key decisions',
      html: `
        ${join(items, (d) => `
        <div class="decision" data-reveal>
          <h3 class="h3">${esc(d.title)}</h3>
          <div class="decision__copy">
            <p>${esc(d.why)}</p>
            ${d.tradeoff && String(d.tradeoff).trim() ? `<p class="decision__trade">Trade-off - ${esc(d.tradeoff)}</p>` : ''}
          </div>
        </div>`)}
        ${figuresBlock(figs)}`,
    };
  },

  outcome: (p) => {
    if (!p.outcome) return null;
    const figs = sectionFigures(p.outcome);
    const text = `
      ${p.outcome.results?.length ? `<div class="results">${join(p.outcome.results, (r) => `
        <div class="result" data-reveal><span class="result__value">${esc(r.value)}</span><span class="result__label">${esc(r.label)}</span></div>`)}</div>` : ''}
      ${p.outcome.source ? `<p class="case-source">Source: ${esc(p.outcome.source)}</p>` : ''}
      ${p.outcome.body ? `<p class="body">${esc(p.outcome.body)}</p>` : ''}
      ${p.outcome.note ? `<p class="case-note">${esc(p.outcome.note)}</p>` : ''}`;
    const inner = figs.side
      ? `<div class="case-side"><div class="case-side__text">${text}</div>${figure(figs.side)}</div>`
      : text;
    return {
      label: 'Outcome',
      html: `${inner}${figs.rest}`,
    };
  },

  reflection: (p) =>
    p.reflection && {
      label: 'Reflection',
      html: `
        ${p.reflection.line ? `<p class="reflection-line" data-reveal="blur">${esc(p.reflection.line)}</p>` : ''}
        ${p.reflection.better ? `<div class="soft-box"><span class="glance__label">What I'd do differently</span><span>${esc(p.reflection.better)}</span></div>` : ''}`,
    },

  gallery: (p) => {
    const items = (p.gallery || []).filter((g) => g?.src);
    if (!items.length) return null;
    return {
      label: 'Gallery',
      html: `
        <div class="case-gallery" data-gallery>
          ${join(items, (g, i) => {
            const cap = captionOf({ ...g, caption: g.caption || g.alt });
            const icon = layoutOf(g) === 'icon' || g.size === 'icon';
            return `
            <figure class="case-gallery__item${icon ? ' case-gallery__item--icon' : ''}" data-reveal>
              <button type="button" class="case-gallery__btn" data-lightbox-set="gallery" data-lightbox-open="${i}" aria-label="${esc(`Open: ${g.alt || 'image'}`)}">
                ${mediaHtml(g)}
              </button>
              ${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}
            </figure>`;
          })}
        </div>`,
    };
  },
};

/* ── Page ── */

function renderCase(p) {
  const index = projects.indexOf(p);
  const next = projects[(index + 1) % projects.length];
  const total = pad2(projects.length);

  document.title = `${p.title} - Built by Utsav`;
  const canonical = `https://builtbyutsav.com/${encodeURIComponent(p.slug)}`;
  const coverAbs = p.cover?.src
    ? (p.cover.src.startsWith('http') ? p.cover.src : `https://builtbyutsav.com/${p.cover.src.replace(/^\.\//, '')}`)
    : 'https://builtbyutsav.com/images/brand/og-share-2.jpg';
  $('meta[name="description"]')?.setAttribute('content', p.line);
  $('link[rel="canonical"]')?.setAttribute('href', canonical);
  $('meta[property="og:title"]')?.setAttribute('content', `${p.title} - Built by Utsav`);
  $('meta[property="og:description"]')?.setAttribute('content', p.line);
  $('meta[property="og:url"]')?.setAttribute('content', canonical);
  $('meta[property="og:image"]')?.setAttribute('content', coverAbs);
  $('meta[name="twitter:title"]')?.setAttribute('content', `${p.title} - Built by Utsav`);
  $('meta[name="twitter:description"]')?.setAttribute('content', p.line);
  $('meta[name="twitter:image"]')?.setAttribute('content', coverAbs);

  const built = Object.entries(sections)
    .map(([id, build]) => ({ id: `s-${id}`, ...(build(p) || {}) }))
    .filter((s) => s.html);

  const draft = isLocalPreview() && p.status === 'draft' ? ' <span class="dev-badge">Draft copy</span>' : '';
  const noteText = typeof p.aiNote === 'string' ? p.aiNote : '';
  const note = noteText ? `<p class="case-note">${esc(noteText)}</p>` : '';

  root.innerHTML = `
    <section class="case-hero pad-x">
      <div class="label-row">
        <a class="case-hero__back" href="./" data-transition="Selected work">[ All work ]</a>
        <span>Case study ${pad2(index + 1)} / ${total}${draft}</span>
      </div>
      <div class="case-hero__titles">
        <h1 class="case-hero__title" data-reveal="blur">${esc(p.title)}</h1>
        <p class="case-hero__line">${esc(p.line)}</p>
      </div>
      <dl class="case-meta">${join(p.meta, (m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`)}</dl>
    </section>

    <div class="case-cover" data-parallax>
      ${mediaHtml(p.cover, { priority: true })}
    </div>

    <div class="case-body pad-x">
      <aside class="case-toc" aria-label="Contents">
        <span class="case-toc__title">Contents</span>
        ${join(built, (s) => `<a href="#${s.id}" data-toc="${s.id}">${esc(s.label)}</a>`)}
      </aside>
      <article class="case-article">
        ${join(built, (s, i) => `
          <section class="case-section" id="${s.id}">
            <span class="eyebrow">${pad2(i + 1)} - ${esc(s.eyebrow || s.label)}</span>
            ${s.html}
          </section>`)}
        ${note}
      </article>
    </div>

    <a class="case-next" href="${caseUrl(next.slug)}" data-cursor="Next case" data-transition="${esc(next.title)}" data-transition-sub="Case study ${pad2(projects.indexOf(next) + 1)} / ${total}">
      ${mediaHtml(next.cover)}
      <div class="case-next__inner">
        <span class="case-next__label">[ Next case study ]</span>
        <span class="case-next__title">${esc(next.title)} →</span>
      </div>
    </a>`;

  initPhases();
  initToc(built.map((s) => s.id));
  initScrollEffects();
  initCarousels();
  initFlavourStage(p.flavours?.items || []);
  initOdometers();
  initLightbox({
    gallery: (p.gallery || []).filter((g) => g?.src),
    flavours: (p.flavours?.items || []).map((item) => ({
      src: item.src,
      w: item.w,
      h: item.h,
      alt: item.alt || `${item.name} protein bar wrapper`,
      caption: item.alt || `${item.name} protein bar wrapper`,
      main: item.main,
      ink: item.ink,
    })),
  });
  scanReveal();
}

function renderMissing() {
  root.innerHTML = `
    <section class="case-missing pad-x">
      <span class="label">[ 404 ]</span>
      <h1 class="display">That case study isn't here.</h1>
      <a class="link-underline" href="./" data-transition="Selected work">[ All work ]</a>
    </section>`;
}

/* ── Behaviour ── */

function initPhases() {
  $$('.phase').forEach((phase) => {
    const head = $('.phase__head', phase);
    const body = $('.phase__body', phase);
    head.addEventListener('click', () => {
      const open = !phase.classList.contains('is-open');
      $$('.phase.is-open').forEach((other) => {
        if (other === phase) return;
        other.classList.remove('is-open');
        $('.phase__head', other).setAttribute('aria-expanded', 'false');
        $('.phase__body', other).hidden = true;
      });
      phase.classList.toggle('is-open', open);
      head.setAttribute('aria-expanded', String(open));
      body.hidden = !open;
    });
  });
}

function initToc(ids) {
  $$('[data-toc]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const el = document.getElementById(a.dataset.toc);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: reducedMotion() ? 'auto' : 'smooth' });
    })
  );
  const setActive = () => {
    let current = ids[0];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
    });
    $$('[data-toc]').forEach((a) => a.classList.toggle('is-active', a.dataset.toc === current));
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
}

function initScrollEffects() {
  const bar = $('[data-progress]');
  const cover = $('[data-parallax]');
  const still = reducedMotion();
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    if (cover && !still) {
      const r = cover.getBoundingClientRect();
      const mid = window.innerHeight / 2;
      const delta = (mid - (r.top + r.height / 2)) / window.innerHeight;
      const offset = Math.max(-14, Math.min(14, delta * 18));
      cover.style.transform = `translateY(${offset}px)`;
    }
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ── Screen carousel ── */

function initCarousels() {
  $$('[data-carousel]').forEach((rootEl) => {
    const track = $('[data-carousel-track]', rootEl);
    const prev = $('[data-carousel-prev]', rootEl);
    const next = $('[data-carousel-next]', rootEl);
    const slides = $$('.figure-carousel__slide', rootEl);
    if (!track || !prev || !next || !slides.length) return;

    const step = () => {
      const slide = slides[0];
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 20;
      return slide.getBoundingClientRect().width + gap;
    };

    const update = () => {
      const max = Math.max(0, track.scrollWidth - track.clientWidth);
      const x = track.scrollLeft;
      prev.disabled = x <= 2;
      next.disabled = x >= max - 2;
    };

    const go = (dir) => {
      track.scrollBy({
        left: dir * step(),
        behavior: reducedMotion() ? 'auto' : 'smooth',
      });
    };

    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
}

/* ── Flavour stage ── */

function initFlavourStage(items) {
  const list = (items || []).filter((item) => item?.src);
  const stage = $('[data-flavour-stage]');
  if (!stage || !list.length) return;

  const imgEl = $('[data-flavour-img]', stage);
  const nameEl = $('[data-flavour-name]', stage);
  const countEl = $('[data-flavour-count]', stage);
  const liveEl = $('[data-flavour-live]', stage);
  const pillsRoot = $('[data-flavour-pills]');
  const pills = pillsRoot ? $$('[data-flavour-pill]', pillsRoot) : [];
  const still = reducedMotion();
  let index = 0;
  let busy = false;
  let gen = 0;
  let interacted = false;
  let inView = false;
  let timer = null;
  let hoverPaused = false;
  let suppressClick = false;

  const itemOf = (i) => list[(i + list.length) % list.length];

  const syncBleed = () => {
    stage.style.marginLeft = '0px';
    stage.style.width = '100%';
    const left = stage.getBoundingClientRect().left;
    stage.style.marginLeft = `${-left}px`;
    stage.style.width = `${document.documentElement.clientWidth}px`;
  };
  syncBleed();
  window.addEventListener('resize', syncBleed);

  const preload = () => {
    list.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  };
  if (document.readyState === 'complete') preload();
  else window.addEventListener('load', preload, { once: true });

  const syncPills = () => {
    pills.forEach((pill, i) => {
      pill.setAttribute('aria-pressed', String(i === index));
    });
    const active = pills[index];
    if (active && pillsRoot && window.matchMedia('(max-width: 759px)').matches) {
      active.scrollIntoView({ inline: 'center', block: 'nearest', behavior: still ? 'auto' : 'smooth' });
    }
  };

  const applyStatic = (item, i) => {
    index = i;
    stage.style.setProperty('--flavour-main', item.main);
    stage.style.setProperty('--flavour-ink', item.ink);
    imgEl.src = item.src;
    imgEl.alt = item.alt || `${item.name} protein bar wrapper`;
    if (item.w && item.h) {
      imgEl.width = item.w;
      imgEl.height = item.h;
    }
    imgEl.dataset.lightboxOpen = String(i);
    nameEl.textContent = item.name;
    countEl.textContent = `${pad2(i + 1)} / ${pad2(list.length)}`;
    liveEl.textContent = `${item.name}, ${i + 1} of ${list.length}`;
    syncPills();
  };

  const stopAutoplayForever = () => {
    interacted = true;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const clearTimer = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const startTimer = () => {
    clearTimer();
    if (still || interacted || !inView || hoverPaused) return;
    timer = window.setInterval(() => goTo(index + 1), 3500);
  };

  const goTo = (nextIndex, { fromUser = false } = {}) => {
    if (!list.length) return;
    if (fromUser) stopAutoplayForever();
    if (busy && !fromUser) return;

    const i = (nextIndex + list.length) % list.length;
    if (i === index) return;

    const item = itemOf(i);
    if (still) {
      applyStatic(item, i);
      return;
    }

    const myGen = ++gen;
    busy = true;
    nameEl.classList.add('is-swap');
    imgEl.classList.remove('is-in', 'is-show');
    imgEl.classList.add('is-out');

    window.setTimeout(() => {
      if (myGen !== gen) return;
      index = i;
      stage.style.setProperty('--flavour-main', item.main);
      stage.style.setProperty('--flavour-ink', item.ink);
      imgEl.src = item.src;
      imgEl.alt = item.alt || `${item.name} protein bar wrapper`;
      if (item.w && item.h) {
        imgEl.width = item.w;
        imgEl.height = item.h;
      }
      imgEl.dataset.lightboxOpen = String(i);
      nameEl.textContent = item.name;
      nameEl.classList.remove('is-swap');
      countEl.textContent = `${pad2(i + 1)} / ${pad2(list.length)}`;
      liveEl.textContent = `${item.name}, ${i + 1} of ${list.length}`;
      syncPills();

      imgEl.classList.remove('is-out');
      imgEl.classList.add('is-in');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (myGen !== gen) return;
          imgEl.classList.add('is-show');
        });
      });

      window.setTimeout(() => {
        if (myGen !== gen) return;
        imgEl.classList.remove('is-in', 'is-show');
        busy = false;
      }, 460);
    }, 300);
  };

  $('[data-flavour-prev]', stage)?.addEventListener('click', () => goTo(index - 1, { fromUser: true }));
  $('[data-flavour-next]', stage)?.addEventListener('click', () => goTo(index + 1, { fromUser: true }));

  pills.forEach((pill) => {
    pill.addEventListener('click', () => goTo(Number(pill.dataset.flavourPill), { fromUser: true }));
  });

  imgEl.addEventListener('click', (e) => {
    if (suppressClick) {
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
      return;
    }
    stopAutoplayForever();
  });

  stage.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    goTo(index + (e.key === 'ArrowRight' ? 1 : -1), { fromUser: true });
  });

  pillsRoot?.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (!e.target.closest('[data-flavour-pill]')) return;
    e.preventDefault();
    goTo(index + (e.key === 'ArrowRight' ? 1 : -1), { fromUser: true });
  });

  // Swipe on stage (mobile): horizontal only, 40px threshold
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let tracking = false;
  let locked = null;

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.flavour-stage__btn')) return;
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    tracking = true;
    locked = null;
  });

  stage.addEventListener('pointermove', (e) => {
    if (!tracking || e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (locked == null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      locked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }
  });

  const endPointer = (e) => {
    if (!tracking || e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    tracking = false;
    if (locked === 'x' && Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick = true;
      goTo(index + (dx < 0 ? 1 : -1), { fromUser: true });
    }
    pointerId = null;
    locked = null;
  };

  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);

  if (finePointer()) {
    stage.addEventListener('mouseenter', () => {
      hoverPaused = true;
      clearTimer();
    });
    stage.addEventListener('mouseleave', () => {
      hoverPaused = false;
      startTimer();
    });
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.35);
        if (inView) startTimer();
        else clearTimer();
      },
      { threshold: [0, 0.35, 0.6] }
    );
    io.observe(stage);
  } else {
    inView = true;
    startTimer();
  }
}

/* ── Lightbox ── */

function initLightbox(sets) {
  const usableSets = {};
  Object.entries(sets || {}).forEach(([key, items]) => {
    const usable = (items || []).filter((g) => g?.src);
    if (usable.length) usableSets[key] = usable;
  });
  if (!Object.keys(usableSets).length) return;

  let overlay = $('[data-lightbox]');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('data-lightbox', '');
    overlay.setAttribute('hidden', '');
    overlay.innerHTML = `
      <div class="lightbox__backdrop" data-lightbox-close tabindex="-1"></div>
      <div class="lightbox__dialog" role="dialog" aria-modal="true" aria-label="Image gallery" data-lightbox-dialog>
        <button type="button" class="lightbox__close" data-lightbox-close aria-label="Close">×</button>
        <button type="button" class="lightbox__nav lightbox__nav--prev" data-lightbox-prev aria-label="Previous image">←</button>
        <figure class="lightbox__figure">
          <img class="lightbox__img" alt="" draggable="false">
          <figcaption class="lightbox__caption" data-lightbox-caption></figcaption>
        </figure>
        <button type="button" class="lightbox__nav lightbox__nav--next" data-lightbox-next aria-label="Next image">→</button>
      </div>`;
    document.body.appendChild(overlay);
  }

  const imgEl = $('.lightbox__img', overlay);
  const captionEl = $('[data-lightbox-caption]', overlay);
  const dialog = $('[data-lightbox-dialog]', overlay);
  let currentSet = Object.keys(usableSets)[0];
  let index = 0;
  let lastFocus = null;

  const activeItems = () => usableSets[currentSet] || [];

  const paintChrome = (g) => {
    const coloured = currentSet === 'flavours' && g?.main;
    overlay.classList.toggle('lightbox--flavour', Boolean(coloured));
    if (coloured) {
      overlay.style.setProperty('--lightbox-main', g.main);
      overlay.style.setProperty('--lightbox-ink', g.ink || '#fff');
    } else {
      overlay.style.removeProperty('--lightbox-main');
      overlay.style.removeProperty('--lightbox-ink');
    }
  };

  const show = (i) => {
    const usable = activeItems();
    if (!usable.length) return;
    index = (i + usable.length) % usable.length;
    const g = usable[index];
    imgEl.src = g.src;
    imgEl.alt = g.alt || '';
    if (g.w && g.h) {
      imgEl.width = g.w;
      imgEl.height = g.h;
    } else {
      imgEl.removeAttribute('width');
      imgEl.removeAttribute('height');
    }
    captionEl.textContent = captionOf({ ...g, caption: g.caption || g.alt });
    paintChrome(g);
  };

  const getFocusable = () =>
    $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', dialog).filter(
      (el) => !el.hasAttribute('disabled') && el.offsetParent !== null
    );

  const open = (setKey, i) => {
    if (!usableSets[setKey]) return;
    currentSet = setKey;
    lastFocus = document.activeElement;
    show(i);
    overlay.hidden = false;
    document.body.classList.add('is-lightbox-open');
    $('.lightbox__close', overlay).focus();
  };

  const close = () => {
    overlay.hidden = true;
    document.body.classList.remove('is-lightbox-open');
    overlay.classList.remove('lightbox--flavour');
    overlay.style.removeProperty('--lightbox-main');
    overlay.style.removeProperty('--lightbox-ink');
    imgEl.removeAttribute('src');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lightbox-open]');
    if (!btn || !root.contains(btn)) return;
    const setKey = btn.dataset.lightboxSet || 'gallery';
    open(setKey, Number(btn.dataset.lightboxOpen));
  });

  overlay.addEventListener('click', (e) => {
    if (e.target.closest('[data-lightbox-close]')) close();
    if (e.target.closest('[data-lightbox-prev]')) show(index - 1);
    if (e.target.closest('[data-lightbox-next]')) show(index + 1);
  });

  document.addEventListener('keydown', (e) => {
    if (overlay.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      show(index - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      show(index + 1);
    } else if (e.key === 'Tab') {
      const focusable = getFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ── Go ── */
if (!project) renderMissing();
else renderCase(project);

/**
 * Odometer for the outcome numbers ("300", "2,370+", "1 → 4"...). Each digit is a 0-9 column
 * that rolls to its value, and only once that number is actually on screen.
 * Screen readers get the plain value; reduced motion leaves the numbers as they are.
 */
function initOdometers() {
  if (reducedMotion()) return;
  const values = $$('.result__value').filter((v) => /\d/.test(v.textContent));
  if (!values.length) return;
  const digits = '0123456789'.split('');
  values.forEach((v) => {
    const text = v.textContent;
    v.innerHTML = `<span class="sr-only">${esc(text)}</span><span class="odo" aria-hidden="true">${[...text]
      .map((ch) => (/\d/.test(ch)
        ? `<span class="odo__digit"><span class="odo__ghost">${ch}</span><span class="odo__col" data-d="${ch}">${digits.map((n) => `<span>${n}</span>`).join('')}</span></span>`
        : `<span>${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`))
      .join('')}</span>`;
  });
  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    io.unobserve(entry.target);
    $$('.odo__col', entry.target).forEach((col, i) => {
      col.style.transitionDelay = `${150 + i * 90}ms`;
      col.style.transform = `translateY(-${Number(col.dataset.d) * 10}%)`;
    });
  }), { threshold: 0.75 });
  values.forEach((v) => io.observe(v));
}
