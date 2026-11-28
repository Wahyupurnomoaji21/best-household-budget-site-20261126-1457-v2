// Views: every page of the site, rendered from the store.
// Dashboard · Transactions · Budgets · Bills · Goals · Calculators · Reports.

import { state, totals, categoryRows, spentByCategory, billsDue, goalsSummary, monthComparison, debts, trend, money, money2, pct, fmtDate, daysUntil, esc, addTransaction, deleteTransaction, updateTransaction, setBudget, toggleBill, addToGoal, addGoal, resetDemo } from './store.js';
import { CATEGORIES, HOUSEHOLD, MONTHLY_INCOME, INCOME_SOURCES, SAVINGS_ACCOUNTS } from './data.js';
import { drawDonut, drawTrend, drawBars } from './charts.js';
import { fiftyThirtyTwenty, snowball, emergencyFund, retirement } from './calculators.js';

function kpi(label, value, sub, tone = '') {
  return `<div class="kpi ${tone}"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}

function catDot(color) { return `<span class="dot" style="background:${color}"></span>`; }

export function viewDashboard() {
  const t = totals();
  const rows = categoryRows().sort((a, b) => b.spent - a.spent);
  const top = rows.slice(0, 5);
  const over = rows.filter(r => r.pct > 1);
  const near = rows.filter(r => r.pct > 0.9 && r.pct <= 1);
  const bills = billsDue();
  const goals = goalsSummary();
  const cmp = monthComparison();
  const latest = state.transactions.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, 6);
  const catOf = id => CATEGORIES.find(c => c.id === id);

  return `
  <section class="hero">
    <div>
      <h1>November is on track — <span class="good">${money(t.remaining)}</span> left to go</h1>
      <p class="lede">The Bennett family of four earns <strong>${money(MONTHLY_INCOME)}/month</strong>. November spending is
      <strong>${money(t.spent)}</strong> across <strong>${t.txCount} transactions</strong>, savings of
      <strong>${money(t.saved)}</strong> are already moved, and <strong>${money(t.remaining)}</strong> is still unallocated.
      Spending is <strong>${money(cmp.diff)} (${cmp.diffPct.toFixed(1)}%)</strong> ${cmp.diff >= 0 ? 'above' : 'below'} October.</p>
      <div class="hero-actions">
        <a class="btn primary" href="#/transactions">+ Add a transaction</a>
        <a class="btn" href="#/bills">See December bills →</a>
      </div>
    </div>
    <div class="hero-card">
      <div class="hero-card-title">Where November went</div>
      <canvas id="donut" class="donut" width="300" height="300" aria-label="Spending by category chart"></canvas>
      <div class="legend">${top.map(r => `<span>${catDot(r.color)} ${r.label} <b>${money(r.spent)}</b></span>`).join('')}</div>
    </div>
  </section>

  <div class="kpis">
    ${kpi('Monthly income', money(t.income), 'Salary $5,600 · freelance $1,340 · market $480')}
    ${kpi('Spent in November', money(t.spent), `${t.txCount} transactions · ${pct(t.spent / t.income)} of income`, 'amber')}
    ${kpi('Saved this month', money(t.saved), 'Emergency $400 · trip $250 · roof $200 · college $300', 'green')}
    ${kpi('Still unallocated', money(t.remaining), money(t.budgetTotal - t.spent) + ' under the total budget', 'green')}
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-head"><h2>Income vs spending — last 6 months</h2><a href="#/reports">Full report →</a></div>
      <canvas id="trend" class="trend" width="560" height="240" aria-label="Six month income and spending chart"></canvas>
      <p class="note">November is the most expensive month so far — Thanksgiving groceries and Leo’s birthday — but still
      <strong>${money(t.remaining)}</strong> inside the plan. Average spending over 6 months: <strong>${money(Math.round(trend().reduce((s, m) => s + m.spent, 0) / 6))}</strong>.</p>
    </div>
    <div class="card">
      <div class="card-head"><h2>Budgets to watch</h2><a href="#/budgets">All 12 budgets →</a></div>
      ${over.length ? `<p class="alert">⚠ <strong>Dining Out is over budget</strong> — ${money(rows.find(r => r.id === 'dining').spent)} of ${money(300)}, ${money(10)} over. Two takeaways this week did it.</p>` : ''}
      ${near.map(r => `<div class="mini-row"><span>${catDot(r.color)} ${r.label}</span><div class="bar"><i style="width:${Math.min(100, r.pct * 100)}%;background:${r.color}"></i></div><b>${pct(r.pct)}</b></div>`).join('')}
      ${rows.slice(0, 3).map(r => `<div class="mini-row"><span>${catDot(r.color)} ${r.label}</span><div class="bar"><i style="width:${Math.min(100, r.pct * 100)}%;background:${r.color}"></i></div><b>${money(r.spent)} / ${money(r.budget)}</b></div>`).join('')}
      <p class="note">Overall the family is <strong>${money(t.budgetTotal - t.spent)} under</strong> its ${money(t.budgetTotal)} November budget.</p>
    </div>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-head"><h2>December bills — ${money(bills.unpaidTotal)} still to pay</h2><a href="#/bills">All bills →</a></div>
      ${bills.unpaid.slice(0, 4).map(b => `<div class="mini-row bill"><span>${catDot((CATEGORIES.find(c => c.id === b.cat) || {}).color || '#64748b')} ${esc(b.name)}</span><span class="due">${daysUntil(b.due) <= 3 ? '⚠ ' : ''}due ${fmtDate(b.due)}${b.autopay ? ' · autopay' : ''}</span><b>${money2(b.amount)}</b></div>`).join('')}
      <p class="note">Next up: <strong>Mortgage ${money2(1650)}</strong> on Dec 1. ${bills.paid.length} December bills are already paid.</p>
    </div>
    <div class="card">
      <div class="card-head"><h2>Goals at a glance</h2><a href="#/goals">All 4 goals →</a></div>
      ${state.goals.slice(0, 3).map(g => `<div class="mini-row"><span>${esc(g.name)}</span><div class="bar"><i style="width:${g.saved / g.target * 100}%;background:#0f766e"></i></div><b>${money(g.saved)} / ${money(g.target)}</b></div>`).join('')}
      <p class="note">Total saved toward goals: <strong>${money(goals.saved)}</strong> of <strong>${money(goals.target)}</strong> (${pct(goals.saved / goals.target)}). The emergency fund covers <strong>2.6 months</strong> of essentials.</p>
    </div>
  </div>

  <div class="card">
    <div class="card-head"><h2>Latest transactions</h2><a href="#/transactions">See all ${t.txCount} →</a></div>
    <table class="tbl"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>
    ${latest.map(x => `<tr><td>${fmtDate(x.date)}</td><td>${esc(x.desc)}</td><td>${catDot(catOf(x.cat).color)} ${catOf(x.cat).label}</td><td class="num">${money2(x.amount)}</td></tr>`).join('')}
    </tbody></table>
  </div>`;
}

export function afterDashboard() {
  const rows = categoryRows();
  const d = document.getElementById('donut');
  if (d) drawDonut(d, rows);
  const tr = document.getElementById('trend');
  if (tr) drawTrend(tr, trend());
}

// ---------------- Transactions ----------------

let txFilter = { q: '', cat: 'all', sort: 'date-desc' };

export function viewTransactions() {
  const catOf = id => CATEGORIES.find(c => c.id === id);
  let list = state.transactions.slice();
  if (txFilter.cat !== 'all') list = list.filter(t => t.cat === txFilter.cat);
  if (txFilter.q) {
    const q = txFilter.q.toLowerCase();
    list = list.filter(t => t.desc.toLowerCase().includes(q));
  }
  list.sort((a, b) => txFilter.sort === 'amount-desc' ? b.amount - a.amount : b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const total = list.reduce((s, t) => s + t.amount, 0);

  return `
  <h1>Transactions <span class="count">${list.length} shown · ${money(total)}</span></h1>
  <p class="lede">Every dollar the Bennetts spent in November 2026. Add, edit, search and filter — changes save in this
  browser and update the dashboard, budgets and reports instantly.</p>

  <div class="card form-card">
    <h2>Add a transaction</h2>
    <form id="tx-form" class="form-grid">
      <label>Date <input type="date" name="date" value="2026-11-29" required></label>
      <label>Description <input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" required maxlength="80"></label>
      <label>Category <select name="cat">${CATEGORIES.map(c => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn primary" type="submit">Add transaction</button>
    </form>
    <p class="note" id="tx-msg"></p>
  </div>

  <div class="card">
    <div class="filters">
      <input id="tx-search" type="search" placeholder="Search descriptions…" value="${esc(txFilter.q)}">
      <select id="tx-cat"><option value="all">All categories</option>${CATEGORIES.map(c => `<option value="${c.id}" ${txFilter.cat === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}</select>
      <select id="tx-sort">
        <option value="date-desc" ${txFilter.sort === 'date-desc' ? 'selected' : ''}>Newest first</option>
        <option value="amount-desc" ${txFilter.sort === 'amount-desc' ? 'selected' : ''}>Largest first</option>
      </select>
      <button class="btn" id="tx-reset">Reset demo data</button>
    </div>
    <table class="tbl"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>
    ${list.map(x => `<tr><td>${fmtDate(x.date)}</td><td>${esc(x.desc)}</td><td>${catDot(catOf(x.cat).color)} ${catOf(x.cat).label}</td><td class="num">${money2(x.amount)}</td><td class="num"><button class="link-btn" data-edit="${x.id}">Edit</button> <button class="link-btn danger" data-del="${x.id}">Delete</button></td></tr>`).join('') || '<tr><td colspan="5">No transactions match — clear the search or add one above.</td></tr>'}
    </tbody></table>
    <p class="note">Showing ${list.length} of ${state.transactions.length} transactions · total ${money(total)}.
    Deleting or adding here changes the dashboard totals, the budget bars and the reports — try it.</p>
  </div>`;
}

export function afterTransactions(rerender) {
  const form = document.getElementById('tx-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    addTransaction({ date: fd.get('date'), desc: fd.get('desc').trim(), cat: fd.get('cat'), amount: parseFloat(fd.get('amount')) });
    document.getElementById('tx-msg').textContent = 'Added — dashboard, budgets and reports updated.';
    rerender();
  });
  const search = document.getElementById('tx-search');
  if (search) search.addEventListener('input', () => { txFilter.q = search.value; rerender(true); });
  const cat = document.getElementById('tx-cat');
  if (cat) cat.addEventListener('change', () => { txFilter.cat = cat.value; rerender(); });
  const sort = document.getElementById('tx-sort');
  if (sort) sort.addEventListener('change', () => { txFilter.sort = sort.value; rerender(); });
  const reset = document.getElementById('tx-reset');
  if (reset) reset.addEventListener('click', () => { resetDemo(); txFilter = { q: '', cat: 'all', sort: 'date-desc' }; rerender(); });
  document.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => { deleteTransaction(b.dataset.del); rerender(); }));
  document.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => {
    const t = state.transactions.find(x => x.id === b.dataset.edit);
    const amount = prompt('New amount for "' + t.desc + '" (was $' + t.amount.toFixed(2) + '):', t.amount.toFixed(2));
    if (amount !== null && !isNaN(parseFloat(amount)) && parseFloat(amount) > 0) {
      updateTransaction(t.id, { amount: parseFloat(amount) });
      rerender();
    }
  }));
}

