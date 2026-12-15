// Small DOM helpers. No framework needed.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (value = '') => String(value).replace(/[&<>"']/g, (c) => ESC[c]);

/** Join an array of strings (or skip falsy values) into HTML. */
const join = (list, fn) => (list || []).filter(Boolean).map(fn).join('');

const pad2 = (n) => String(n).padStart(2, '0');

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** True when viewing the files locally (double-clicked or a local server) - used to show "Draft copy" tags. */
const isLocalPreview = () => location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);
