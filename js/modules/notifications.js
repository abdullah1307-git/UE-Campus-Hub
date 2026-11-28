/* MODULE: Notifications (owner: to be decided at team meeting)
   Goal: changes come to the user, not the other way round. Target T2.
   Lists all alerts, filter by type, tap to open the related screen. */
CH.modules.alerts = (function () {
  const { esc } = CH.ui;
  let filter = 'all';
  const LABELS = { all: 'All', change: 'Class changes', request: 'Requests', deadline: 'Deadlines' };

  function render(el) {
    const s = CH.store.state;
    const items = s.notifications.filter((n) => filter === 'all' || n.type === filter);
    const unread = CH.store.unreadCount();

    el.innerHTML = CH.ui.head('Alerts', unread ? unread + ' unread' : 'You are up to date') +
      '<div class="seg" role="group" aria-label="Filter alerts">' +
      Object.keys(LABELS).map((k) => '<button data-f="' + k + '" aria-pressed="' + (filter === k) + '">' + LABELS[k] + '</button>').join('') +
      '</div>' +
      (unread ? '<div class="spread" style="margin:4px 0 10px"><span class="small muted">Newest first</span><button class="btn ghost sm" id="allRead">Mark all as read</button></div>' : '') +
      (items.length
        ? '<ul class="list">' + items.map((n) =>
          '<li><button class="note-item ' + (n.read ? '' : 'unread') + '" data-id="' + esc(n.id) + '"><span class="dot" aria-hidden="true"></span><span>' +
          '<b>' + (n.read ? '' : '<span class="sr">Unread: </span>') + esc(n.title) + '</b><p>' + esc(n.body) + '</p><time>' + esc(CH.ui.ago(n.time)) + '</time></span></button></li>').join('') + '</ul>'
        : '<div class="empty">No alerts of this type.</div>') +
      '<h2 class="sec">How you get alerts</h2><div class="card small">Class changes and request updates appear here and as a push notification on your phone. ' +
      'You no longer need to check Outlook for them.</div>' + CH.ui.sample;

    el.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; render(el); }));
    const all = el.querySelector('#allRead');
    if (all) all.addEventListener('click', () => CH.store.markAllRead());
    el.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => {
      const n = s.notifications.find((x) => x.id === b.dataset.id);
      CH.store.markRead(n.id);
      if (n.dayTarget != null && CH.modules.today.setDay) CH.modules.today.setDay(n.dayTarget);
      location.hash = n.link || '#today';
    }));
  }

  return { render };
})();