// ---------------- Budgets ----------------

export function viewBudgets() {
  const rows = categoryRows();
  const t = totals();
  return `
  <h1>Budgets <span class="count">${money(t.budgetTotal)} planned · ${money(t.spent)} spent · ${money(t.budgetTotal - t.spent)} left</span></h1>
  <p class="lede">Twelve envelopes for November. Dining Out is the only one over — by ${money(10)} — and the family is
  ${money(t.budgetTotal - t.spent)} under budget overall. Click <strong>Edit</strong> on any row to change its limit; the bars and the dashboard update at once.</p>
  <div class="card">
    ${rows.map(r => `
    <div class="budget-row ${r.pct > 1 ? 'over' : ''}">
      <div class="budget-top"><span>${catDot(r.color)} <strong>${r.label}</strong></span>
      <span><b>${money(r.spent)}</b> of ${money(r.budget)} · ${pct(r.pct)} ${r.pct > 1 ? '· <span class="over-tag">OVER by ' + money(r.spent - r.budget) + '</span>' : '· ' + money(r.left) + ' left'}</span>
      <button class="btn small" data-budget="${r.id}">Edit</button></div>
      <div class="bar big"><i style="width:${Math.min(100, r.pct * 100)}%;background:${r.pct > 1 ? '#dc2626' : r.color}"></i></div>
    </div>`).join('')}
  </div>
  <div class="grid-2">
    <div class="card"><h2>How the budget was set</h2>
      <p>Budgets come from the last three months’ averages, rounded up $10–$50 for breathing room. Housing is fixed at the
      mortgage + HOA (${money(1850)}). Groceries got ${money(950)} after October’s ${money(904)} shop total — November landed at
      ${money(920)}. The one miss: Dining Out at ${money(300)} didn’t survive two birthdays and a sushi night.</p></div>
    <div class="card"><h2>What happens with the ${money(t.remaining)} unallocated?</h2>
      <p>It isn’t spent by default. On the 1st it sweeps: half to the emergency fund, half split between the Kyoto trip and the
      new roof. Change the monthly savings amount on the Goals page to change the sweep.</p>
      <p><a class="btn" href="#/goals">Set savings amount →</a></p></div>
  </div>`;
}

