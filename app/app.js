// App: hash router + render loop. Seven pages, one shell:
// Dashboard · Transactions · Budgets · Bills · Goals · Calculators · Reports.
// Every page re-renders from the store, so an edit anywhere updates
// every total everywhere. No network, no framework.

import {
  viewDashboard, afterDashboard,
  viewTransactions, afterTransactions,
  viewBudgets, afterBudgets,
  viewBills, afterBills,
  viewGoals, afterGoals,
  viewCalculators, afterCalculators,
  viewReports, afterReports,
} from './views.js';

const ROUTES = {
  '': { title: 'Dashboard', render: viewDashboard, after: afterDashboard },
  'transactions': { title: 'Transactions', render: viewTransactions, after: afterTransactions },
  'budgets': { title: 'Budgets', render: viewBudgets, after: afterBudgets },
  'bills': { title: 'Bills & reminders', render: viewBills, after: afterBills },
  'goals': { title: 'Savings goals', render: viewGoals, after: afterGoals },
  'calculators': { title: 'Calculators', render: viewCalculators, after: afterCalculators },
  'reports': { title: 'Reports', render: viewReports, after: afterReports },
};

const app = document.getElementById('app');
const nav = document.getElementById('nav');

function route() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES[hash] ? hash : '';
}

function render(keepFocus = false) {
  const key = route();
  const page = ROUTES[key];
  const active = document.activeElement;
  const focusId = keepFocus && active && active.id ? active.id : null;
  const focusVal = keepFocus && active && 'value' in active ? active.value : null;
  const selStart = keepFocus && active && active.selectionStart !== undefined ? active.selectionStart : null;

  app.innerHTML = page.render();
  document.title = page.title + ' — Bennett Family Budget';
  nav.querySelectorAll('a').forEach(a => {
    a.classList.toggle('active', a.dataset.route === key);
  });
  page.after((keep) => render(!!keep));
  window.scrollTo(0, 0);

  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) {
      el.focus();
      if (focusVal !== null) el.value = focusVal;
      if (selStart !== null && el.setSelectionRange) {
        try { el.setSelectionRange(selStart, selStart); } catch { /* not a text field */ }
      }
    }
  }
}

window.addEventListener('hashchange', () => render(false));
render(false);
