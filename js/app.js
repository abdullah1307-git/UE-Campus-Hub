/* UE Campus Hub app shell: routing, sidebar (laptop) and bottom tabs (phone),
   the alerts badge, test mode and the facilitator panel. Owner: Yuriy Rizoboyev (layout and design system). */
(function () {
  const I = {
    today: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    alerts: '<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2Zm4 4h4"/>',
    ask: '<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5M12 16.5v.5"/>',
    requests: '<path d="M5 6h14M5 12h14M5 18h9"/><circle cx="19" cy="18" r="2"/>',
    documents: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M14 10h4M14 13h3"/>',
    maps: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/>',
    exams: '<path d="M8 3h8l3 3v15H5V3h3"/><path d="M9 12l2 2 4-4M9 18h6"/>',
    fees: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'
  };
  const ROUTES = [
    { id: 'today', label: 'Today', group: 'Daily' }, { id: 'alerts', label: 'Alerts', group: 'Daily' }, { id: 'exams', label: 'Exams', group: 'Daily' },
    { id: 'ask', label: 'Who to ask', group: 'Get help' }, { id: 'requests', label: 'Requests', group: 'Get help' },
    { id: 'documents', label: 'Documents', group: 'Get help' }, { id: 'fees', label: 'Fees', group: 'Get help' },
    { id: 'id', label: 'Student ID', group: 'Campus' }, { id: 'maps', label: 'Campus maps', group: 'Campus' },
    { id: 'settings', label: 'Settings', group: '' }
  ];
  const TABS = ['today', 'exams', 'ask', 'id', 'more'];
  const MORE = ['requests', 'documents', 'fees', 'maps', 'alerts', 'settings'];
  const icon = (k) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[k] + '</svg>';
  const view = document.getElementById('view');

  /* "More" screen for phones: the sections that do not fit in the bottom tabs */
  CH.modules.more = {
    render(el) {
      el.innerHTML = CH.ui.head('More') + '<ul class="list">' +
        MORE.map((k) => { const r = ROUTES.find((x) => x.id === k);
          return '<li><a class="topic" href="#' + k + '"><span class="row">' + icon(k) + '<b>' + r.label + '</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></a></li>'; }).join('') +
        '</ul>' +
        '<p class="sample-note">Student prototype by Team 2 for GUI Design and Web Optimization. Not an official University of Europe app.</p>';
    }
  };

  let lastGroup = null;
  document.getElementById('sideNav').innerHTML = ROUTES.map((r) => {
    const head = r.group !== lastGroup ? (r.group ? '<span class="navgroup">' + r.group + '</span>' : '<span class="navgroup sep"></span>') : '';
    lastGroup = r.group;
    return head + '<a href="#' + r.id + '" data-tab="' + r.id + '">' + icon(r.id) + '<span>' + r.label + '</span><span class="count" data-count="' + r.id + '"></span></a>';
  }).join('');
  document.getElementById('tabNav').innerHTML = TABS.map((k) => {
    const label = k === 'more' ? 'More' : k === 'id' ? 'ID' : ROUTES.find((x) => x.id === k).label;
    return '<a href="#' + k + '" data-tab="' + k + '">' + icon(k) + label + '</a>';
  }).join('');

  function current() {
    const h = location.hash.replace('#', '');
    return CH.modules[h] && (ROUTES.some((r) => r.id === h) || h === 'more') ? h : 'today';
  }

  const shell = document.querySelector('.shell');
  const loginEl = document.getElementById('login');
  function render(focus) {
    if (!CH.store.state.session) {
      shell.hidden = true; loginEl.hidden = false; CH.ui.closeSheet();
      document.title = 'Sign in · UE Campus Hub prototype';
      if (!loginEl.dataset.on) { loginEl.dataset.on = '1'; CH.modules.login.render(loginEl, () => { loginEl.dataset.on = ''; if (location.hash !== '#today') location.hash = '#today'; else render(true); }); }
      return;
    }
    shell.hidden = false; loginEl.hidden = true; loginEl.innerHTML = ''; loginEl.dataset.on = '';
    const route = current();
    CH.modules[route].render(view);
    const inMore = MORE.concat('more').includes(route);
    document.body.classList.toggle('large', !!CH.store.state.settings.largeText);
    document.querySelectorAll('[data-tab]').forEach((a) => {
      const on = a.dataset.tab === route || (a.closest('#tabNav') && a.dataset.tab === 'more' && inMore);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    const n = CH.store.unreadCount();
    const badge = document.getElementById('bellBadge');
    badge.hidden = !n; badge.textContent = n;
    document.getElementById('bellBtn').setAttribute('aria-label', 'Alerts' + (n ? ', ' + n + ' unread' : ''));
    const side = document.querySelector('[data-count="alerts"]'); side.textContent = n || '';
    const r = ROUTES.find((x) => x.id === route);
    document.getElementById('topTitle').textContent = r ? r.label : 'More';
    document.title = (r ? r.label : 'More') + ' · UE Campus Hub prototype';
    if (focus) { window.scrollTo(0, 0); view.scrollTop = 0; const h1 = view.querySelector('h1'); if (h1) h1.focus({ preventScroll: true }); }
  }
  CH.app = { render, toggleTest: () => toggleTest() };

  window.addEventListener('hashchange', () => { CH.ui.closeSheet(); render(true); });
  CH.store.subscribe(() => render(false));
  document.getElementById('bellBtn').addEventListener('click', () => { location.hash = '#alerts'; });

  /* ---- test mode and facilitator panel ---- */
  const panel = document.getElementById('facilitator');
  function setTest(on) {
    panel.hidden = !on;
    document.body.classList.toggle('testing', on);
    try { localStorage.setItem('uecampushub-test', on ? '1' : '0'); } catch (e) { /* ignore */ }
  }
  function toggleTest() { setTest(panel.hidden); }
  document.querySelectorAll('[data-test-toggle]').forEach((b) => b.addEventListener('click', toggleTest));
  try { if (localStorage.getItem('uecampushub-test') === '1') setTest(true); } catch (e) { /* ignore */ }

  document.getElementById('fxChange').addEventListener('click', () => {
    const c = CH.store.state.classes.find((x) => x.id === 'c3');
    if (c.status === 'cancelled') { CH.ui.toast({ title: 'Already cancelled', body: 'Reset the sample data to run it again.', link: '#today' }); return; }
    CH.store.cancelClass('c3', 'Lecturer is ill. Material is on Teams.');
    CH.modules.today.setDay(0);
    CH.store.notify({ type: 'change', title: 'Class cancelled today', body: 'Data Visualisation at 14:00 in A 2.01 is cancelled. Material is on Teams.', link: '#today', dayTarget: 0 });
  });
  document.getElementById('fxAdvance').addEventListener('click', () => {
    const r = CH.store.state.requests.find((x) => x.step < 3);
    if (!r) return;
    const after = CH.store.advanceRequest(r.id);
    CH.store.notify({ type: 'request', title: after.type + ': ' + CH.store.STEPS[after.step], body: CH.modules.requests.nextText(after), link: '#requests' });
  });
  document.getElementById('fxReset').addEventListener('click', () => {
    CH.store.reset(); CH.modules.today.setDay(0); location.hash = '#today'; render(true);
  });

  /* ---- installable web app: offline cache when hosted (e.g. GitHub Pages) ---- */
  try {
    if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window.self) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  } catch (e) { /* not available inside a sandboxed preview */ }

  render(false);
})();
