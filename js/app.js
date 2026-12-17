// Shared boot for every page. Each page script calls initApp() first, renders, then scanReveal().

function initImageProtection() {
  const disarm = (img) => {
    img.draggable = false;
  };
  $$('img').forEach(disarm);
  document.addEventListener(
    'contextmenu',
    (e) => {
      if (e.target.closest('img, figure, .case-gallery, .flavour-stage, .flavour-pills, .lightbox, .float-preview, .project-card__media, .case-cover, .case-next')) {
        e.preventDefault();
      }
    },
    true
  );
}

function initApp() {
  initSiteInfo();
  initHeader();
  initMenu();
  initTheme();
  initClock();
  initCursor();
  initTransitions();
  initBrackets();
  initFooterPit();
  initImageProtection();
}

