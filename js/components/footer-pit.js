// Footer "pit": the tech stack as chips that drop in with physics once the footer scrolls into view.
// The pit is a background layer behind the whole footer; the footer content sits on top and works as before.
// Mouse: the cursor shoves chips anywhere in the footer, and you can grab and throw them (not from links).
// Touch: tap a chip to bounce it; page scrolling is never blocked.
// Reduced motion (or if the physics script fails to load): no chips.
// Physics: js/vendor/matter.min.js (matter-js 0.19, MIT), loaded only when the footer gets close.

const FOOTER_CHIPS = [
  'OpenAI API', 'Python', 'Prompt engineering', 'Computer vision', 'Cloudflare Workers', 'Supabase',
  'Shopify GraphQL', 'Hugging Face', 'MediaPipe', 'Gemini API', 'Redis', 'JavaScript',
  'Shopify REST API', 'MySQL', 'Async Python', 'Multiprocessing', 'Google Apps Script', 'AJAX',
  'HTML / CSS', 'Image pipelines', 'Bulk data sync', 'GitHub Pages', 'Admin panels', 'Figma',
  'Design systems', 'Dielines',
];

const MATTER_SRC = (document.currentScript?.src || 'js/components/footer-pit.js').replace(/components\/footer-pit\.js.*$/, 'vendor/matter.min.js');

