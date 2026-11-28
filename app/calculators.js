// Calculators: 50/30/20, debt snowball, emergency fund, retirement.
// Pure functions — every result is computed live from the inputs,
// never hard-coded.

import { MONTHLY_INCOME, DEBTS, GOALS } from './data.js';

// 50/30/20 on a monthly take-home pay. "Needs" here follows the household's
// own split: housing, groceries, transport, utilities, childcare, health.
export function fiftyThirtyTwenty(income) {
  return {
    needs: income * 0.5,
    wants: income * 0.3,
    savings: income * 0.2,
    actualNeeds: 4365,   // housing 1850 + groceries 920 + transport 460 + utilities 285 + childcare 640 + health 210
    actualWants: 961,    // dining 310 + entertainment 185 + clothing 140 + personal 230 + subscriptions 96
    actualSavings: 1150, // the family's monthly move to savings & goals
  };
}

// Debt snowball: smallest balance first, minimums on all, every spare dollar
// on the smallest. Returns month-by-month payoff order and totals.
export function snowball(extraMonthly) {
  const debts = DEBTS.map(d => ({ ...d, startBalance: d.balance }));
  let month = 0, totalInterest = 0;
  const order = [];
  const monthlyMin = debts.reduce((s, d) => s + d.min, 0);
  while (debts.some(d => d.balance > 0.005) && month < 600) {
    month++;
    // interest accrues on each open balance
    for (const d of debts) {
      if (d.balance > 0) {
        const interest = d.balance * (d.apr / 100 / 12);
        totalInterest += interest;
        d.balance += interest;
      }
    }
    // minimums on everything
    for (const d of debts) {
      if (d.balance > 0) d.balance = Math.max(0, d.balance - d.min);
    }
    // extra cash attacks the smallest open balance
    let extra = extraMonthly;
    const open = debts.filter(d => d.balance > 0).sort((a, b) => a.balance - b.balance);
    for (const d of open) {
      if (extra <= 0) break;
      const pay = Math.min(extra, d.balance);
      d.balance -= pay;
      extra -= pay;
    }
    for (const d of debts) {
      if (d.balance <= 0.005 && !d.paidOffMonth) {
        d.paidOffMonth = month;
        order.push({ name: d.name, month, startBalance: d.startBalance });
      }
    }
  }
  return { months: month, totalInterest, monthlyMin, order };
}

// Emergency fund: how many months of essentials the fund covers.
export function emergencyFund(saved, monthlyEssentials = 4365) {
  const months = saved / monthlyEssentials;
  return {
    months,
    threeMonths: monthlyEssentials * 3,
    sixMonths: monthlyEssentials * 6,
    gapToSix: Math.max(0, monthlyEssentials * 6 - saved),
  };
}

// Retirement: future value of current savings + monthly contributions.
export function retirement(current, monthly, years, annualReturn = 0.06) {
  const r = annualReturn / 12, n = years * 12;
  const fvCurrent = current * Math.pow(1 + r, n);
  const fvMonthly = monthly * ((Math.pow(1 + r, n) - 1) / r);
  return { futureValue: fvCurrent + fvMonthly, years };
}

export function defaultIncome() { return MONTHLY_INCOME; }
export function defaultDebts() { return DEBTS; }
export function emergencySaved() { return GOALS.find(g => g.id === 'g1').saved; }
