/* MODULE: Fees and payments (owner: to be decided at team meeting)
   Goal: see what is paid and what is due, and get proof of payment without asking finance
   (fees came up with P1, P4, P6; P4 asks finance for a PDF). Amounts are sample figures.
   The prototype shows no real bank details and takes no payments. */
CH.modules.fees = (function () {
  const { esc } = CH.ui;
  const eur = (n) => '€' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function render(el) {
    const f = CH.store.state.fees;
    const due = f.instalments.filter((i) => !i.paid);
    const total = f.instalments.reduce((t, i) => t + i.amount, 0);
    const paid = f.instalments.filter((i) => i.paid).reduce((t, i) => t + i.amount, 0);
    const next = due[0];
    const left = next ? CH.ui.daysUntil(next.due) : null;

    el.innerHTML = CH.ui.head('Fees', f.semester) +
      '<div class="stats"><div class="stat"><span>Paid</span><b>' + eur(paid) + '</b></div><div class="stat"><span>Still due</span><b>' + eur(total - paid) + '</b></div></div>' +
      '<div class="meter" role="img" aria-label="' + Math.round(paid / total * 100) + ' percent paid"><span style="width:' + (paid / total * 100) + '%"></span></div>' +
      (next ? '<div class="alertbar static" style="margin-top:14px"><span><b>' + esc(next.label) + ': ' + eur(next.amount) + ' due in ' + left + ' days</b>' +
        '<span class="small">Use your reference ' + esc(f.reference) + ' so the payment is matched to you.</span></span></div>' : '') +
      '<h2 class="sec">Instalments</h2><ul class="list">' +
      f.instalments.map((i) => { const d = CH.ui.shortDate(i.due);
        return '<li class="card spread"><span><b>' + esc(i.label) + '</b><span class="small muted" style="display:block">Due ' + d.d + ' ' + d.m + '</span></span>' +
          '<span style="text-align:right"><b class="num">' + eur(i.amount) + '</b><br>' + (i.paid ? '<span class="chip ok">Paid</span>' : '<span class="chip change">Open</span>') + '</span></li>'; }).join('') + '</ul>' +
      '<div class="grid2" style="margin-top:14px"><button class="btn brand" id="proof">Payment confirmation</button><button class="btn ghost" id="howPay">How to pay</button>' +
      '<button class="btn ghost" id="feeQ">Question about fees</button><button class="btn ghost" id="plan">Ask for a payment plan</button></div>' +
      '<p class="small muted" id="feeOut" role="status"></p>' +
      '<p class="sample-note">Sample amounts. The prototype takes no payments and shows no real bank details.</p>';

    el.querySelector('#proof').addEventListener('click', () => { const item = CH.store.issueDocument('pay'); CH.modules.documents.preview('Payment confirmation', item.id); });
    el.querySelector('#howPay').addEventListener('click', () => {
      el.querySelector('#feeOut').textContent = 'In the real app this shows the university bank transfer details and your reference ' + f.reference + '.';
    });
    el.querySelector('#feeQ').addEventListener('click', () => { location.hash = '#ask'; });
    el.querySelector('#plan').addEventListener('click', () => CH.modules.requests.openNew('Payment confirmation', 'Finance office'));
  }

  return { render };
})();
