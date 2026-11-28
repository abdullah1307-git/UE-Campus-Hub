/* MODULE: Exams and grades (owner: to be decided at team meeting)
   Goal: know which exams are coming, whether you are registered before the deadline,
   and see your grades, without emailing the exam office (F3: P3 on slow exam office replies;
   R-1051 is an open registration problem). Target T10. */
CH.modules.exams = (function () {
  const { esc } = CH.ui;
  let tab = 'upcoming';

  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const when = (offset) => { const d = CH.data.day(offset); return { d: d.getDate(), m: MON[d.getMonth()], wd: WD[d.getDay()] }; };

  function upcoming(s) {
    const left = CH.ui.daysUntil(s.examRegCloses);
    const close = CH.ui.shortDate(s.examRegCloses);
    const open = left >= 0;
    const missing = s.exams.filter((e) => !e.registered).length;
    const banner = '<div class="' + (missing && open ? 'alertbar static' : 'card') + '" style="margin:6px 0 14px">' +
      '<span><b>Registration ' + (open ? 'closes ' + close.d + ' ' + close.m + ' (in ' + left + ' days)' : 'is closed') + '</b>' +
      '<span class="small">' + (missing ? missing + ' of your exams ' + (missing === 1 ? 'is' : 'are') + ' not registered yet.' : 'You are registered for all your exams.') + '</span></span></div>';

    const rows = s.exams.slice().sort((a, b) => a.day - b.day).map((e) => {
      const w = when(e.day);
      const req = e.issue ? s.requests.find((r) => r.id === e.issue) : null;
      return '<li class="exam"><div class="date">' + w.d + '<small>' + w.m + '</small></div>' +
        '<div><b>' + esc(e.course) + '</b><span class="small muted">' + esc(e.kind) + ' · ' + w.wd + ' ' + esc(e.time) + ' · ' + esc(e.duration) +
        (e.room !== 'Online' ? ' · <button class="roomlink" data-room="' + esc(e.room) + '">Room ' + esc(e.room) + '</button>' : '') + '</span>' +
        '<div class="row" style="margin-top:6px;flex-wrap:wrap">' + (e.registered ? '<span class="chip ok">Registered</span>' : '<span class="chip change">Not registered</span>') +
        (req && req.step < 3 ? ' <a class="chip wait" href="#requests">Problem reported: ' + esc(req.id) + ', ' + CH.store.STEPS[req.step].toLowerCase() + '</a>' : '') + '</div></div>' +
        (open ? '<button class="btn sm ' + (e.registered ? 'ghost' : 'brand') + '" data-reg="' + esc(e.id) + '">' + (e.registered ? 'Withdraw' : 'Register') + '</button>' : '') + '</li>';
    }).join('');

    return banner + '<ul class="list">' + rows + '</ul>' +
      '<div class="row" style="margin-top:14px;flex-wrap:wrap"><button class="btn ghost sm" id="examHelp">Problem with registration?</button>' +
      '<a class="btn ghost sm" href="#documents">Transcript of records</a></div>';
  }

  function grades(s) {
    const ects = s.results.reduce((t, r) => t + r.ects, 0);
    const avg = s.results.reduce((t, r) => t + r.grade * r.ects, 0) / ects;
    return '<div class="stats"><div class="stat"><span>Average (weighted by ECTS)</span><b>' + avg.toFixed(2) + '</b></div>' +
      '<div class="stat"><span>ECTS in this list</span><b>' + ects + '</b></div></div>' +
      '<p class="small muted" style="margin:8px 0 12px">German scale: 1.0 is the best grade, 4.0 is the lowest pass.</p>' +
      '<table class="grades"><thead><tr><th scope="col">Course</th><th scope="col">Grade</th><th scope="col">ECTS</th></tr></thead><tbody>' +
      s.results.map((r) => '<tr><td>' + esc(r.course) + '<span class="small muted">' + esc(r.term) + '</span></td><td class="num">' + r.grade.toFixed(1) + '</td><td class="num">' + r.ects + '</td></tr>').join('') +
      '</tbody></table>';
  }

  function render(el) {
    const s = CH.store.state;
    el.innerHTML = CH.ui.head('Exams', 'Winter semester exam period') +
      '<div class="seg" role="group" aria-label="Exams view"><button data-t="upcoming" aria-pressed="' + (tab === 'upcoming') + '">Upcoming and registration</button>' +
      '<button data-t="grades" aria-pressed="' + (tab === 'grades') + '">Grades</button></div>' +
      (tab === 'upcoming' ? upcoming(s) : grades(s)) + CH.ui.sample;

    el.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.t; render(el); }));
    el.querySelectorAll('[data-room]').forEach((b) => b.addEventListener('click', () => CH.modules.maps.showRoom(b.dataset.room)));
    el.querySelectorAll('[data-reg]').forEach((b) => b.addEventListener('click', () => {
      const e = s.exams.find((x) => x.id === b.dataset.reg);
      const w = when(e.day);
      CH.ui.openSheet('<h2>' + (e.registered ? 'Withdraw from' : 'Register for') + ' this exam?</h2>' +
        '<p><b>' + esc(e.course) + '</b><br>' + esc(e.kind) + ', ' + w.wd + ' ' + w.d + ' ' + w.m + ' at ' + esc(e.time) + '</p>' +
        '<p class="small muted">You can change this until registration closes. The exam office gets the change at once.</p>' +
        '<button class="btn brand full" id="confirmReg">' + (e.registered ? 'Withdraw' : 'Register') + '</button>',
        (sheet) => sheet.querySelector('#confirmReg').addEventListener('click', () => {
          const after = CH.store.toggleExam(e.id);
          CH.ui.closeSheet();
          CH.ui.toast({ title: after.registered ? 'Registered' : 'Withdrawn', body: after.course + ': ' + (after.registered ? 'you are registered.' : 'you are no longer registered.'), link: '#exams', id: '' });
        }));
    }));
    const help = el.querySelector('#examHelp');
    if (help) help.addEventListener('click', () => CH.modules.requests.openNew('Exam registration issue', 'Exam office'));
  }

  return { render };
})();
