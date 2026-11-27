/* MODULE: Campus maps (owner: to be decided at team meeting)
   Goal: find any room or office on any UE campus, and get directions there.
   Supports new and international students (A3) and the "where" answer in Who to ask.
   Campus addresses are real; building layouts, rooms and places are sample data. */
CH.modules.maps = (function () {
  const { esc } = CH.ui;
  let campusId = null;
  let focus = null; // { building, floor, label }

  // "C 0.08" -> building C, ground floor, room 08
  function parseRoom(q) {
    const m = String(q).trim().toUpperCase().match(/^([A-Z])\s*(\d)\.(\d{1,2})$/);
    return m ? { building: m[1], floor: Number(m[2]), label: m[1] + ' ' + m[2] + '.' + m[3].padStart(2, '0') } : null;
  }
  const floorName = (f) => (f === 0 ? 'ground floor' : f === 1 ? '1st floor' : f === 2 ? '2nd floor' : f + 'th floor');
  const directions = (c) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address);

  function drawMap(c) {
    const b = c.buildings.map((x) => {
      const on = focus && focus.building === x.id;
      return '<g class="bld' + (on ? ' on' : '') + '"><rect x="' + x.x + '" y="' + x.y + '" width="' + x.w + '" height="' + x.h + '" rx="6"/>' +
        '<text x="' + (x.x + x.w / 2) + '" y="' + (x.y + x.h / 2 + 5) + '" text-anchor="middle">' + esc(x.id.length === 1 && c.buildings.length > 1 ? x.id : x.name.split(',')[0]) + '</text>' +
        (on ? '<g class="pin" transform="translate(' + (x.x + x.w / 2) + ',' + (x.y + 14) + ')"><path d="M0 0c-7-9-11-14-11-19a11 11 0 1 1 22 0c0 5-4 10-11 19Z"/><circle cy="-19" r="4"/></g>' : '') + '</g>';
    }).join('');
    return '<svg class="map" viewBox="0 0 360 230" role="img" aria-label="Schematic map of campus ' + esc(c.name) + (focus ? ', ' + esc(focus.label) + ' highlighted' : '') + '">' +
      '<rect class="ground" x="0" y="0" width="360" height="230" rx="12"/>' +
      '<rect class="street" x="0" y="186" width="360" height="30"/><text class="streetname" x="180" y="206" text-anchor="middle">' + esc(c.street) + '</text>' +
      b + '<g class="entry"><path d="M176 186v-14"/><text x="184" y="178">Entrance</text></g></svg>';
  }

  function render(el) {
    const s = CH.store.state;
    if (!campusId) campusId = s.user.campus;
    const c = s.campuses.find((x) => x.id === campusId);
    const local = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: c.tz });

    el.innerHTML = CH.ui.head('Campus maps', 'Find a room or office on any UE campus.') +
      '<div class="seg" role="group" aria-label="Choose campus">' +
      s.campuses.map((x) => '<button data-c="' + esc(x.id) + '" aria-pressed="' + (x.id === campusId) + '">' + esc(x.name.split(' (')[0]) + '</button>').join('') + '</div>' +
      '<form class="search" id="roomForm" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>' +
      '<label class="sr" for="roomQ">Find a room or place</label><input class="in" id="roomQ" placeholder="Room (C 0.08) or place (library)" autocomplete="off" value="' + esc(focus ? focus.label : '') + '"></form>' +
      '<p class="small" id="roomOut" role="status" style="margin:6px 0 10px">' +
        (focus ? '<b>' + esc(focus.label) + '</b>: ' + esc(c.buildings.find((x) => x.id === focus.building).name) + ', ' + floorName(focus.floor) + '.' : '<span class="muted">Tip: tap a room on the Today screen to see it here.</span>') + '</p>' +
      '<div class="mapwrap">' + drawMap(c) + '</div>' +
      '<div class="card campus"><div><b>' + esc(c.name) + '</b><span>' + esc(c.address) + '</span><span class="small muted">Local time ' + esc(local) + '</span></div>' +
      '<a class="btn brand sm" href="' + directions(c) + '" target="_blank" rel="noopener">Directions</a></div>' +
      '<h2 class="sec">Places on this campus</h2><ul class="list">' +
      c.places.map((p, i) => '<li><button class="topic" data-p="' + i + '"><span><b>' + esc(p.name) + '</b><span>' +
        esc(c.buildings.find((x) => x.id === p.where).name) + ', ' + floorName(p.floor) + (p.room ? ', room ' + esc(p.room) : '') + '</span></span>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg></button></li>').join('') + '</ul>' +
      '<p class="sample-note">Addresses are the real campus addresses. Building layouts, rooms and places are sample data.</p>';

    el.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => { campusId = b.dataset.c; focus = null; render(el); }));
    el.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => {
      const p = c.places[Number(b.dataset.p)]; focus = { building: p.where, floor: p.floor, label: p.name }; render(el);
      el.querySelector('.mapwrap').scrollIntoView({ block: 'nearest' });
    }));
    el.querySelector('#roomForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const q = el.querySelector('#roomQ').value.trim();
      const out = el.querySelector('#roomOut');
      if (!q) { focus = null; render(el); return; }
      const r = parseRoom(q);
      if (r && c.buildings.some((x) => x.id === r.building)) { focus = r; render(el); return; }
      const p = c.places.find((x) => x.name.toLowerCase().includes(q.toLowerCase()) || (x.room || '').toLowerCase() === q.toLowerCase());
      if (p) { focus = { building: p.where, floor: p.floor, label: p.name }; render(el); return; }
      out.innerHTML = '<span class="muted">Nothing found on this campus. Try a room like "C 0.08" or a place like "library".</span>';
    });
  }

  // Called from other modules: show a room on its campus
  function go() { if (location.hash === '#maps') CH.app.render(true); else location.hash = '#maps'; }
  function showRoom(room, campus) {
    campusId = campus || CH.store.state.user.campus;
    focus = parseRoom(room);
    go();
  }
  function showPlace(building, floor, label, campus) {
    campusId = campus || CH.store.state.user.campus;
    focus = { building, floor, label };
    go();
  }

  return { render, showRoom, showPlace };
})();
