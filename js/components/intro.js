// First-visit hero intro (index only): a pencil sketch of the U is drawn, inked and filled
// in the centre, slides left as the wordmark arrives, then the logo flies into the header.
// Runs only if <head> added .intro-running (first visit this session, not arriving via the
// curtain, no reduced motion). Add ?intro to the URL to force it. Click or Esc skips.

(() => {
  const html = document.documentElement;
  const intro = document.querySelector('[data-intro]');
  if (!intro) return;
  if (!html.classList.contains('intro-running')) { intro.remove(); return; }

  const svg = intro.querySelector('.intro__logo');
  const caption = intro.querySelector('.intro__caption');
  const q = (s) => intro.querySelector(s);
  const qa = (s) => [...intro.querySelectorAll(s)];
  const ease = 'cubic-bezier(.2,.7,.1,1)';
  const easeIO = 'cubic-bezier(.65,0,.25,1)';
  const SHIFT = 137; // centres the U (x 0–79) inside the 353-wide logo
  const anims = [], timers = [];
  let boil = null, finished = false;

  // Pencil shading strokes across the U (clipped to its shape in the markup)
  {
    let d = 'M-4 4', y = 4, dir = 1;
    while (y < 66) { d += ` L${dir > 0 ? 84 : -4} ${y + 2.2}`; y += 4.6; dir *= -1; d += ` L${dir > 0 ? -4 : 84} ${y}`; }
    q('.scribble').setAttribute('d', d);
  }

  const A = (el, kf, o) => { const a = el.animate(kf, { fill: 'both', easing: ease, ...o }); anims.push(a); return a; };
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const draw = (el, duration, delay, easing = 'cubic-bezier(.4,0,.2,1)') =>
    A(el, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration, delay, easing });
  const say = (text) => {
    caption.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'forwards' }).onfinish = () => {
      caption.innerHTML = `[ <b>${text}</b> ]`;
      caption.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'forwards' });
    };
  };

  // "Boiling" pencil lines: re-seed the noise ~9x a second, like hand-drawn animation
  const turbs = qa('feTurbulence');
  const startBoil = () => { let n = 0; boil = setInterval(() => turbs.forEach((t, i) => t.setAttribute('seed', (n++ % 5) + i * 7)), 110); };
  const stopBoil = () => clearInterval(boil);

  function play() {
    startBoil();
    const mark = q('.markG');
    A(mark, [{ transform: `translateX(${SHIFT}px)` }, { transform: `translateX(${SHIFT}px)` }], { duration: 1 });

    // 1. loose construction lines
    qa('.guides line').forEach((l, i) => draw(l, 520, i * 110));

    // 2. two rough pencil passes + shading
    at(600, () => say('break it down'));
    draw(q('.r1'), 950, 350);
    draw(q('.r2'), 900, 650);
    draw(q('.scribble'), 800, 1000, 'linear');

    // 3. ink over the sketch, then fill
    at(1550, () => say('build what fixes it'));
    draw(q('.clean'), 650, 1550);
    A(q('.fillU'), [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 2100 });
    A(q('.sketch'), [{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 2100 });
    A(q('.clean'), [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 2350 });
    at(2500, stopBoil);

    // 4. U slides left, wordmark arrives beside it → the full logo
    A(mark, [{ transform: `translateX(${SHIFT}px)` }, { transform: 'translateX(0px)' }], { duration: 850, delay: 2500, easing: easeIO });
    A(q('.row1'), [{ clipPath: 'inset(0 100% 0 0)', transform: 'translateX(-14px)' }, { clipPath: 'inset(0 0% 0 0)', transform: 'none' }], { duration: 700, delay: 2700, easing: easeIO });
    A(q('.row2'), [{ clipPath: 'inset(0 100% 0 0)', transform: 'translateX(-14px)' }, { clipPath: 'inset(0 0% 0 0)', transform: 'none' }], { duration: 760, delay: 2820, easing: easeIO });
    at(2500, () => A(caption, [{ opacity: 1 }, { opacity: 0 }], { duration: 250 }));

    // 5. logo flies up into the header
    at(4000, handoff);
  }

  function headerLogo() {
    const imgs = [...document.querySelectorAll('.site-header__logo img')];
    return (imgs.find((i) => i.getClientRects().length && getComputedStyle(i).display !== 'none') || imgs[0]).getBoundingClientRect();
  }

  function handoff() {
    if (finished) return;
    finished = true;
    stopBoil();
    const target = headerLogo();
    const from = svg.getBoundingClientRect();
    const s = target.width / from.width;
    const dx = target.left + target.width / 2 - (from.left + from.width / 2);
    const dy = target.top + target.height / 2 - (from.top + from.height / 2);
    A(svg, [{ transform: 'none' }, { transform: `translate(${dx}px,${dy}px) scale(${s})` }], { duration: 900, easing: 'cubic-bezier(.76,0,.24,1)' });
    A(q('.intro__skip'), [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
    A(intro, [{ backgroundColor: getComputedStyle(intro).backgroundColor }, { backgroundColor: 'transparent' }], { duration: 500, delay: 550, easing: 'linear' })
      .onfinish = () => {
        html.classList.remove('intro-running');
        html.classList.add('intro-done');
        intro.remove();
      };
    // Failsafe: if the browser isn't painting frames, onfinish never fires.
    setTimeout(finishNow, 1800);
  }

  function skip() {
    if (finished) return;
    timers.forEach(clearTimeout);
    anims.forEach((a) => { try { a.finish(); } catch (e) {} });
    handoff();
  }

  // Background tabs pause animations, which would leave the overlay stuck. If the page
  // is hidden at start or gets hidden mid-way, drop the intro and show the page as normal.
  function finishNow() {
    if (!intro.isConnected) return;
    finished = true;
    stopBoil();
    timers.forEach(clearTimeout);
    anims.forEach((a) => a.cancel());
    html.classList.remove('intro-running');
    html.classList.add('intro-done');
    intro.remove();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) finishNow(); });
  if (document.hidden) { finishNow(); return; }

  intro.addEventListener('click', skip);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') skip(); });
  try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
  setTimeout(finishNow, 8000); // hard cap: the page is never locked for longer than this
  play();
})();
