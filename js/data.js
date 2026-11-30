/* UE Campus Hub sample data.
   Everything here is invented for the prototype. Dates are built relative to the
   day the page is opened, so "today" and "tomorrow" always make sense in a test.
   Owner: shared (change your own module's data, tell the team in the tracker). */
window.CH = window.CH || {};

CH.data = (function () {
  const day = (offset) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + offset); return d; };
  const iso = (d) => d.toISOString().slice(0, 10);
  const wk = (o) => { while ([0, 6].includes(day(o).getDay())) o += 1; return o; }; // next weekday
  const at = (offset, h, m) => { const d = day(offset); d.setHours(h, m || 0); return d.toISOString(); };

  function seed() {
    return {
      session: null,
      user: { name: 'Lena', programme: 'B.A. Digital Media Design, 3rd semester', campus: 'berlin' },

      /* ---- Exams module (owner: Arda Özdemir) ----
         Registration deadline matches the "Exam registration closes" deadline above. */
      exams: [
        { id: 'e1', course: 'GUI Design and Web Optimization', kind: 'Project presentation', day: wk(38), time: '10:00', duration: '20 min', room: 'B 2.14', registered: true },
        { id: 'e2', course: 'UX Research Methods', kind: 'Written exam', day: wk(41), time: '09:00', duration: '90 min', room: 'A 0.01', registered: true },
        { id: 'e3', course: 'Data Visualisation', kind: 'Written exam', day: wk(43), time: '13:00', duration: '90 min', room: 'A 0.01', registered: false, issue: 'R-1051' },
        { id: 'e4', course: 'Business English', kind: 'Oral exam', day: wk(45), time: '11:00', duration: '15 min', room: 'A 2.01', registered: false },
        { id: 'e5', course: 'Interaction Design Studio', kind: 'Portfolio submission', day: wk(47), time: '23:59', duration: 'upload deadline', room: 'Online', registered: true }
      ],
      examRegCloses: iso(day(9)),
      results: [
        { course: 'Design Fundamentals', grade: 1.7, ects: 5, term: 'Summer 2026' },
        { course: 'Introduction to Programming', grade: 2.3, ects: 5, term: 'Summer 2026' },
        { course: 'Academic Writing', grade: 1.3, ects: 5, term: 'Summer 2026' },
        { course: 'Media Theory', grade: 2.0, ects: 5, term: 'Summer 2026' },
        { course: 'Typography', grade: 1.7, ects: 5, term: 'Summer 2026' },
        { course: 'Project Management Basics', grade: 2.7, ects: 5, term: 'Summer 2026' }
      ],

      /* ---- Fees module (owner: Abdullah Rashid). Amounts are sample figures. ---- */
      fees: {
        semester: 'Winter 2026/27',
        instalments: [
          { id: 'f1', label: '1st instalment', amount: 2475, due: iso(day(-58)), paid: iso(day(-60)) },
          { id: 'f2', label: '2nd instalment', amount: 2475, due: iso(day(16)), paid: null }
        ],
        reference: 'UE-24-000042'
      },

      /* ---- Settings (owner: Yuriy Rizoboyev) ---- */
      settings: { push: true, email: false, teams: true, summary: '07:30', largeText: false, language: 'English' },

      /* ---- Student ID module (owner: Yuriy Rizoboyev) ---- */
      card: { fullName: 'Lena Example', number: 'UE-24-000042', programme: 'B.A. Digital Media Design', campus: 'Berlin',
        validUntil: iso(day(110)), status: 'active' },

      /* ---- Campus maps module (owner: Abdullah Rashid) ----
         Addresses are the real campus addresses from the university's legal notice.
         Building layouts, rooms and places are SAMPLE data for the prototype. */
      campuses: [
        { id: 'berlin', name: 'Berlin', address: 'Dessauer Str. 3-5, 10963 Berlin, Germany', street: 'Dessauer Strasse', tz: 'Europe/Berlin',
          buildings: [ { id: 'A', name: 'Building A', x: 24, y: 40, w: 110, h: 120 }, { id: 'B', name: 'Building B', x: 150, y: 40, w: 90, h: 70 }, { id: 'C', name: 'Building C', x: 256, y: 40, w: 84, h: 120 } ],
          places: [
            { name: 'Service center', where: 'A', floor: 0, icon: 'i' }, { name: 'Finance office', where: 'A', floor: 1, room: 'A 1.20' },
            { name: 'International office', where: 'A', floor: 2, room: 'A 2.10' }, { name: 'Exam office', where: 'B', floor: 1, room: 'B 1.05' },
            { name: 'Programme coordination', where: 'B', floor: 2 }, { name: 'IT support', where: 'C', floor: 0, room: 'C 0.12' },
            { name: 'Library', where: 'B', floor: 1 }, { name: 'Cafeteria', where: 'C', floor: 0 } ] },
        { id: 'potsdam', name: 'Potsdam (UE Innovation Hub)', address: 'Think Campus, Konrad-Zuse-Ring 11, 14469 Potsdam, Germany', street: 'Konrad-Zuse-Ring', tz: 'Europe/Berlin',
          buildings: [ { id: 'H', name: 'Innovation Hub', x: 40, y: 40, w: 280, h: 120 } ],
          places: [ { name: 'Reception and service desk', where: 'H', floor: 0 }, { name: 'Labs and studios', where: 'H', floor: 1 }, { name: 'Student lounge', where: 'H', floor: 0 } ] },
        { id: 'iserlohn', name: 'Iserlohn', address: 'Reiterweg 26B, 58636 Iserlohn, Germany', street: 'Reiterweg', tz: 'Europe/Berlin',
          buildings: [ { id: 'M', name: 'Main building', x: 30, y: 40, w: 170, h: 120 }, { id: 'N', name: 'North wing', x: 216, y: 40, w: 114, h: 80 } ],
          places: [ { name: 'Service center', where: 'M', floor: 0 }, { name: 'Library', where: 'M', floor: 1 }, { name: 'Lecture halls', where: 'N', floor: 0 } ] },
        { id: 'dubai', name: 'Dubai', address: '204/205, The Offices 4, One Central, Dubai World Trade Centre, Dubai, UAE', street: 'One Central', tz: 'Asia/Dubai',
          buildings: [ { id: 'O', name: 'The Offices 4, 2nd floor', x: 60, y: 40, w: 240, h: 120 } ],
          places: [ { name: 'Reception', where: 'O', floor: 2 }, { name: 'Classrooms 204 and 205', where: 'O', floor: 2 } ] }
      ],

      /* ---- Today module (owner: Mouaz Kashif) ---- */
      classes: [
        { id: 'c1', campus: 'berlin', day: 0, start: '09:00', end: '10:30', course: 'GUI Design and Web Optimization', lecturer: 'Dr. L. Novak', room: 'B 2.14', status: 'ok' },
        { id: 'c2', day: 0, start: '11:00', end: '12:30', course: 'UX Research Methods', lecturer: 'Prof. M. Brandt', room: 'C 0.08', oldRoom: 'A 1.04', status: 'moved', note: 'Room changed. Same time.' },
        { id: 'c3', day: 0, start: '14:00', end: '15:30', course: 'Data Visualisation', lecturer: 'Dr. S. Okafor', room: 'A 2.01', status: 'ok' },
        { id: 'c4', day: 1, start: '10:00', end: '11:30', course: 'Business English', lecturer: 'J. Harris', room: 'A 2.01', status: 'ok' },
        { id: 'c5', day: 1, start: '13:00', end: '14:30', course: 'UX Research Methods', lecturer: 'Prof. M. Brandt', room: 'C 0.08', oldRoom: 'B 2.14', status: 'moved', note: 'Moved to the ground floor for this week.' },
        { id: 'c6', day: 1, start: '15:00', end: '16:30', course: 'GUI Design and Web Optimization', lecturer: 'Dr. L. Novak', room: 'B 2.14', status: 'ok' },
        { id: 'c7', day: 2, start: '09:00', end: '12:00', course: 'Interaction Design Studio', lecturer: 'K. Lindqvist', room: 'C 1.03', status: 'ok' },
        { id: 'c8', day: 3, start: '10:00', end: '11:30', course: 'Data Visualisation', lecturer: 'Dr. S. Okafor', room: 'A 2.01', status: 'ok' },
        { id: 'c9', day: 3, start: '13:00', end: '14:30', course: 'Business English', lecturer: 'J. Harris', room: 'A 2.01', status: 'ok' },
        { id: 'c10', day: 4, start: '11:00', end: '12:30', course: 'UX Research Methods', lecturer: 'Prof. M. Brandt', room: 'A 1.04', status: 'ok' }
      ],
      deadlines: [
        { id: 'd1', date: iso(day(2)), title: 'MVP prototype due', course: 'GUI Design and Web Optimization' },
        { id: 'd2', date: iso(day(9)), title: 'Exam registration closes', course: 'All courses' },
        { id: 'd3', date: iso(day(16)), title: 'Semester fee, 2nd instalment', course: 'Finance' }
      ],

      /* ---- Notifications module (owner: Mouaz Kashif) ---- */
      notifications: [
        { id: 'n1', type: 'change', title: 'Room change tomorrow', body: 'UX Research Methods moves from B 2.14 to C 0.08 (13:00).', time: at(-1, 19, 5), read: false, link: '#today' },
        { id: 'n2', type: 'change', title: 'Room change today', body: 'UX Research Methods moves from A 1.04 to C 0.08 (11:00).', time: at(-1, 18, 40), read: false, link: '#today' },
        { id: 'n3', type: 'request', title: 'Payment confirmation ready', body: 'Your payment confirmation for the winter semester is ready.', time: at(-2, 10, 12), read: true, link: '#requests' },
        { id: 'n4', type: 'deadline', title: 'Deadline in 2 days', body: 'MVP prototype due (GUI Design and Web Optimization).', time: at(-2, 8, 0), read: true, link: '#today' }
      ],

      /* ---- Who to ask module (owner: Abdullah Rashid) ---- */
      topics: [
        { id: 'id', q: 'I lost or broke my student ID', keys: 'student id card lost broken replace ausweis', office: 'Service center', handles: 'Student ID cards, enrollment questions, first contact for most admin topics', where: 'Building A, ground floor', hours: 'Mon to Fri, 09:00 to 16:00', reply: 'Same day at the desk; 2 to 3 working days for a new card', chat: true, phone: '+49 30 000 000 10', email: 'service@campushub.example', request: 'Student ID replacement' },
        { id: 'pay', q: 'I need proof of payment or have a fee question', keys: 'payment fee tuition proof confirmation invoice instalment finance money', office: 'Finance office', handles: 'Tuition fees, instalments, payment confirmations', where: 'Building A, 1st floor, room A 1.20', hours: 'Mon to Thu, 10:00 to 15:00', reply: 'Usually 1 to 2 working days', chat: true, phone: '+49 30 000 000 20', email: 'finance@campushub.example', request: 'Payment confirmation', doc: 'pay' },
        { id: 'exam', q: 'My exam registration failed or is wrong', keys: 'exam registration grade resit retake transcript marks', office: 'Exam office', handles: 'Exam registration, resits, grades and transcripts', where: 'Building B, 1st floor, room B 1.05', hours: 'Tue and Thu, 10:00 to 13:00', reply: 'Usually 3 to 5 working days', chat: false, phone: '+49 30 000 000 30', email: 'exams@campushub.example', request: 'Exam registration issue' },
        { id: 'it', q: 'I cannot log in, or Wi-Fi or Teams is not working', keys: 'login password account wifi wlan teams outlook app it portal', office: 'IT support', handles: 'Accounts, passwords, Wi-Fi, Teams and Outlook, the online campus', where: 'Building C, room C 0.12', hours: 'Mon to Fri, 08:00 to 18:00', reply: 'Usually 24 to 48 hours', chat: true, phone: '+49 30 000 000 40', email: 'it@campushub.example', request: 'IT problem' },
        { id: 'room', q: 'A question about my timetable or a room', keys: 'timetable schedule room class lecture cancelled moved study programme', office: 'Programme coordination', handles: 'Timetables, room bookings, course changes', where: 'Building B, 2nd floor', hours: 'Mon to Fri, 09:00 to 15:00', reply: 'Usually 1 to 2 working days', chat: true, phone: '+49 30 000 000 50', email: 'programme@campushub.example', request: 'Timetable question' },
        { id: 'cert', q: 'I need an enrollment certificate or a letter', keys: 'enrollment certificate letter bescheinigung document housing landlord insurance employer', office: 'Service center', handles: 'Enrollment certificates and confirmation letters', where: 'Building A, ground floor', hours: 'Mon to Fri, 09:00 to 16:00', reply: 'Instant in the Documents tab; letters 3 to 5 working days', chat: true, phone: '+49 30 000 000 10', email: 'service@campushub.example', doc: 'enrol' },
        { id: 'visa', q: 'A question about my visa or residence permit', keys: 'visa residence permit international immigration auslaenderbehoerde blocked account', office: 'International office', handles: 'Visa and residence letters, support for international students', where: 'Building A, 2nd floor, room A 2.10', hours: 'Mon, Wed, Fri, 10:00 to 14:00', reply: 'Usually 3 to 5 working days', chat: true, phone: '+49 30 000 000 60', email: 'international@campushub.example', request: 'Letter for visa or residence permit' },
        { id: 'equip', q: 'Room equipment is broken (projector, sound)', keys: 'projector beamer sound equipment hdmi broken room facility lecturer', office: 'Facilities', handles: 'Room equipment and building issues', where: 'Building C, basement', hours: 'Mon to Fri, 07:30 to 18:00', reply: 'Usually the same day', chat: false, phone: '+49 30 000 000 70', email: 'facilities@campushub.example', request: 'Room equipment problem' }
      ],

      /* ---- Requests module (owner: Arda Özdemir) ---- */
      requests: [
        { id: 'R-1051', type: 'Exam registration issue', office: 'Exam office', details: 'Data Visualisation exam does not show in my registrations.', step: 1,
          log: [{ step: 0, at: at(-3, 11, 20) }, { step: 1, at: at(-2, 9, 45) }] },
        { id: 'R-1042', type: 'Payment confirmation', office: 'Finance office', details: 'Confirmation for the winter semester fee.', step: 2,
          log: [{ step: 0, at: at(-6, 14, 2) }, { step: 1, at: at(-5, 10, 0) }, { step: 2, at: at(-2, 10, 12) }] }
      ],

      /* ---- Documents module (owner: Arda Özdemir) ---- */
      documents: [
        { id: 'enrol', kind: 'instant', title: 'Enrollment certificate', desc: 'Proves you are enrolled this semester. For insurance, transport, employers.' },
        { id: 'pay', kind: 'instant', title: 'Payment confirmation', desc: 'Shows the fees you paid this semester.' },
        { id: 'visa', kind: 'approval', title: 'Letter for visa or residence permit', desc: 'Checked and signed by the international office.', request: 'Letter for visa or residence permit', office: 'International office' },
        { id: 'housing', kind: 'approval', title: 'Confirmation for a landlord', desc: 'Confirms your studies and expected end date.', request: 'Confirmation for a landlord', office: 'Service center' },
        { id: 'card', kind: 'physical', title: 'Replacement student ID', desc: 'New card, collected at the service center. Ask there whether a fee applies.', request: 'Student ID replacement', office: 'Service center' },
        { id: 'transcript', kind: 'physical', title: 'Signed transcript by post', desc: 'Official copy of your grades, sent to your address.', request: 'Signed transcript by post', office: 'Exam office' }
      ],
      issued: []
    };
  }

  // Typical durations per request type, shown as "what happens next"
  const sla = {
    'Student ID replacement': '2 to 3 working days',
    'Payment confirmation': '1 to 2 working days',
    'Exam registration issue': '3 to 5 working days',
    'IT problem': '24 to 48 hours',
    'Timetable question': '1 to 2 working days',
    'Letter for visa or residence permit': '3 to 5 working days',
    'Confirmation for a landlord': '3 to 5 working days',
    'Signed transcript by post': '5 to 7 working days',
    'Room equipment problem': 'the same day'
  };

  return { seed, sla, day, iso };
})();
