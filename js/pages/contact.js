// Contact page: copy email, check the form, then open the visitor's email app.

initApp();

// Copy email
const copyBtn = $('[data-copy-email]');
const copyLabel = $('[data-copy-label]');
copyBtn.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(site.email); copyLabel.textContent = '[ Copied ✓ ]'; }
  catch (e) { copyLabel.textContent = `[ ${site.email} ]`; }
  setTimeout(() => (copyLabel.textContent = '[ Copy email ]'), 1800);
});

// Form
const form = $('[data-contact-form]');
const error = $('[data-form-error]');
const sent = $('[data-form-sent]');

form.addEventListener('input', () => (error.textContent = ''));
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name.trim()) return (error.textContent = 'Add your name.');
  if (!/^\S+@\S+\.\S+$/.test(data.email)) return (error.textContent = 'That email looks off.');

  const subject = encodeURIComponent(`New project - ${data.name}`);
  const body = encodeURIComponent(`${data.message}\n\n- ${data.name} (${data.email})`);
  window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;

  form.hidden = true;
  sent.hidden = false;
});

scanReveal();
