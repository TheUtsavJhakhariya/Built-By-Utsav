// Contact page: copy email, check the form, then send it through Web3Forms.
// Web3Forms form "Built by Utsav - Contact" (account utsavj277@gmail.com) - messages land in that inbox.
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
    { label: site.phone.label, action: '[ Call/Text Me ]', href: site.phone.href, external: false, cursor: 'Call' },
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
  const data = Object.fromEntries(new FormData(form));
  if (data.botcheck) return; // honeypot: bots fill hidden fields, people don't
  if (!data.name.trim()) return (error.textContent = 'Add your name.');
  if (!/^\S+@\S+\.\S+$/.test(data.email)) return (error.textContent = 'That email looks off.');
  if (!data.message.trim()) return (error.textContent = 'Add a short message.');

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
        page: location.href,
      }),
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error(json.message || 'Send failed');
    form.hidden = true;
    sent.hidden = false;
  } catch (err) {
    error.textContent = `Couldn't send. Email me at ${site.email} instead.`;
    btn.disabled = false;
    btn.textContent = label;
  }
});

scanReveal();
