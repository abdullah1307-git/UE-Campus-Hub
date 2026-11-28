/* MODULE: Settings (owner: to be decided at team meeting)
   Goal: people choose where alerts reach them (F1: P2 says nobody checks Outlook daily),
   their home campus, and a larger text size. Also holds the test mode switch. */
CH.modules.settings = (function () {
  const { esc } = CH.ui;

  function toggle(key, label, hint, on) {
    return '<li class="card spread"><label for="set-' + key + '"><b>' + esc(label) + '</b><span class="small muted" style="display:block">' + esc(hint) + '</span></label>' +
      '<input type="checkbox" class="switch" id="set-' + key + '" data-set="' + key + '"' + (on ? ' checked' : '') + '></li>';
  }

  function render(el) {
    const s = CH.store.state, st = s.settings;
    el.innerHTML = CH.ui.head('Settings') +
      '<h2 class="sec">Where alerts reach you</h2><ul class="list">' +
      toggle('push', 'Push notification', 'On your phone, right when something changes', st.push) +
      toggle('teams', 'Microsoft Teams message', 'In your Teams chat', st.teams) +
      toggle('email', 'Email', 'To your university Outlook inbox', st.email) + '</ul>' +
      '<label class="f" style="margin-top:14px">Morning summary<select class="in" id="summary">' +
      ['Off', '06:30', '07:00', '07:30', '08:00'].map((t) => '<option' + (t === st.summary ? ' selected' : '') + '>' + t + '</option>').join('') + '</select></label>' +
      '<h2 class="sec">Campus and display</h2>' +
      '<label class="f">Home campus<select class="in" id="campus">' + s.campuses.map((c) => '<option value="' + esc(c.id) + '"' + (c.id === s.user.campus ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('') + '</select></label>' +
      '<label class="f">Language<select class="in" id="lang"><option>English</option><option disabled>Deutsch (planned)</option></select></label>' +
      '<ul class="list">' + toggle('largeText', 'Larger text', 'Makes all text about 12% bigger', st.largeText) + '</ul>' +
      '<h2 class="sec">Account</h2><div class="card spread"><span><b>Lena Example</b><span class="small muted" style="display:block">Signed in with ' + esc((s.session && s.session.via) || 'email') + '</span></span><button class="btn ghost sm" id="signOut">Sign out</button></div>' +
      '<h2 class="sec">Usability testing</h2><button class="btn ghost full" data-test-toggle>Test mode on or off</button>' +
      '<p class="sample-note">Student prototype by Team 2 for GUI Design and Web Optimization. Not an official University of Europe app.</p>';

    el.querySelectorAll('[data-set]').forEach((i) => i.addEventListener('change', () => CH.store.setSetting(i.dataset.set, i.checked)));
    el.querySelector('#summary').addEventListener('change', (e) => CH.store.setSetting('summary', e.target.value));
    el.querySelector('#campus').addEventListener('change', (e) => CH.store.setCampus(e.target.value));
    el.querySelector('#signOut').addEventListener('click', () => CH.store.signOut());
    el.querySelectorAll('[data-test-toggle]').forEach((b) => b.addEventListener('click', () => CH.app.toggleTest()));
  }

  return { render };
})();
