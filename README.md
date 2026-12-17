# Built by Utsav - portfolio site

Plain HTML, CSS and JavaScript. No framework, no build step, no npm.

## Run it

Double-click `index.html`. That's it.

(Optional: VS Code's "Live Server" extension gives you auto-reload when you save.)

## Where things live

```
index.html          Work (home)
case-study.html     One template for every case study → case-study.html?p=<slug>
approach.html       Method, principles, toolkit
contact.html        Email, socials, contact form

css/
  main.css          Imports everything below, in order
  tokens.css        Colours, fonts, spacing, easing (light + dark)
  base.css          Reset, type, utilities, scroll reveal, reduced motion
  components/       header, footer, menu, curtain, cursor, ui
  pages/            work, case-study, approach, contact

js/
  data/projects.js  ★ ALL case study text + image picks. Edit copy here.
  data/site.js      Email, socials, location, role line
  data/method.js    Approach page content
  core/             Small helpers ($, esc, join…) and URL helpers
  components/       Header, menu, theme, clock, cursor, reveal, page transitions
  app.js            Starts the shared components on every page
  pages/            One script per page

images/
  brand/            Logos
  projects/<slug>/  Web-ready WebP images

docs/image-index/   One thumbnail sheet per project - pick images from these
tools/              Python scripts: raw PNGs → WebP, and the thumbnail sheets
Projects Images/    Raw originals (big). Your source files.
_legacy/            Old single-file export. Reference only (not in the repo).
```

## How the JS works

Every page loads plain `<script defer>` files in a fixed order (see the bottom of each
HTML file): helpers → data → components → app → that page's script. They share
variables globally, so the order matters. If you add a file, add its `<script>` tag
in the right spot on every page that needs it.

## Images

Every presentational image uses its **natural aspect ratio** - `width: 100%; height: auto;`
with no `object-fit: cover` cropping. Prefer real `width` / `height` attributes (from the
data) so the layout doesn't shift. Missing `w`/`h` is fine: attributes are omitted and the
image still sizes with `height: auto`.

### Image object

```js
{
  src,           // required path
  w, h,          // intrinsic pixels (recommended)
  alt,           // required for content images
  caption?,      // shown under the figure
  label?,        // carousel slide name (e.g. "Live scan")
  mobile?: { src, w, h },  // optional art direction under 760px via <picture>
  layout?: 'full' | 'half' | 'side' | 'scroll' | 'carousel' | 'center' | 'icon',  // default 'half'
}
```

Legacy fields still work: `span: 'full'` maps to `layout: 'full'`. Old `ratio` / `position`
values are ignored (no cropping).

### Layouts

| layout     | Behaviour |
|------------|-----------|
| `full`     | Full content width |
| `half`     | Two-up on desktop (≥600px), stacked on small screens |
| `side`     | Beside that section's text (7/5 grid ≥1100px); stacks under 760px. Portrait images cap at `max-height: 80vh` |
| `scroll`   | Full width on desktop; under 760px, horizontal scroll with `min-width: 1200px` and a "Swipe →" hint |
| `carousel` | Consecutive carousel figures become one horizontal screen strip (fixed height, width auto, scroll-snap, prev/next). No cropping. |
| `center`   | Centred image, `max-width: 720px`, natural ratio |
| `icon`     | Gallery only: light tile, max 50% column width, centred (small marks / avatars) |

### Where images go

- **`cover`** - case hero. Optional `mobile` for a different crop/frame under 760px.
- **`thumb` / `thumbHover`** - Work page. Index float preview uses `thumb` (~340px wide, height auto). Gallery cards use `thumb`, and crossfade to `thumbHover` on hover (same ratio). Either can still be a plain string path.
- **`figures`** - optional on `challenge`, `approach`, `outcome`, or an object-shaped `overview` / `decisions`. Rendered after the section text (or beside it when `layout: 'side'`).
- **`decisions`** - array (legacy) **or** `{ items: [...], figures: [...] }`.
- **`flavours`** - optional `{ title, intro?, items: [{ name, src, w, h, main, ink, alt? }] }`. Own numbered section (contents: "Flavours"), right after Approach. Full-bleed flavour stage: cut-out bar on `main`, name/controls in `ink`, pill selector below. Autoplay while in view until first interaction; swipe + keyboard; click opens lightbox on that flavour’s `main` colour.
- **`features`** - optional `{ title, intro?, groups: [{ name, items: [string] }] }`. Own numbered section (contents: "Features"), after Approach / Flavours and before Key screens / process. Intro is muted; groups sit in a 3 / 2 / 1 responsive grid with hairline item lists.
- **`process`** - figure list; optional `processLabel` (e.g. `"Key screens"`). Use consecutive `layout: 'carousel'` items for a phone-screen strip. Optional `processSlideHeight: number | { desktop, mobile }` (e.g. `{ desktop: 520, mobile: '80vw' }`) overrides carousel image height.
- **`gallery`** - end section, CSS-columns masonry (3 / 2 / 1). Click opens a lightbox (Esc / click / ×, ←/→, focus trap, scroll lock). Use `layout: 'icon'` for small centred marks.

### Protection (deterrent only)

All rendered `<img>` tags get `draggable="false"`. CSS disables drag/select/callout on images.
Right-click is blocked when the target is an image or inside a figure / gallery / flavour stage / lightbox.
Text elsewhere stays selectable.

## Common jobs

**Edit a case study** - `js/data/projects.js`. Every section is optional: delete
`challenge`, `decisions`, `outcome` etc. (or set `null` / `[]`) and the page drops it
and renumbers the rest.

**Swap an image** - find it in `docs/image-index/<slug>.jpg`, change `src` (and `w`/`h`)
in `projects.js`.

**Add new images** - put PNGs in `Projects Images/<folder>/`, then run
`python tools/optimise-images.py` and `python tools/contact-sheets.py` (needs Python + Pillow).

**Change the header or footer** - it's written in each of the 4 HTML files. Change it
in all 4.

**Change contact details** - `js/data/site.js`.

**Colours and fonts** - all in `css/tokens.css`.

## Content status

`status: 'draft'` projects show a red "Draft copy" tag when you open the files locally.
It never shows on a live domain. Search for `TODO(utsav)` to find open questions.

## Honesty rules

- No invented numbers. Every metric has a `source`.
- No client names without permission. Personal work is labelled personal.

## Case study pages

Each case study is its own page at the site root - `kronch.html`, `ai-camera.html` and so on - which
GitHub Pages serves as **builtbyutsav.com/kronch**. The content still comes from `js/data/projects.js`;
the page file only adds the `<head>` details that link previews need (LinkedIn, X and WhatsApp don't run
JavaScript): title, description and preview image (`images/share/<slug>.jpg`, 1200x630).
Old `case-study.html?p=kronch` links forward to the new address.

Adding a case study: copy one of these files to `<slug>.html`, change `data-slug` on `<body>` and the
title, description, URLs and image in `<head>`, and add a 1200x630 JPG to `images/share/`.
Changed the page layout (header, footer, scripts)? Make the same change in every case study file.

## Security policy (read before editing an inline `<script>`)

Every page has a `Content-Security-Policy` meta tag near the top of `<head>`. It only lets scripts run from this site, Umami, and four inline `<script>` blocks matched by their sha256 hash.

If you change the text of any inline `<script>` (even a space), that script gets blocked. Fix: open the page, check the browser console for the CSP error. It prints the new `sha256-...` value. Swap it into the meta tag on every page.

New outside service (fonts, embeds, another analytics tool)? Add its domain to the matching line of the policy, or it won't load.