export function afterBudgets(rerender) {
  document.querySelectorAll('[data-budget]').forEach(b => b.addEventListener('click', () => {
    const row = categoryRows().find(r => r.id === b.dataset.budget);
    const v = prompt('New monthly budget for ' + row.label + ' (was $' + row.budget + '):', String(row.budget));
    if (v !== null && !isNaN(parseFloat(v)) && parseFloat(v) >= 0) {
      setBudget(row.id, Math.round(parseFloat(v)));
      rerender();
    }
  }));
}

// ---------------- Bills (the page v1 never had) ----------------

export function viewBills() {
  const b = billsDue();
  const unpaidSorted = b.unpaid.slice().sort((x, y) => x.due.localeCompare(y.due));
  const paidSorted = b.paid.slice().sort((x, y) => x.due.localeCompare(y.due));
  const thisWeek = unpaidSorted.filter(x => daysUntil(x.due) <= 7);
  const catOf = id => CATEGORIES.find(c => c.id === id);
  return `
  <h1>Bills &amp; reminders <span class="count">${b.unpaid.length} unpaid · ${money(b.unpaidTotal)} due in December</span></h1>
  <p class="lede">Nothing slips past December. Every recurring bill, its due date and whether autopay covers it.
  Tick a bill paid and the totals update — paid bills move to the bottom of the list.</p>
  <div class="kpis">
    ${kpi('Due in December', money(b.unpaidTotal), b.unpaid.length + ' bills still to pay', 'amber')}
    ${kpi('Due this week', money(thisWeek.reduce((s, x) => s + x.amount, 0)), thisWeek.length + ' bills by Dec 6', thisWeek.length ? 'amber' : 'green')}
    ${kpi('Already paid', money(b.paid.reduce((s, x) => s + x.amount, 0)), b.paid.length + ' December bills settled', 'green')}
    ${kpi('On autopay', money(b.unpaid.filter(x => x.autopay).reduce((s, x) => s + x.amount, 0)), b.unpaid.filter(x => x.autopay).length + ' of ' + b.unpaid.length + ' unpaid bills', '')}
  </div>
  <div class="card">
    <div class="card-head"><h2>Upcoming bills</h2><span>Sorted by due date · “today” is Nov 29, 2026</span></div>
    <table class="tbl"><thead><tr><th>Bill</th><th>Category</th><th>Due</th><th>When</th><th class="num">Amount</th><th>Autopay</th><th></th></tr></thead><tbody>
    ${unpaidSorted.map(x => `<tr class="${daysUntil(x.due) <= 3 ? 'due-soon' : ''}"><td><strong>${esc(x.name)}</strong></td><td>${catDot(catOf(x.cat).color)} ${catOf(x.cat).label}</td><td>${fmtDate(x.due)}</td><td>${daysUntil(x.due) === 2 ? 'in 2 days' : 'in ' + daysUntil(x.due) + ' days'}</td><td class="num">${money2(x.amount)}</td><td>${x.autopay ? 'Yes' : 'No — pay manually'}</td><td><button class="btn small" data-bill="${x.id}">Mark paid</button></td></tr>`).join('')}
    </tbody></table>
  </div>
  <div class="card">
    <div class="card-head"><h2>Already paid in December</h2></div>
    <table class="tbl"><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th></th></tr></thead><tbody>
    ${paidSorted.map(x => `<tr><td>${esc(x.name)}</td><td>${fmtDate(x.due)}</td><td class="num">${money2(x.amount)}</td><td><button class="link-btn" data-bill="${x.id}">Mark unpaid</button></td></tr>`).join('')}
    </tbody></table>
    <p class="note">December’s bills total ${money(b.unpaidTotal + b.paid.reduce((s, x) => s + x.amount, 0))} — comfortably inside the
    ${money(MONTHLY_INCOME)} December income, with the ${money(1150)} savings sweep still funded.</p>
  </div>`;
}

