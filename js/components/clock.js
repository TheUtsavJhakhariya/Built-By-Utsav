// Local time in the header, menu and footer.

function tick() {
  let time = '';
  try {
    time = new Date().toLocaleTimeString('en-CA', { timeZone: site.timeZone, hour: '2-digit', minute: '2-digit' });
  } catch (e) { return; }
  $$('[data-clock]').forEach((el) => (el.textContent = time));
}

function initClock() {
  tick();
  setInterval(tick, 15000);
}
