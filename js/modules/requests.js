/* MODULE: Requests (owner: to be decided at team meeting)
   Goal: every request shows where it stands and what happens next. Target T4.
   Status steps: Submitted, In review, Ready, Completed. */
CH.modules.requests = (function () {
  const { esc } = CH.ui;
  const STEPS = CH.store.STEPS;
  const TYPES = ['Student ID replacement', 'Payment confirmation', 'Exam registration issue', 'IT problem', 'Timetable question',
    'Letter for visa or residence permit', 'Confirmation for a landlord', 'Signed transcript by post', 'Room equipment problem'];
  const OFFICE = { 'Student ID replacement': 'Service center', 'Payment confirmation': 'Finance office', 'Exam registration issue': 'Exam office',
    'IT problem': 'IT support', 'Timetable question': 'Programme coordination', 'Letter for visa or residence permit': 'International office',
    'Confirmation for a landlord': 'Service center', 'Signed transcript by post': 'Exam office', 'Room equipment problem': 'Facilities' };

  function nextText(r) {
    const t = CH.data.sla[r.type] || 'a few working days';
    if (r.step === 0) return 'Next: the ' + r.office + ' reviews your request. This usually takes ' + t + '.';
    if (r.step === 1) return 'Next: the ' + r.office + ' is working on it. We will notify you when it is ready (usually ' + t + ' in total).';
    if (r.step === 2) return /ID|transcript/.test(r.type) ? 'Ready: collect it at the ' + r.office + ' and bring your ID.' : 'Ready: open the request to download your confirmation.';
    return 'Completed. Nothing more to do.';
  }
  function chip(r) {
    return ['<span class="chip wait">Submitted</span>', '<span class="chip wait">In review</span>', '<span class="chip ok">Ready</span>', '<span class="chip">Completed</span>'][r.step];
  }
  function steps(r) {
    return '<ol class="steps" aria-label="Progress: step ' + (r.step + 1) + ' of 4, ' + STEPS[r.step] + '">' +
      STEPS.map((s, i) => '<li class="' + (i < r.step ? 'done' : i === r.step ? 'now' : '') + '">' + s + '</li>').join('') + '</ol>';
  }

  function openDetail(r) {
    const log = STEPS.map((s, i) => {
      const entry = r.log.find((l) => l.step === i);
      return '<li class="' + (entry ? '' : 'future') + '"><b>' + s + '</b><time>' + (entry ? esc(CH.ui.stamp(entry.at)) : 'Not yet') + '</time></li>';
    }).join('');
    CH.ui.openSheet('<h2>' + esc(r.type) + '</h2><p class="muted" style="margin:0">' + esc(r.id) + ' · ' + esc(r.office) + '</p>' +
      steps(r) + '<p class="next" style="margin-top:12px"><b>Where it stands:</b> ' + esc(nextText(r)) + '</p>' +
      (r.details ? '<p class="small"><span class="muted">Your message:</span> ' + esc(r.details) + '</p>' : '') +
      '<ol class="timeline" aria-label="History">' + log + '</ol>' +
      (r.step === 2 && !/ID|transcript/.test(r.type) ? '<button class="btn brand full" id="dl">View confirmation</button>' : '') +
      '<a class="btn ghost full" href="#ask" data-close style="margin-top:8px">Question about this? Contact the ' + esc(r.office) + '</a>',
      (sheet) => {
        const dl = sheet.querySelector('#dl');
        if (dl) dl.addEventListener('click', () => { CH.ui.closeSheet(); CH.modules.documents.preview(r.type, r.id); });
      });
  }

  function openNew(type, office) {
    CH.ui.openSheet('<h2>New request</h2><p class="muted" style="margin:0 0 14px">You will see its status here and get an alert at every step.</p>' +
      '<form id="newReq" novalidate>' +
      '<label class="f">What do you need?<select class="in" id="rType">' + TYPES.map((t) => '<option' + (t === type ? ' selected' : '') + '>' + esc(t) + '</option>').join('') + '</select></label>' +
      '<p class="small muted" id="rOffice" style="margin:-6px 0 14px"></p>' +
      '<label class="f">Details (optional)<textarea class="in" id="rDetails" placeholder="For example: lost it on Monday, need it for the library."></textarea></label>' +
      '<button class="btn brand full" type="submit">Send request</button></form>',
      (sheet) => {
        const sel = sheet.querySelector('#rType'), info = sheet.querySelector('#rOffice');
        const upd = () => { info.textContent = 'Goes directly to: ' + (OFFICE[sel.value] || office || 'Service center') + '. Usual time: ' + (CH.data.sla[sel.value] || 'a few working days') + '.'; };
        sel.addEventListener('change', upd); upd();
        sheet.querySelector('#newReq').addEventListener('submit', (e) => {
          e.preventDefault();
          const r = CH.store.addRequest(sel.value, OFFICE[sel.value] || office || 'Service center', sheet.querySelector('#rDetails').value.trim());
          CH.ui.closeSheet();
          location.hash = '#requests';
          CH.ui.toast({ title: 'Request sent', body: r.type + ' (' + r.id + ') is now with the ' + r.office + '.', link: '#requests', id: '' });
        });
      });
  }

  function render(el) {
    const reqs = CH.store.state.requests;
    const open = reqs.filter((r) => r.step < 3), done = reqs.filter((r) => r.step === 3);
    const card = (r) => '<li><button class="req" data-r="' + esc(r.id) + '"><span class="spread"><b>' + esc(r.type) + '</b>' + chip(r) + '</span>' +
      '<span class="small muted">' + esc(r.id) + ' · ' + esc(r.office) + '</span>' + steps(r) + '<span class="next">' + esc(nextText(r)) + '</span></button></li>';

    el.innerHTML = CH.ui.head('My requests', open.length + ' open') +
      '<button class="btn brand full" id="newBtn" style="margin:8px 0 14px">+ New request</button>' +
      (open.length ? '<ul class="list">' + open.map(card).join('') + '</ul>' : '<div class="empty">No open requests.</div>') +
      (done.length ? '<h2 class="sec">Completed</h2><ul class="list">' + done.map(card).join('') + '</ul>' : '') + CH.ui.sample;

    el.querySelector('#newBtn').addEventListener('click', () => openNew());
    el.querySelectorAll('[data-r]').forEach((b) => b.addEventListener('click', () => openDetail(reqs.find((r) => r.id === b.dataset.r))));
  }

  return { render, openNew, nextText };
})();