export function afterBills(rerender) {
  document.querySelectorAll('[data-bill]').forEach(btn => btn.addEventListener('click', () => { toggleBill(btn.dataset.bill); rerender(); }));
}

// ---------------- Goals ----------------

export function viewGoals() {
  const g = goalsSummary();
  const t = totals();
  return `
  <h1>Savings goals <span class="count">${money(g.saved)} saved of ${money(g.target)} · ${pct(g.saved / g.target)}</span></h1>
  <p class="lede">Four goals, one habit: ${money(t.saved)} moves automatically every payday — $400 emergency, $250 Kyoto,
  $200 roof, $300 college. Add extra money to any goal below, or start a new one.</p>
  <div class="goals-grid">
    ${state.goals.map(goal => {
      const left = goal.target - goal.saved;
      const monthsLeft = goal.monthly > 0 ? Math.ceil(left / goal.monthly) : 0;
      const finish = new Date(2026, 10 + monthsLeft, 1);
      const finishLabel = finish.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      return `<div class="card goal-card">
        <h2>${esc(goal.name)}</h2>
        <p class="note">${esc(goal.note)}</p>
        <div class="goal-ring"><div class="goal-pct">${pct(goal.saved / goal.target)}</div><div class="goal-nums"><b>${money(goal.saved)}</b> of ${money(goal.target)}</div></div>
        <div class="bar big"><i style="width:${goal.saved / goal.target * 100}%;background:#0f766e"></i></div>
        <p>${money(left)} to go · ${money(goal.monthly)}/month → done around <strong>${finishLabel}</strong> (${monthsLeft} months)</p>
        <div class="goal-actions">
          <input type="number" min="1" step="1" placeholder="$ extra" id="add-${goal.id}" aria-label="Extra amount for ${esc(goal.name)}">
          <button class="btn primary" data-goal="${goal.id}">Add savings</button>
        </div>
      </div>`;
    }).join('')}
  </div>
  <div class="grid-2">
    <div class="card form-card">
      <h2>Start a new goal</h2>
      <form id="goal-form" class="form-grid">
        <label>Goal name <input type="text" name="name" placeholder="e.g. New family car" required maxlength="60"></label>
        <label>Target ($) <input type="number" name="target" min="1" step="1" placeholder="5000" required></label>
        <label>Monthly contribution ($) <input type="number" name="monthly" min="0" step="1" placeholder="150" required></label>
        <label>Starting saved ($) <input type="number" name="saved" min="0" step="1" value="0"></label>
        <button class="btn primary" type="submit">Create goal</button>
      </form>
      <p class="note" id="goal-msg"></p>
    </div>
    <div class="card">
      <h2>Where the savings sit</h2>
      <table class="tbl"><thead><tr><th>Account</th><th class="num">Balance</th></tr></thead><tbody>
      ${SAVINGS_ACCOUNTS.map(a => `<tr><td>${esc(a.label)}</td><td class="num">${money(a.amount)}</td></tr>`).join('')}
      <tr class="total-row"><td><strong>Total savings &amp; investments</strong></td><td class="num"><strong>${money(SAVINGS_ACCOUNTS.reduce((s, a) => s + a.amount, 0))}</strong></td></tr>
      </tbody></table>
      <p class="note">The emergency fund alone (${money(11300)}) covers <strong>2.6 months</strong> of essentials — the
      ${money(4365)}/month the family must spend even with everything else cut. Target: 6 months (${money(26190)}).</p>
    </div>
  </div>`;
}

