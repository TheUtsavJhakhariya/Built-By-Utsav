// One place for URLs, so switching to pretty URLs later (/work/kronch) is a one-line change.
const caseUrl = (slug) => `case-study.html?p=${encodeURIComponent(slug)}`;
const slugFromUrl = () => new URLSearchParams(location.search).get('p');
