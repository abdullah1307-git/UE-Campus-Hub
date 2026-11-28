/* UE Campus Hub store: one shared state object, saved in the browser when possible.
   Modules read CH.store.state and call the helpers below; they never edit
   another module's data directly. Owner: shared. */
CH.store = (function () {
  const KEY = 'uecampushub-v4';
  let state = load() || CH.data.seed();
  const listeners = [];

  function load() {
    try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked: keep working in memory */ }
  }
  function commit() { save(); listeners.forEach((fn) => fn(state)); }

  const STEPS = ['Submitted', 'In review', 'Ready', 'Completed'];

  return {
    STEPS,
    get state() { return state; },
    subscribe(fn) { listeners.push(fn); },
    reset() { state = CH.data.seed(); commit(); },
    signIn(via) { state.session = { via: via || 'email', at: new Date().toISOString() }; commit(); },
    signOut() { state.session = null; commit(); },

    unreadCount() { return state.notifications.filter((n) => !n.read).length; },
    markRead(id) { const n = state.notifications.find((x) => x.id === id); if (n && !n.read) { n.read = true; commit(); } },
    markAllRead() { state.notifications.forEach((n) => { n.read = true; }); commit(); },
    notify(n) {
      const item = Object.assign({ id: 'n' + Date.now(), time: new Date().toISOString(), read: false }, n);
      state.notifications.unshift(item); commit(); CH.ui.toast(item); return item;
    },

    cancelClass(id, reason) {
      const c = state.classes.find((x) => x.id === id);
      if (!c) return null;
      c.status = 'cancelled'; c.note = reason; commit(); return c;
    },

    addRequest(type, office, details) {
      const n = 1000 + state.requests.length * 7 + 60 + Math.floor(Math.random() * 6);
      const r = { id: 'R-' + n, type, office, details: details || '', step: 0, log: [{ step: 0, at: new Date().toISOString() }] };
      state.requests.unshift(r); commit(); return r;
    },
    advanceRequest(id) {
      const r = state.requests.find((x) => x.id === id);
      if (!r || r.step >= STEPS.length - 1) return null;
      r.step += 1; r.log.push({ step: r.step, at: new Date().toISOString() }); commit(); return r;
    },

    toggleExam(id) {
      const e = state.exams.find((x) => x.id === id); e.registered = !e.registered; commit(); return e;
    },
    setSetting(key, value) { state.settings[key] = value; commit(); },
    setCampus(id) { state.user.campus = id; commit(); },

    reportCardLost() {
      state.card.status = 'blocked';
      return this.addRequest('Student ID replacement', 'Service center', 'Reported lost in the app. Plastic card blocked; digital ID still active.');
    },

    issueDocument(docId) {
      const d = state.documents.find((x) => x.id === docId);
      const item = { id: 'D-' + Date.now().toString(36).toUpperCase(), docId, title: d.title, at: new Date().toISOString() };
      state.issued.unshift(item); commit(); return item;
    }
  };
})();