function loadMatter() {
  if (window.Matter) return Promise.resolve(window.Matter);
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = MATTER_SRC;
    s.async = true;
    s.onload = () => (window.Matter ? resolve(window.Matter) : reject(new Error('Matter missing')));
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function initFooterPit() {
  const pit = $('[data-footer-pit]');
  if (!pit) return;

  const chipCount = () => {
    const w = pit.clientWidth;
    return w < 480 ? 12 : w < 900 ? 18 : FOOTER_CHIPS.length;
  };
  const freshStage = () => {
    pit.innerHTML = `<div class="pit-stage">${join(FOOTER_CHIPS.slice(0, chipCount()), (t, i) => `<span class="pit-chip pit-chip--${i % 5}">${esc(t)}</span>`)}</div>`;
    return $('.pit-stage', pit);
  };
  const host = pit.closest('.site-footer') || pit.parentElement;
  const goStatic = () => {
    pit.classList.add('is-static');
    pit.innerHTML = '';
  };

  if (reducedMotion()) { goStatic(); return; }

  let sim = null;
  let visible = false;
  let loading = false;
  let lastW = 0;

  // Load the physics script a little before the footer arrives; drop the chips once it's really on screen.
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || loading) return;
    loading = true;
    loadMatter().catch(goStatic);
  }, { rootMargin: '600px 0px' }).observe(pit);

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (!visible) return;
    if (sim) { sim.wake(); return; }
    loadMatter().then(() => { if (!sim) sim = build(); }).catch(goStatic);
  }, { threshold: 0.3 }).observe(pit);

  let t;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      if (!sim || Math.abs(pit.clientWidth - lastW) < 40) return;
      sim.destroy();
      sim = build(true);
    }, 250);
  });

  function build(instant = false) {
    const { Engine, Bodies, Body, Composite, Mouse, MouseConstraint, Events, Vector, Query } = window.Matter;
    const stage = freshStage();
    const els = $$('.pit-chip', stage);
    lastW = pit.clientWidth;
    const W = lastW;

    const sizes = els.map((el) => [el.offsetWidth, el.offsetHeight]);
    const chipH = sizes[0]?.[1] || 40;
    const H = pit.clientHeight;
    const off = new AbortController();
    const on = (type, fn) => host.addEventListener(type, fn, { signal: off.signal, passive: true });
    const onLink = (e) => !!e.target.closest?.('a, button, input, textarea, select, label');

    const engine = Engine.create();
    engine.gravity.y = 1;
    const T = 400;
    const wall = { isStatic: true, friction: 0.1, restitution: 0.4 };
    Composite.add(engine.world, [
      Bodies.rectangle(W / 2, H + T / 2, W + T * 2, T, wall), // floor
      Bodies.rectangle(W / 2, -T / 2 - chipH * 1.6, W + T * 2, T, wall), // lid, just above the pit
      Bodies.rectangle(-T / 2, H / 2, T, H * 4, wall), // left
      Bodies.rectangle(W + T / 2, H / 2, T, H * 4, wall), // right
    ]);

    const items = els.map((el, i) => {
      const [w, h] = sizes[i];
      const b = Bodies.rectangle(W / 2, -h, w, h, {
        chamfer: { radius: h / 2 - 1 }, restitution: 0.5, friction: 0.06, frictionAir: 0.014, density: 0.0016,
      });
      return { el, b, w, h, sq: 0, live: false };
    });

    const release = (it) => {
      Body.setPosition(it.b, { x: it.w / 2 + Math.random() * Math.max(1, W - it.w), y: instant ? Math.random() * (H - it.h) : -it.h * 0.6 });
      Body.setAngle(it.b, (Math.random() - 0.5) * 0.8);
      Body.setVelocity(it.b, { x: (Math.random() - 0.5) * 3, y: 1 });
      Composite.add(engine.world, it.b);
      it.live = true;
      it.el.classList.add('is-live');
    };
    const timers = items.map((it, i) => setTimeout(() => release(it), instant ? 0 : i * 70));
    const bodies = () => items.filter((i) => i.live).map((i) => i.b);

    // Squish a little on impact.
    Events.on(engine, 'collisionStart', (ev) => ev.pairs.forEach((p) => {
      const sp = Math.min(0.16, Vector.magnitude(Vector.sub(p.bodyA.velocity, p.bodyB.velocity)) * 0.03);
      items.forEach((it) => { if (it.b === p.bodyA || it.b === p.bodyB) it.sq = Math.max(it.sq, sp); });
    }));

    let mc = null;
    let mouse = null;
    if (finePointer()) {
      // The whole footer is the touch surface; the pit itself sits behind the content.
      mouse = Mouse.create(host);
      // Matter grabs the scroll wheel and touches by default; give them back to the page.
      ['mousewheel', 'DOMMouseScroll', 'wheel'].forEach((n) => host.removeEventListener(n, mouse.mousewheel));
      ['touchstart', 'touchmove', 'touchend'].forEach((n) => {
        host.removeEventListener(n, mouse.mousedown);
        host.removeEventListener(n, mouse.mousemove);
        host.removeEventListener(n, mouse.mouseup);
      });
      mc = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.18, damping: 0.1 } });
      Composite.add(engine.world, mc);
      // Clicking a link should never pick up a chip behind it.
      on('mousedown', (e) => { if (onLink(e)) mouse.button = -1; wake(); });
      let mx = 0, my = 0;
      on('mousemove', (e) => {
        const r = pit.getBoundingClientRect();
        const nx = e.clientX - r.left, ny = e.clientY - r.top;
        const mv = { x: nx - mx, y: ny - my };
        mx = nx; my = ny;
        if (Math.abs(mv.x) > 80 || Math.abs(mv.y) > 80) return;
        bodies().forEach((b) => {
          if (mc.body === b) return;
          const d = Vector.sub(b.position, { x: mx, y: my });
          const dist = Vector.magnitude(d);
          if (dist < 90) {
            Body.applyForce(b, b.position, Vector.add(
              Vector.mult(Vector.normalise(d), ((90 - dist) / 90) * 0.0022 * b.mass),
              Vector.mult(mv, 0.00005 * b.mass)
            ));
          }
        });
        wake();
      });
    } else {
      // Touch: a tap bounces the chip under the finger. No preventDefault, so scrolling still works.
      on('pointerdown', (e) => {
        if (onLink(e)) return;
        const r = pit.getBoundingClientRect();
        Query.point(bodies(), { x: e.clientX - r.left, y: e.clientY - r.top }).forEach((b) => {
          Body.setVelocity(b, { x: (Math.random() - 0.5) * 8, y: -9 - Math.random() * 4 });
          Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.2);
        });
        wake();
      });
    }

    let raf = 0, last = 0, quiet = 0;
    const frame = (now) => {
      Engine.update(engine, Math.min(32, now - (last || now - 16)));
      last = now;
      let moving = false;
      items.forEach((it) => {
        if (!it.live) { moving = true; return; }
        const p = it.b.position;
        it.sq *= 0.85;
        if (it.b.speed > 0.08 || Math.abs(it.b.angularSpeed) > 0.002 || it.sq > 0.002) moving = true;
        const g = mc?.body === it.b ? 1.06 : 1;
        it.el.style.transform = `translate(${p.x - it.w / 2}px, ${p.y - it.h / 2}px) rotate(${it.b.angle}rad) scale(${g * (1 + it.sq)}, ${g * (1 - it.sq * 0.8)})`;
      });
      if (mc?.body) moving = true;
      quiet = moving ? 0 : quiet + 1;
      // Sleep when everything has settled for a moment, or the footer is off screen and settled.
      if (quiet > 30) { raf = 0; last = 0; return; }
      raf = requestAnimationFrame(frame);
    };
    function wake() { if (!raf) { quiet = 0; raf = requestAnimationFrame(frame); } }
    wake();

    return {
      wake,
      destroy() {
        timers.forEach(clearTimeout);
        off.abort();
        if (mouse) ['mousemove', 'mousedown', 'mouseup'].forEach((n) => host.removeEventListener(n, mouse[n]));
        cancelAnimationFrame(raf);
        raf = 0;
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      },
    };
  }
}
