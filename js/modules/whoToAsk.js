/* MODULE: Who to ask (owner: to be decided at team meeting)
   Goal: find the right office for a problem in under a minute. Target T3.
   Topics are written as the student's problem, not the office name. */
CH.modules.ask = (function () {
  const { esc } = CH.ui;
  let query = '';

  function match(t, q) {
    if (!q) return true;
    const hay = (t.q + ' ' + t.keys + ' ' + t.office).toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
  }

  function openTopic(t) {
    const contact = [
      t.chat ? '<button class="btn ghost" data-act="chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>Chat</button>' : '',
      '<button class="btn ghost" data-act="call"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>Call</button>',
      '<button class="btn ghost" data-act="email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>Email</button>'
    ].join('');
    CH.ui.openSheet(
      '<h2>' + esc(t.q) + '</h2><p class="muted" style="margin:0">This is handled by:</p>' +
      '<div class="office"><h3>' + esc(t.office) + '</h3><span class="small muted">' + esc(t.handles) + '</span>' +
      '<dl class="kv"><dt>Where</dt><dd>' + esc(t.where) + '</dd><dt>Open</dt><dd>' + esc(t.hours) + '</dd><dt>Reply time</dt><dd>' + esc(t.reply) + '</dd></dl>' +
      '<div class="contact-row" style="grid-template-columns:repeat(' + (t.chat ? 3 : 2) + ',1fr)">' + contact + '</div>' +
      '<p class="small muted" id="contactOut" role="status" style="margin:10px 0 0"></p></div>' +
      '<button class="btn ghost full" data-act="map" style="margin-top:12px">Show on campus map</button>' +
      (t.request ? '<button class="btn brand full" data-act="request" style="margin-top:14px">Start a request: ' + esc(t.request) + '</button>' : '') +
      (t.doc ? '<a class="btn ghost full" href="#documents" data-close style="margin-top:8px">Get it now in Documents</a>' : '') +
      '<p class="sample-note">Sample contact details.</p>',
      (sheet) => {
        const out = sheet.querySelector('#contactOut');
        sheet.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
          const a = b.dataset.act;
          if (a === 'chat') out.textContent = 'Chat would open with the ' + t.office + ' (not built in this prototype).';
          if (a === 'call') out.textContent = 'Phone: ' + t.phone;
          if (a === 'email') out.textContent = 'Email: ' + t.email;
          if (a === 'map') {
            const m = t.where.match(/Building ([A-C])(?:, (ground|1st|2nd) floor)?/);
            const floor = !m || !m[2] || m[2] === 'ground' ? 0 : m[2] === '1st' ? 1 : 2;
            CH.ui.closeSheet(); CH.modules.maps.showPlace(m ? m[1] : 'A', floor, t.office);
          }
          if (a === 'request') { CH.ui.closeSheet(); CH.modules.requests.openNew(t.request, t.office); }
        }));
      });
  }

  function render(el) {
    const topics = CH.store.state.topics;
    el.innerHTML = CH.ui.head('Who to ask', 'Pick your problem. We show who handles it and how to reach them.') +
      '<div class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>' +
      '<label class="sr" for="askQ">Search topics</label><input class="in" id="askQ" type="search" placeholder="Try: student ID, payment, exam, Wi-Fi" value="' + esc(query) + '" autocomplete="off"></div>' +
      '<ul class="list" id="topicList" style="margin-top:10px"></ul>' + CH.ui.sample;

    const listEl = el.querySelector('#topicList');
    const draw = () => {
      const hits = topics.filter((t) => match(t, query));
      listEl.innerHTML = hits.length
        ? hits.map((t) => '<li><button class="topic" data-t="' + esc(t.id) + '"><span><b>' + esc(t.q) + '</b><span>' + esc(t.office) + '</span></span>' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button></li>').join('')
        : '<li class="empty">No topic found. Ask the <a href="#" data-t="id">service center</a>; they route every question.</li>';
      listEl.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openTopic(topics.find((t) => t.id === b.dataset.t)); }));
    };
    const input = el.querySelector('#askQ');
    input.addEventListener('input', () => { query = input.value; draw(); });
    draw();
  }

  return { render };
})();