export function afterGoals(rerender) {
  document.querySelectorAll('[data-goal]').forEach(btn => btn.addEventListener('click', () => {
    const input = document.getElementById('add-' + btn.dataset.goal);
    const v = parseFloat(input.value);
    if (!isNaN(v) && v > 0) { addToGoal(btn.dataset.goal, v); rerender(); }
    else { input.focus(); }
  }));
  const form = document.getElementById('goal-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    addGoal({ name: fd.get('name').trim(), note: 'Started November 2026', target: parseFloat(fd.get('target')), monthly: parseFloat(fd.get('monthly')), saved: parseFloat(fd.get('saved')) || 0 });
    document.getElementById('goal-msg').textContent = 'Goal created.';
    rerender();
  });
}

// ---------------- Calculators ----------------

export function viewCalculators() {
  const income = MONTHLY_INCOME;
  const r = fiftyThirtyTwenty(income);
  const sb150 = snowball(150);
  const sb0 = snowball(0);
  const ef = emergencyFund(11300);
  const ret = retirement(42800, 550, 31);
  return `
  <h1>Calculators</h1>
  <p class="lede">Four tools, all live — change a number and the answer changes. Defaults are the Bennett family’s real figures.</p>

  <div class="grid-2">
    <div class="card">
      <h2>50 / 30 / 20 rule</h2>
      <p>On ${money(income)}/month take-home:</p>
      <table class="tbl"><thead><tr><th>Bucket</th><th class="num">Target</th><th class="num">Actual Nov</th><th class="num">Verdict</th></tr></thead><tbody>
        <tr><td>Needs — 50%</td><td class="num">${money(r.needs)}</td><td class="num">${money(r.actualNeeds)}</td><td class="num bad">Over by ${money(r.actualNeeds - r.needs)}</td></tr>
        <tr><td>Wants — 30%</td><td class="num">${money(r.wants)}</td><td class="num">${money(r.actualWants)}</td><td class="num good">Under by ${money(r.wants - r.actualWants)}</td></tr>
        <tr><td>Savings — 20%</td><td class="num">${money(r.savings)}</td><td class="num">${money(r.actualSavings)}</td><td class="num bad">Short by ${money(r.savings - r.actualSavings)}</td></tr>
      </tbody></table>
      <p class="note">Needs run hot at 58.8% because childcare (${money(640)}) and the mortgage sit in “needs”. The fix the family
      chose: keep wants lean (13.0% actual) instead of chasing a perfect 50%.</p>
      <label class="inline-label">Try your own income: $<input type="number" id="calc-income" value="${income}" min="0" step="100"> /month</label>
      <p class="note" id="calc-503020">Needs ${money(r.needs)} · wants ${money(r.wants)} · savings ${money(r.savings)}.</p>
    </div>

    <div class="card">
      <h2>Debt snowball</h2>
      <p>Three debts, ${money(sb150.monthlyMin)}/month in minimums. Smallest balance first:</p>
      <table class="tbl"><thead><tr><th>Debt</th><th class="num">Balance</th><th class="num">APR</th><th class="num">Min</th></tr></thead><tbody>
      ${debts().map(d => `<tr><td>${esc(d.name)}</td><td class="num">${money(d.balance)}</td><td class="num">${d.apr}%</td><td class="num">${money(d.min)}</td></tr>`).join('')}
      </tbody></table>
      <p><strong>With $150 extra a month:</strong> debt-free in <strong>${sb150.months} months</strong>, paying
      <strong>${money(sb150.totalInterest, true)}</strong> interest. Payoff order: ${sb150.order.map(o => esc(o.name.split('—')[0].trim()) + ' (month ' + o.month + ')').join(' → ')}.</p>
      <p><strong>Minimums only:</strong> ${sb0.months} months and ${money(sb0.totalInterest, true)} interest — the extra $150 saves
      <strong>${sb0.months - sb150.months} months</strong> and <strong>${money(sb0.totalInterest - sb150.totalInterest, true)}</strong>.</p>
      <label class="inline-label">Extra per month: $<input type="number" id="calc-extra" value="150" min="0" step="25"></label>
      <p class="note" id="calc-snowball"></p>
    </div>

    <div class="card">
      <h2>Emergency fund</h2>
      <p>Essentials cost <strong>${money(4365)}/month</strong> (housing, groceries, transport, utilities, childcare, health).
      The fund holds <strong>${money(11300)}</strong> — <strong>${ef.months.toFixed(1)} months</strong> of cover.</p>
      <table class="tbl"><thead><tr><th>Target</th><th class="num">Amount</th><th class="num">Gap</th></tr></thead><tbody>
        <tr><td>3 months</td><td class="num">${money(ef.threeMonths)}</td><td class="num">${money(Math.max(0, ef.threeMonths - 11300))}</td></tr>
        <tr><td>6 months</td><td class="num">${money(ef.sixMonths)}</td><td class="num">${money(ef.gapToSix)}</td></tr>
      </tbody></table>
      <p class="note">At ${money(400)}/month the 3-month target is reached in <strong>${Math.ceil(Math.max(0, ef.threeMonths - 11300) / 400)} months</strong>;
      the 6-month target in <strong>${Math.ceil(ef.gapToSix / 400)} months</strong>.</p>
    </div>

    <div class="card">
      <h2>Retirement — simple projection</h2>
      <p>Daniel is 34, retiring at 65 (<strong>31 years</strong>). Current retirement savings <strong>${money(42800)}</strong>,
      contributing <strong>${money(550)}/month</strong>, assuming 6% average annual return:</p>
      <p class="big-num">${money(Math.round(ret.futureValue))}</p>
      <p class="note">That is the projected balance at 65 before inflation and taxes — not a promise, a planning number.
      Raising the contribution to ${money(750)}/month lifts it to <strong>${money(Math.round(retirement(42800, 750, 31).futureValue))}</strong>.</p>
      <label class="inline-label">Monthly contribution: $<input type="number" id="calc-ret" value="550" min="0" step="50"></label>
      <p class="note" id="calc-ret-out"></p>
    </div>
  </div>`;
}

