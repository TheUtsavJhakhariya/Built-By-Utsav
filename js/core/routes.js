// One place for case study URLs. Each case study is its own page at the site root
// (kronch.html), which GitHub Pages serves as builtbyutsav.com/kronch.
// Locally (no pretty URLs) the link keeps the .html so it still opens.
const prettyUrls = /builtbyutsav\.com$/.test(location.hostname);
const caseUrl = (slug) => (prettyUrls ? `/${encodeURIComponent(slug)}` : `${encodeURIComponent(slug)}.html`);
const slugFromUrl = () => document.body.dataset.slug || new URLSearchParams(location.search).get('p');
