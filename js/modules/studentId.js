/* MODULE: Digital Student ID (owner: to be decided at team meeting)
   Goal: the student ID is always on the phone, and losing the plastic card is one tap
   to report instead of a long wait (F4: P2 waited long for a replacement ID).
   Safety: this is a prototype. The card always shows SAMPLE, the code is a decorative
   pattern that cannot be scanned, and it is never valid as a real ID. */
CH.modules.id = (function () {
  const { esc } = CH.ui;
  let clock = null;

  // Decorative, non-scannable pattern built from the card number (not a real QR code).
  function pattern(seed) {
    let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const n = 21, s = 6; let cells = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const corner = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      let on;
      if (corner) { const cx = x > 13 ? x - 14 : x, cy = y > 13 ? y - 14 : y; on = cx === 0 || cy === 0 || cx === 6 || cy === 6 || (cx > 1 && cx < 5 && cy > 1 && cy < 5); }
      else { h = (h * 1103515245 + 12345) >>> 0; on = (h >>> 16) % 2 === 0; }
      if (on) cells += '<rect x="' + x * s + '" y="' + y * s + '" width="' + s + '" height="' + s + '"/>';
    }
    return '<svg class="code" viewBox="0 0 ' + n * s + ' ' + n * s + '" role="img" aria-label="Sample pattern, not a scannable code">' + cells + '</svg>';
  }

  function render(el) {
    const c = CH.store.state.card;
    const until = CH.ui.shortDate(c.validUntil);
    const blocked = c.status === 'blocked';
    clearInterval(clock);

    el.innerHTML = CH.ui.head('Student ID', blocked ? 'This card is blocked. A replacement is on the way.' : 'Show this screen when asked for your student ID.') +
      '<div class="idcard ' + (blocked ? 'blocked' : '') + '">' +
        '<div class="idwm" aria-hidden="true">SAMPLE · PROTOTYPE</div>' +
        '<div class="idtop"><span class="logo" aria-hidden="true">UE</span><span>UE Campus Hub<small>Student ID, prototype</small></span></div>' +
        '<div class="idbody"><div class="avatar" aria-hidden="true">' + esc(c.fullName.split(' ').map((w) => w[0]).join('')) + '</div>' +
          '<div><b class="idname">' + esc(c.fullName) + '</b><span>' + esc(c.programme) + '</span><span>Campus ' + esc(c.campus) + '</span></div></div>' +
        '<dl class="idmeta"><div><dt>Student no.</dt><dd>' + esc(c.number) + '</dd></div><div><dt>Valid until</dt><dd>' + until.d + ' ' + until.m + '</dd></div>' +
          '<div><dt>Status</dt><dd>' + (blocked ? 'Blocked' : 'Active') + '</dd></div></dl>' +
        '<div class="idlive"><span class="pulse" aria-hidden="true"></span><span id="idClock">--:--:--</span><span class="small">Live time shows the screen is not a photo</span></div>' +
        pattern(c.number) +
      '</div>' +
      '<p class="sample-note" style="margin-top:10px">Not a valid ID. Sample card in a student prototype by Team 2; the pattern cannot be scanned.</p>' +
      '<h2 class="sec">Card actions</h2><div class="grid2">' +
        '<button class="btn ghost" id="walletBtn">Add to phone wallet</button>' +
        (blocked ? '<a class="btn ghost" href="#requests">Track replacement</a>' : '<button class="btn ghost" id="lostBtn">Report card lost</button>') +
        '<a class="btn ghost" href="#documents">Enrollment certificate</a>' +
        '<a class="btn ghost" href="#maps">Where to collect a card</a>' +
      '</div><p class="small muted" id="idOut" role="status"></p>' + CH.ui.sample;

    const tick = () => { const t = el.querySelector('#idClock'); if (!t) { clearInterval(clock); return; } t.textContent = new Date().toLocaleTimeString('en-GB'); };
    tick(); clock = setInterval(tick, 1000);

    el.querySelector('#walletBtn').addEventListener('click', () => {
      el.querySelector('#idOut').textContent = 'Adding to Apple or Google Wallet is simulated in this prototype.';
    });
    const lost = el.querySelector('#lostBtn');
    if (lost) lost.addEventListener('click', () => {
      CH.ui.openSheet('<h2>Report card lost?</h2><p>Your plastic card is blocked right away so nobody else can use it. ' +
        'A replacement request goes to the service center, and this digital ID keeps working in the meantime.</p>' +
        '<button class="btn brand full" id="confirmLost">Block card and request a new one</button>',
        (sheet) => sheet.querySelector('#confirmLost').addEventListener('click', () => {
          CH.store.reportCardLost();
          CH.ui.closeSheet();
          CH.ui.toast({ title: 'Card blocked', body: 'Replacement requested. Track it under Requests.', link: '#requests', id: '' });
        }));
    });
  }

  return { render };
})();