export function afterCalculators() {
  const incomeInput = document.getElementById('calc-income');
  if (incomeInput) incomeInput.addEventListener('input', () => {
    const v = parseFloat(incomeInput.value) || 0;
    const r = fiftyThirtyTwenty(v);
    document.getElementById('calc-503020').textContent = 'Needs $' + Math.round(r.needs).toLocaleString('en-US') + ' · wants $' + Math.round(r.wants).toLocaleString('en-US') + ' · savings $' + Math.round(r.savings).toLocaleString('en-US') + '.';
  });
  const extraInput = document.getElementById('calc-extra');
  if (extraInput) extraInput.addEventListener('input', () => {
    const v = parseFloat(extraInput.value) || 0;
    const sb = snowball(v);
    document.getElementById('calc-snowball').textContent = 'With $' + v + ' extra: debt-free in ' + sb.months + ' months, $' + sb.totalInterest.toFixed(2) + ' interest.';
  });
  const retInput = document.getElementById('calc-ret');
  if (retInput) retInput.addEventListener('input', () => {
    const v = parseFloat(retInput.value) || 0;
    const r = retirement(42800, v, 31);
    document.getElementById('calc-ret-out').textContent = 'At $' + v + '/month: projected $' + Math.round(r.futureValue).toLocaleString('en-US') + ' at age 65.';
  });
}

