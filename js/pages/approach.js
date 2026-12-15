// Approach page: method, principles, toolkit marquee.

initApp();

$('[data-method-list]').innerHTML = join(
  method,
  (m, i) => `
  <div class="method-row" data-reveal>
    <div class="method-row__title"><span class="method-row__n">${pad2(i + 1)}</span><span class="method-row__name">${esc(m.name)}</span></div>
    <p class="method-row__text">${esc(m.long)}</p>
    <div class="method-row__outs"><span class="glance__label">From my projects</span>${join(m.outputs, (o) => `<span>${esc(o)}</span>`)}</div>
  </div>`
);

$('[data-principles]').innerHTML = join(
  principles,
  (p) => `
  <div class="principle" data-reveal>
    <span class="principle__n">${esc(p.n)}</span>
    <div><strong>${esc(p.title)}</strong><p>${esc(p.text)}</p></div>
  </div>`
);

// Marquee: the list is rendered twice so the -50% loop is seamless.
const line = (items) => `<span>${items.map(esc).join(' · ')} · </span>`;
$('[data-marquee="toolkit"]').innerHTML = line(toolkit).repeat(2);
$('[data-marquee="practice"]').innerHTML = line(practice).repeat(2);

scanReveal();
