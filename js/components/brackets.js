// Bracket breathe. Any link or button whose text is "[ Label ]" gets its brackets split into
// their own spans, so on hover they ease apart (see css/components/brackets.css).
// Arrows inside worded labels are dropped ("[ Top ↑ ]" -> "[ Top ]"); arrow-only buttons keep theirs.
// A MutationObserver re-wraps labels that are rendered or changed later (socials, case studies, copy email).

const BRACKET_RE = /^\[\s*([\s\S]*?)\s*\]$/;
const BRACKET_ARROWS = /\s*[←→↑↓↗↖↘↙]\s*/g;
const BRACKET_SEL = 'a, button, [data-copy-label]';

function wrapBrackets(el) {
  if (el.children.length) return; // already wrapped, or has its own markup
  const m = el.textContent.trim().match(BRACKET_RE);
  if (!m) return;
  const words = m[1].replace(BRACKET_ARROWS, ' ').trim();
  const label = words || m[1];
  el.innerHTML = `<span class="brk brk--l" aria-hidden="true">[</span> <span class="brk__label">${esc(label)}</span> <span class="brk brk--r" aria-hidden="true">]</span>`;
}

function initBrackets() {
  const scan = (root) => {
    if (root.matches?.(BRACKET_SEL)) wrapBrackets(root);
    root.querySelectorAll?.(BRACKET_SEL).forEach(wrapBrackets);
  };
  scan(document.body);
  new MutationObserver((list) => {
    list.forEach((m) => {
      if (m.type === 'characterData') {
        const p = m.target.parentElement;
        if (p?.matches(BRACKET_SEL)) wrapBrackets(p);
        return;
      }
      if (m.target.nodeType === 1 && m.target.matches(BRACKET_SEL)) wrapBrackets(m.target);
      m.addedNodes.forEach((n) => n.nodeType === 1 && scan(n));
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
}