// ---------------- Reports ----------------

export function viewReports() {
  const t = totals();
  const rows = categoryRows().sort((a, b) => b.spent - a.spent);
  const cmp = monthComparison();
  const avgSpent = Math.round(trend().reduce((s, m) => s + m.spent, 0) / 6);
  const topCat = rows[0];
  const over = rows.filter(r => r.pct > 1);
  return `
  <h1>Reports — November 2026</h1>
  <p class="lede">The month in numbers, and how it compares with October and the six-month average.</p>

  <div class="kpis">
    ${kpi('November spending', money(t.spent), 'vs ' + money(cmp.prev.spent) + ' in October (+' + money(cmp.diff) + ', +' + cmp.diffPct.toFixed(1) + '%)', 'amber')}
    ${kpi('6-month average', money(avgSpent), 'Nov is ' + money(t.spent - avgSpent) + ' above average', '')}
    ${kpi('Savings rate', pct(t.saved / t.income), money(t.saved) + ' of ' + money(t.income) + ' income', 'green')}
    ${kpi('Top category', money(topCat.spent) + ' ' + topCat.label, pct(topCat.spent / t.spent) + ' of all spending', '')}
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-head"><h2>Income vs spending — 6 months</h2></div>
      <canvas id="report-trend" class="trend" width="560" height="240"></canvas>
      <table class="tbl"><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Saved</th></tr></thead><tbody>
      ${trend().map(m => `<tr${m.month === 'Nov' ? ' class="total-row"' : ''}><td>${m.month} 2026</td><td class="num">${money(m.income)}</td><td class="num">${money(m.spent)}</td><td class="num">${money(m.income - m.spent)}</td></tr>`).join('')}
      </tbody></table>
      <p class="note">November’s $1,919 net = ${money(1150)} already moved to savings + ${money(769)} still unallocated.</p>
    </div>
    <div class="card">
      <div class="card-head"><h2>Spending by category</h2></div>
      <canvas id="report-bars" class="bars"></canvas>
      <table class="tbl"><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Budget</th><th class="num">Share</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td>${catDot(r.color)} ${r.label}</td><td class="num">${money(r.spent)}</td><td class="num">${money(r.budget)}</td><td class="num">${pct(r.spent / t.spent)}</td></tr>`).join('')}
      </tbody></table>
    </div>
  </div>

  <div class="card">
    <h2>What the numbers say</h2>
    <ul class="insights">
      <li><strong>Housing dominates:</strong> ${money(topCat.spent)} (${pct(topCat.spent / t.spent)}) — fixed, nothing to cut here. The lever is everything below it.</li>
      <li><strong>Only one budget broke:</strong> ${over.length ? over.map(r => r.label + ' (+' + money(r.spent - r.budget) + ')').join(', ') : 'none'} — the other 11 came in under, by ${money(rows.filter(r => r.pct <= 1).reduce((s, r) => s + (r.budget - r.spent), 0))} combined.</li>
      <li><strong>November vs October:</strong> spending rose ${money(cmp.diff)} (+${cmp.diffPct.toFixed(1)}%). The drivers: Thanksgiving groceries, Leo’s birthday lunch and the concert tickets — all one-offs, not a trend.</li>
      <li><strong>Savings rate ${pct(t.saved / t.income)}:</strong> below the 20% rule of thumb, because needs run at 58.8% of income. The family’s answer is a lean wants budget (13.0%) rather than a smaller emergency fund.</li>
      <li><strong>December outlook:</strong> ${money(billsDue().unpaidTotal)} in bills is already scheduled, and the ${money(t.remaining)} unallocated from November sweeps into savings on Dec 1.</li>
    </ul>
  </div>`;
}

export function afterReports() {
  const tr = document.getElementById('report-trend');
  if (tr) drawTrend(tr, trend());
  const bars = document.getElementById('report-bars');
  if (bars) drawBars(bars, categoryRows().sort((a, b) => b.spent - a.spent));
}
