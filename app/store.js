// Store: the household's live state. Transactions, budgets, bills and goals
// start from data.js, then the family's own edits are kept in localStorage
// (the site is fully offline — nothing ever leaves the browser).
// Every total on every page is derived here, from the same rows.

import { CATEGORIES, TRANSACTIONS, BILLS, GOALS, DEBTS, MONTHLY_INCOME, MONTHLY_SAVED, TREND } from './data.js';

const KEY = 'bennett-budget-v2';

function loadSaved() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

const saved = loadSaved() || {};

export const state = {
  transactions: saved.transactions || TRANSACTIONS.slice(),
  budgets: saved.budgets || Object.fromEntries(CATEGORIES.map(c => [c.id, c.budget])),
  bills: saved.bills || BILLS.map(b => ({ ...b })),
  goals: saved.goals || GOALS.map(g => ({ ...g })),
  savedMonthly: saved.savedMonthly ?? MONTHLY_SAVED,
};

export function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      transactions: state.transactions,
      budgets: state.budgets,
      bills: state.bills,
      goals: state.goals,
      savedMonthly: state.savedMonthly,
    }));
  } catch { /* private mode: keep working in memory */ }
}

export function resetDemo() {
  state.transactions = TRANSACTIONS.slice();
  state.budgets = Object.fromEntries(CATEGORIES.map(c => [c.id, c.budget]));
  state.bills = BILLS.map(b => ({ ...b }));
  state.goals = GOALS.map(g => ({ ...g }));
  state.savedMonthly = MONTHLY_SAVED;
  persist();
}

// ---- derived figures (single source of truth for the whole site) ----

export function spentByCategory() {
  const out = Object.fromEntries(CATEGORIES.map(c => [c.id, 0]));
  for (const t of state.transactions) {
    if (out[t.cat] !== undefined) out[t.cat] += t.amount;
  }
  return out;
}

export function totalSpent() {
  return state.transactions.reduce((s, t) => s + t.amount, 0);
}

export function totals() {
  const spent = totalSpent();
  const saved = state.savedMonthly;
  return {
    income: MONTHLY_INCOME,
    spent,
    saved,
    remaining: MONTHLY_INCOME - spent - saved,
    budgetTotal: CATEGORIES.reduce((s, c) => s + (state.budgets[c.id] || 0), 0),
    txCount: state.transactions.length,
  };
}

export function categoryRows() {
  const spent = spentByCategory();
  return CATEGORIES.map(c => ({
    ...c,
    budget: state.budgets[c.id] ?? c.budget,
    spent: spent[c.id],
    left: (state.budgets[c.id] ?? c.budget) - spent[c.id],
    pct: spent[c.id] / (state.budgets[c.id] ?? c.budget),
  }));
}

export function billsDue() {
  const unpaid = state.bills.filter(b => !b.paid);
  return {
    unpaid,
    paid: state.bills.filter(b => b.paid),
    unpaidTotal: unpaid.reduce((s, b) => s + b.amount, 0),
    next: unpaid.slice().sort((a, b) => a.due.localeCompare(b.due))[0] || null,
  };
}

export function goalsSummary() {
  return {
    saved: state.goals.reduce((s, g) => s + g.saved, 0),
    target: state.goals.reduce((s, g) => s + g.target, 0),
  };
}

export function monthComparison() {
  const oct = TREND[TREND.length - 2];
  const nov = totals();
  return { prev: oct, now: { spent: nov.spent, income: nov.income }, diff: nov.spent - oct.spent, diffPct: (nov.spent - oct.spent) / oct.spent * 100 };
}

export function debts() { return DEBTS; }
export function trend() { return TREND; }

// ---- mutations (all re-render through the router) ----

export function addTransaction(t) {
  state.transactions.push({ id: 'u' + Date.now().toString(36), ...t });
  persist();
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter(t => t.id !== id);
  persist();
}

export function updateTransaction(id, patch) {
  const t = state.transactions.find(x => x.id === id);
  if (t) Object.assign(t, patch);
  persist();
}

export function setBudget(catId, amount) {
  state.budgets[catId] = amount;
  persist();
}

export function toggleBill(id) {
  const b = state.bills.find(x => x.id === id);
  if (b) b.paid = !b.paid;
  persist();
}

export function addToGoal(id, amount) {
  const g = state.goals.find(x => x.id === id);
  if (g) g.saved = Math.min(g.target, g.saved + amount);
  persist();
}

export function addGoal(g) {
  state.goals.push({ id: 'g' + Date.now().toString(36), ...g });
  persist();
}

export function setSavedMonthly(amount) {
  state.savedMonthly = amount;
  persist();
}

// ---- formatting helpers ----

export function money(n, cents = false) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
}

export function money2(n) { return money(n, true); }

export function pct(n) { return Math.round(n * 100) + '%'; }

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function daysUntil(iso, from = new Date(2026, 10, 29)) {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round((new Date(y, m - 1, d) - from) / 86400000);
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
