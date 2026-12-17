// Contact page: copy email, check the form, then send it through Web3Forms.
// Web3Forms form "Built by Utsav - Contact" - messages land in the inbox it's set up under.
// The key is safe to keep in front-end code - it only lets people send to your inbox.
const WEB3FORMS_KEY = '5e7c1bce-89f9-4a38-8c7c-c92bff35448b';

initApp();

// Instagram / LinkedIn / phone rows under the email (same layout as copy-email)
(() => {
  const host = $('[data-contact-channels]');
  if (!host) return;
  const ig = site.socials.find((s) => s.label === 'Instagram');
  const li = site.socials.find((s) => s.label === 'LinkedIn');
  const channels = [
    ig && { label: '@built.by.utsav', action: '[ Checkout Insta ]', href: ig.href, external: true, cursor: 'Instagram' },
    li && { label: 'LinkedIn', action: '[ Checkout LinkedIn ]', href: li.href, external: true, cursor: 'LinkedIn' },
  ].filter(Boolean);
  host.innerHTML = join(
    channels,
    (c) => {
      const extra = c.external ? ' target="_blank" rel="noopener"' : '';
      return `<a class="contact__email" href="${esc(c.href)}"${extra} data-cursor="${esc(c.cursor)}"><span>${esc(c.label)}</span><span class="contact__copy">${esc(c.action)}</span></a>`;
    }
  );
})();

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
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const raw = Object.fromEntries(new FormData(form));
  if (raw.botcheck) return; // honeypot: bots fill hidden fields, people don't
  // Clean and cap every field (the HTML maxlength can be removed in devtools).
  // Name goes into the email subject, so it's kept to one plain line.
  const oneLine = (v, max) => String(v || '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
  const data = {
    name: oneLine(raw.name, 100),
    email: oneLine(raw.email, 254),
    message: String(raw.message || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, 4000),
  };
  if (!data.name) return (error.textContent = 'Add your name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) return (error.textContent = 'That email looks off.');
  if (data.message.length < 2) return (error.textContent = 'Add a short message.');
  // One send per minute from this browser, so the button can't be hammered.
  try {
    const last = Number(localStorage.getItem('contactSentAt') || 0);
    if (Date.now() - last < 60000) return (error.textContent = 'Message already sent. Give it a minute.');
  } catch (e) {}

  const btn = form.querySelector('button[type="submit"]');
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Sending…';

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `New message from builtbyutsav.com - ${data.name}`,
        from_name: 'Built by Utsav site',
        name: data.name,
        email: data.email, // lets you hit Reply in Gmail and answer them directly
        message: data.message,
        page: location.origin + location.pathname, // no query string or hash in the email
      }),
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Send failed');
    try { localStorage.setItem('contactSentAt', String(Date.now())); } catch (e) {}
    form.hidden = true;
    sent.hidden = false;
  } catch (err) {
    error.textContent = `Couldn't send. Email me at ${site.email} instead.`;
    btn.disabled = false;
    btn.textContent = label;
  }
});

scanReveal();
