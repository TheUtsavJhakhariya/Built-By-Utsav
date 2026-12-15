// Fills shared facts (email, socials, year, role line…) from js/data/site.js.

function initSiteInfo() {
  const external = (href) => (href.startsWith('http') ? ' target="_blank" rel="noopener"' : '');
  const socials = join(site.socials, (s) => `<a href="${esc(s.href)}"${external(s.href)}>[ ${esc(s.label)} ]</a>`);
  $$('[data-socials]').forEach((el) => (el.innerHTML = socials));
  $$('[data-year]').forEach((el) => (el.textContent = site.year));
  $$('[data-role-line]').forEach((el) => (el.textContent = `[ ${site.roleLine} ]`));
  $$('[data-email]').forEach((el) => (el.textContent = site.email));
  $$('[data-availability]').forEach((el) => (el.textContent = site.availability));
  $$('[data-phone]').forEach((el) => { el.href = site.phone.href; el.textContent = `[ ${site.phone.label} ]`; });
  $$('[data-to-top]').forEach((el) =>
    el.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); })
  );
}
