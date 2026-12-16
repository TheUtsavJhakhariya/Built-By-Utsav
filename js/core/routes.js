// One place for URLs. Pages are linked by clean names (contact, approach, kronch).
// GitHub Pages serves contact.html as builtbyutsav.com/contact, so on the live site
// that's all it takes. A plain local server doesn't, so locally we add .html back
// just before a link is followed.
const prettyUrls = /builtbyutsav\.com$/.test(location.hostname);
const caseUrl = (slug) => (prettyUrls ? `/${encodeURIComponent(slug)}` : `${encodeURIComponent(slug)}.html`);
const slugFromUrl = () => document.body.dataset.slug || new URLSearchParams(location.search).get('p');

if (prettyUrls) {
  // Arrived on an old .html address? Show the clean one without reloading.
  const clean = location.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (clean !== location.pathname && !/\/(case-study|404)$/.test(clean)) {
    history.replaceState(history.state, '', clean + location.search + location.hash);
  }
} else {
  const CLEAN = /^(\.\/)?([a-z0-9-]+)(#.*)?$/i;
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const m = a.getAttribute('href').match(CLEAN);
    if (m) a.setAttribute('href', `${m[2]}.html${m[3] || ''}`);
  }, true);
}
