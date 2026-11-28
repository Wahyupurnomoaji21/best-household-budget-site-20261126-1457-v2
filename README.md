# best-household-budget-site-20261126-1457-v2

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Wahyupurnomoaji21/best-household-budget-site-20261126-1457-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Wahyupurnomoaji21/best-household-budget-site-20261126-1457-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**Bennett Family Budget** — a household budget site that really works. Daniel & Priya Bennett, with Maya (7) and Leo (4),
earn **$7,420/month**, spend **$5,501**, save **$1,150** and have **$769** left unallocated. Every number on every page
comes from the same 61 real November 2026 transactions, and every control does something: add, edit, delete, search and
filter transactions; edit any budget; tick December bills paid; add savings to a goal or start a new one; run four live
calculators — all with instant recalculation, saved in the browser.

## Pages

- **Dashboard** — income / spent / saved / remaining cards, a spending donut and a 6-month income-vs-spending chart
  (hand-drawn canvas), budgets to watch, December bills, goals at a glance, latest transactions.
- **Transactions** — the full 61-row table with a working add form, live search, category + sort filters, edit and delete,
  and a reset to the demo data.
- **Budgets** — 12 categories with spent vs. budget, progress bars and a working budget editor. Only Dining Out is over
  (by $10); the family is $189 under budget overall.
- **Bills** — December's 13 bills with due dates, autopay flags and paid toggles: $3,153.60 still to pay, $27.48 already
  settled, mortgage ($1,650) due Dec 1.
- **Goals** — Emergency Fund ($11,300 of $18,000), Kyoto Family Trip ($3,950 of $6,200), New Roof Fund ($2,400 of $9,500)
  and Kids' College Fund ($7,800 of $25,000), each with a computed finish date. Add savings or create a new goal.
- **Calculators** — the 50/30/20 rule (needs run hot at 58.8% — childcare and the mortgage), a debt snowball
  (debt-free in 29 months with $150 extra, saving $1,177 in interest), an emergency-fund planner (2.6 months covered)
  and a retirement projection ($42800 saved, $550/month → ~$867,000 at 65 at 6%).
- **Reports** — 6-month trend table, spending by category, November vs October (+$81, +1.5%) and five written insights.

## Run it

```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080
```

No build step, no network: the site is static files under `app/` (`index.html`, `style.css`, `data.js`, `store.js`,
`views.js`, `charts.js`, `calculators.js`, `app.js`). `main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

![Dashboard](screenshots/1-dashboard.jpg)
![Budgets](screenshots/2-budgets.jpg)
![Bills](screenshots/3-bills.jpg)
![Dashboard on phone](screenshots/4-dashboard-phone.jpg)
