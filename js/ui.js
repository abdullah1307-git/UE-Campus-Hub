/* UE Campus Hub UI helpers shared by all modules: escaping, dates, toast, bottom sheet.
   Owner: Yuriy Rizoboyev (layout and design system). */
CH.ui = (function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function dayLabel(offset) {
    const d = CH.data.day(offset);
    const name = offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : WD[d.getDay()];
    return { name, long: WD[d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()] };
  }
  function shortDate(isoDate) { const d = new Date(isoDate + 'T00:00:00'); return { d: d.getDate(), m: MON[d.getMonth()] }; }
  function daysUntil(isoDate) { return Math.round((new Date(isoDate + 'T00:00:00') - CH.data.day(0)) / 864e5); }
  function ago(isoTime) {
    const mins = Math.round((Date.now() - new Date(isoTime)) / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return mins + ' min ago';
    const h = Math.round(mins / 60);
    if (h < 24) return h + ' h ago';
    const d = Math.round(h / 24);
    return d === 1 ? 'Yesterday' : d + ' days ago';
  }
  function stamp(isoTime) {
    const d = new Date(isoTime);
    return d.getDate() + ' ' + MON[d.getMonth()] + ', ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  /* toast: a simulated push notification at the top of the phone */
  let toastTimer;
  function toast(n) {
    const el = document.getElementById('toast');
    el.innerHTML = '<b>' + esc(n.title) + '</b>' + esc(n.body);
    el.onclick = () => { el.classList.remove('show'); CH.store.markRead(n.id); location.hash = n.link || '#alerts'; };
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 7000);
  }

  /* bottom sheet: used for details, forms and document previews */
  let lastFocus = null;
  function openSheet(html, onReady) {
    const sheet = document.getElementById('sheet');
    const back = document.getElementById('sheetBackdrop');
    lastFocus = document.activeElement;
    sheet.innerHTML = '<div class="grab" aria-hidden="true"></div>' + html +
      '<button class="btn ghost full" data-close style="margin-top:16px">Close</button>';
    sheet.hidden = false; back.hidden = false;
    sheet.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeSheet));
    const first = sheet.querySelector('h2');
    if (first) { first.tabIndex = -1; first.focus(); }
    if (onReady) onReady(sheet);
  }
  function closeSheet() {
    document.getElementById('sheet').hidden = true;
    document.getElementById('sheetBackdrop').hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !document.getElementById('sheet').hidden) closeSheet(); });
  document.addEventListener('click', (e) => { if (e.target.id === 'sheetBackdrop') closeSheet(); });

  function head(title, sub) {
    return '<div class="vhead"><h1 tabindex="-1">' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>';
  }
  const sample = '<p class="sample-note">Sample data for testing. Not connected to university systems.</p>';

  return { esc, dayLabel, shortDate, daysUntil, ago, stamp, toast, openSheet, closeSheet, head, sample };
})();
