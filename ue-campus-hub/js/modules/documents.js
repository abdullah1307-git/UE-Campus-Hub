/* MODULE: Documents (owner: to be decided at team meeting)
   Goal: get common documents without email. Target T5 (hypothesis).
   Three kinds: instant (generated now), approval needed (becomes a request), physical (pickup or post). */
CH.modules.documents = (function () {
  const { esc } = CH.ui;
  const KINDS = {
    instant: ['Instant', 'Created right away. Valid with its verification code.'],
    approval: ['Needs approval', 'Checked and signed by an office. Tracked in Requests.'],
    physical: ['Pickup or post', 'A physical item. Tracked in Requests.']
  };
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>';

  function preview(title, code) {
    const u = CH.store.state.user;
    CH.ui.openSheet('<h2>' + esc(title) + '</h2><p class="muted" style="margin:0 0 12px">Ready. In the real app you would download it as a PDF.</p>' +
      '<div class="paper" aria-label="Sample document preview"><div class="wm" aria-hidden="true">SAMPLE</div><h4>' + esc(title) + '</h4>' +
      '<p>This confirms that <b>' + esc(u.name) + ' Example</b> ' + (/Payment/.test(title) ? 'has paid the fees for the current semester' : 'is enrolled in ' + esc(u.programme) + ' in the current semester') + '.</p>' +
      '<p>Issued ' + esc(CH.ui.stamp(new Date().toISOString())) + '.</p>' +
      '<div class="meta">Verification code: ' + esc(code) + '<br>Sample document from a student prototype. Not valid.</div></div>' +
      '<button class="btn brand full" id="dlBtn" style="margin-top:14px">Download PDF</button><p class="small muted" id="dlOut" role="status"></p>',
      (sheet) => sheet.querySelector('#dlBtn').addEventListener('click', () => {
        sheet.querySelector('#dlOut').textContent = 'Download is simulated in this prototype. The document is saved under "My documents".';
      }));
  }

  function render(el) {
    const s = CH.store.state;
    const byKind = (k) => s.documents.filter((d) => d.kind === k).map((d) =>
      '<li class="doc"><span class="ic">' + ICON + '</span><span><b>' + esc(d.title) + '</b><span>' + esc(d.desc) + '</span></span>' +
      '<button class="btn sm ' + (d.kind === 'instant' ? 'brand' : 'ghost') + '" data-d="' + esc(d.id) + '">' + (d.kind === 'instant' ? 'Get now' : 'Request') + '</button></li>').join('');

    el.innerHTML = CH.ui.head('Documents', 'Get common documents without writing an email.') +
      Object.keys(KINDS).map((k) => '<h2 class="kind">' + KINDS[k][0] + '</h2><p>' + KINDS[k][1] + '</p><ul class="list">' + byKind(k) + '</ul>').join('') +
      '<h2 class="sec">My documents <small>' + s.issued.length + '</small></h2>' +
      (s.issued.length
        ? '<ul class="list">' + s.issued.map((i) => '<li class="doc"><span class="ic">' + ICON + '</span><span><b>' + esc(i.title) + '</b><span>' + esc(CH.ui.stamp(i.at)) + ' · ' + esc(i.id) + '</span></span>' +
          '<button class="btn sm ghost" data-open="' + esc(i.id) + '">Open</button></li>').join('') + '</ul>'
        : '<div class="empty small">Documents you get appear here, ready to download again.</div>') + CH.ui.sample;

    el.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => {
      const d = s.documents.find((x) => x.id === b.dataset.d);
      if (d.kind === 'instant') { const item = CH.store.issueDocument(d.id); preview(d.title, item.id); }
      else CH.modules.requests.openNew(d.request, d.office);
    }));
    el.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
      const i = s.issued.find((x) => x.id === b.dataset.open); preview(i.title, i.id);
    }));
  }

  return { render, preview };
})();
