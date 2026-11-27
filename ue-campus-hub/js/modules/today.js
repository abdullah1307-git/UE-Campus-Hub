/* MODULE: Today (owner: to be decided at team meeting)
   Goal: answer the morning question in one glance. Targets T1 and T6.
   Shows classes as a departure board, highlights changes, lists deadlines. */
CH.modules = CH.modules || {};

CH.modules.today = (function () {
  const { esc } = CH.ui;
  let showDay = 0;

  function classRow(c) {
    const status = c.status === 'moved' ? '<span class="chip change">Room changed</span>'
      : c.status === 'cancelled' ? '<span class="chip bad">Cancelled</span>'
      : '<span class="chip ok">On schedule</span>';
    const roomText = c.status === 'moved'
      ? '<span class="old"><span class="sr">was </span>' + esc(c.oldRoom) + '</span>' + esc(c.room)
      : esc(c.room);
    const room = c.status === 'cancelled' ? roomText
      : '<button class="roomlink" data-room="' + esc(c.room) + '" aria-label="Room ' + esc(c.room) + ', show on map">' + roomText + '</button>';
    const cls = c.status === 'moved' ? 'changed' : c.status === 'cancelled' ? 'cancelled changed' : '';
    return '<li class="dep ' + cls + '">' +
      '<div class="t">' + esc(c.start) + '<small>to ' + esc(c.end) + '</small></div>' +
      '<div class="c"><b>' + esc(c.course) + '</b><span>' + esc(c.lecturer) + '</span></div>' +
      '<div class="room"><small>Room</small>' + room + '</div>' +
      '<div class="note">' + status + (c.note ? ' <span class="muted">' + esc(c.note) + '</span>' : '') + '</div>' +
      '</li>';
  }

  function render(el) {
    const s = CH.store.state;
    const label = CH.ui.dayLabel(0);
    const changes = s.classes.filter((c) => c.status !== 'ok' && c.day <= 1);
    const list = showDay === 'week' ? s.classes.filter((c) => c.day >= 0 && c.day < 7) : s.classes.filter((c) => c.day === showDay);
    const openReq = s.requests.filter((r) => r.step < 2).length;

    const alert = changes.length
      ? '<button class="alertbar" data-goto="alerts"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20L12 3Zm0 6v5m0 3v.5"/></svg><span><b>' +
        changes.length + (changes.length === 1 ? ' change' : ' changes') + ' today and tomorrow</b><span class="small">' +
        changes.map((c) => esc((c.day === 0 ? 'Today ' : 'Tomorrow ') + c.start + ' ' + c.course + ': ' + (c.status === 'cancelled' ? 'cancelled' : 'now in ' + c.room))).join('<br>') +
        '</span></span></button>'
      : '<div class="card" style="margin-top:12px"><b>No changes.</b> <span class="muted">Everything runs as planned.</span></div>';

    const deadlines = s.deadlines.slice().sort((a, b) => a.date.localeCompare(b.date)).map((d) => {
      const sd = CH.ui.shortDate(d.date), left = CH.ui.daysUntil(d.date);
      return '<li class="card deadline"><div class="date">' + sd.d + '<small>' + sd.m + '</small></div><div><b>' + esc(d.title) + '</b><div class="small muted">' +
        esc(d.course) + ' · ' + (left === 0 ? 'today' : left === 1 ? 'tomorrow' : 'in ' + left + ' days') + '</div></div></li>';
    }).join('');

    el.innerHTML = CH.ui.head('Good morning, ' + s.user.name, label.long) + alert +
      '<div class="seg daytabs" role="group" aria-label="Choose day">' +
      '<button aria-pressed="' + (showDay === 0) + '" data-day="0">Today</button>' +
      '<button aria-pressed="' + (showDay === 1) + '" data-day="1">Tomorrow, ' + esc(CH.ui.dayLabel(1).long.split(', ')[0]) + '</button>' +
      '<button aria-pressed="' + (showDay === 'week') + '" data-day="week">Next 7 days</button></div>' +
      (showDay === 'week'
        ? [0, 1, 2, 3, 4, 5, 6].map((d) => { const day = list.filter((c) => c.day === d); return day.length ? '<h3 class="dayhead">' + esc(CH.ui.dayLabel(d).name === CH.ui.dayLabel(d).long.split(', ')[0] ? CH.ui.dayLabel(d).long : CH.ui.dayLabel(d).name + ', ' + CH.ui.dayLabel(d).long) + '</h3><ul class="board">' + day.map(classRow).join('') + '</ul>' : ''; }).join('')
        : list.length ? '<ul class="board" aria-label="Classes">' + list.map(classRow).join('') + '</ul>' : '<div class="empty">No classes on this day.</div>') +
      '<h2 class="sec">Coming up</h2><ul class="list">' + deadlines + '</ul>' +
      '<h2 class="sec">Need something?</h2>' +
      '<div class="row" style="flex-wrap:wrap"><a class="btn ghost sm" href="#ask">Who to ask</a>' +
      '<a class="btn ghost sm" href="#requests">My requests' + (openReq ? ' (' + openReq + ' open)' : '') + '</a>' +
      '<a class="btn ghost sm" href="#documents">Get a document</a>' +
      '<a class="btn ghost sm" href="#exams">Exams</a><a class="btn ghost sm" href="#fees">Fees</a><a class="btn ghost sm" href="#id">Student ID</a><a class="btn ghost sm" href="#maps">Campus map</a></div>' + CH.ui.sample;

    el.querySelectorAll('[data-day]').forEach((b) => b.addEventListener('click', () => { showDay = b.dataset.day === 'week' ? 'week' : Number(b.dataset.day); render(el); }));
    el.querySelectorAll('[data-room]').forEach((b) => b.addEventListener('click', () => CH.modules.maps.showRoom(b.dataset.room)));
    el.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => { location.hash = '#' + b.dataset.goto; }));
  }

  return { render, setDay(d) { showDay = d; } };
})();
