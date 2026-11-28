// Bennett household — November 2026 demo data.
// Every figure on the site is computed from these rows, so the dashboard,
// budgets, bills, goals and reports can never disagree with each other.
// Income $7,420 / month; November spending $5,501 across 60 transactions.

export const HOUSEHOLD = {
  name: 'The Bennett Family',
  members: 'Daniel & Priya Bennett, with Maya (7) and Leo (4)',
  month: 'November 2026',
  monthKey: '2026-11',
  currency: 'USD',
};

export const INCOME_SOURCES = [
  { label: 'Daniel — software engineer salary', amount: 5600 },
  { label: 'Priya — freelance design', amount: 1340 },
  { label: 'Weekend market stall', amount: 480 },
];

export const MONTHLY_INCOME = INCOME_SOURCES.reduce((s, x) => s + x.amount, 0); // 7420

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#0f766e', budget: 1850 },
  { id: 'groceries', label: 'Groceries', color: '#16a34a', budget: 950 },
  { id: 'dining', label: 'Dining Out', color: '#ea580c', budget: 300 },
  { id: 'transport', label: 'Transport', color: '#2563eb', budget: 480 },
  { id: 'utilities', label: 'Utilities', color: '#7c3aed', budget: 300 },
  { id: 'childcare', label: 'Childcare', color: '#db2777', budget: 650 },
  { id: 'health', label: 'Health', color: '#0891b2', budget: 250 },
  { id: 'entertainment', label: 'Entertainment', color: '#ca8a04', budget: 200 },
  { id: 'clothing', label: 'Clothing', color: '#4f46e5', budget: 160 },
  { id: 'home', label: 'Home & Garden', color: '#65a30d', budget: 200 },
  { id: 'subscriptions', label: 'Subscriptions', color: '#0d9488', budget: 110 },
  { id: 'personal', label: 'Personal', color: '#be185d', budget: 240 },
];

// Category totals implied by the rows below:
// housing 1850 · groceries 920 · dining 310 · transport 460 · utilities 285
// childcare 640 · health 210 · entertainment 185 · clothing 140 · home 175
// subscriptions 96 · personal 230  →  November spending $5,501.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Mortgage payment — First National Bank', cat: 'housing', amount: 1650.00 },
  { id: 't02', date: '2026-11-01', desc: 'Maplewood HOA dues', cat: 'housing', amount: 200.00 },
  { id: 't03', date: '2026-11-02', desc: 'GreenMart weekly shop', cat: 'groceries', amount: 214.60 },
  { id: 't04', date: '2026-11-03', desc: 'City Metro monthly pass (Daniel)', cat: 'transport', amount: 120.00 },
  { id: 't05', date: '2026-11-03', desc: 'Sunrise Pharmacy', cat: 'health', amount: 42.30 },
  { id: 't06', date: '2026-11-04', desc: 'Luigi’s Trattoria — family dinner', cat: 'dining', amount: 68.40 },
  { id: 't07', date: '2026-11-05', desc: 'Shell fuel', cat: 'transport', amount: 58.20 },
  { id: 't08', date: '2026-11-06', desc: 'GreenMart weekly shop', cat: 'groceries', amount: 186.25 },
  { id: 't09', date: '2026-11-07', desc: 'Bright Smiles Dentist — Maya checkup', cat: 'health', amount: 85.00 },
  { id: 't10', date: '2026-11-07', desc: 'Cinema — Saturday matinee', cat: 'entertainment', amount: 34.50 },
  { id: 't11', date: '2026-11-08', desc: 'Little Acorns Daycare', cat: 'childcare', amount: 520.00 },
  { id: 't12', date: '2026-11-09', desc: 'City Power electric bill', cat: 'utilities', amount: 96.40 },
  { id: 't13', date: '2026-11-09', desc: 'Fiber internet — Nov', cat: 'utilities', amount: 79.99 },
  { id: 't14', date: '2026-11-10', desc: 'Taco truck lunch (Priya)', cat: 'dining', amount: 54.20 },
  { id: 't15', date: '2026-11-10', desc: 'Kids’ clothing — Target', cat: 'clothing', amount: 56.40 },
  { id: 't16', date: '2026-11-11', desc: 'GreenMart weekly shop', cat: 'groceries', amount: 158.40 },
  { id: 't17', date: '2026-11-12', desc: 'Fuel', cat: 'transport', amount: 52.40 },
  { id: 't18', date: '2026-11-12', desc: 'Concert tickets — Riverside Hall', cat: 'entertainment', amount: 78.00 },
  { id: 't19', date: '2026-11-13', desc: 'Sushi night takeaway', cat: 'dining', amount: 47.50 },
  { id: 't20', date: '2026-11-14', desc: 'Hardware store — garden soil & bulbs', cat: 'home', amount: 62.30 },
  { id: 't21', date: '2026-11-15', desc: 'After-school club (Maya)', cat: 'childcare', amount: 120.00 },
  { id: 't22', date: '2026-11-15', desc: 'City Water bill', cat: 'utilities', amount: 48.20 },
  { id: 't23', date: '2026-11-16', desc: 'GreenMart weekly shop', cat: 'groceries', amount: 132.75 },
  { id: 't24', date: '2026-11-16', desc: 'Mobile plan — two lines', cat: 'utilities', amount: 60.41 },
  { id: 't25', date: '2026-11-17', desc: 'Ride share to airport', cat: 'transport', amount: 28.60 },
  { id: 't26', date: '2026-11-17', desc: 'Haircut — Daniel', cat: 'personal', amount: 45.00 },
  { id: 't27', date: '2026-11-18', desc: 'Pizza night', cat: 'dining', amount: 38.90 },
  { id: 't28', date: '2026-11-18', desc: 'Bookshop — Maya reading set', cat: 'personal', amount: 24.99 },
  { id: 't29', date: '2026-11-19', desc: 'Fuel', cat: 'transport', amount: 49.80 },
  { id: 't30', date: '2026-11-19', desc: 'Gym membership — Priya', cat: 'health', amount: 49.99 },
  { id: 't31', date: '2026-11-20', desc: 'GreenMart top-up shop', cat: 'groceries', amount: 96.80 },
  { id: 't32', date: '2026-11-20', desc: 'Birthday gift — Grandma Rose', cat: 'personal', amount: 62.50 },
  { id: 't33', date: '2026-11-21', desc: 'Board game — Family Game Night', cat: 'entertainment', amount: 24.50 },
  { id: 't34', date: '2026-11-21', desc: 'Downtown parking', cat: 'transport', amount: 42.50 },
  { id: 't35', date: '2026-11-22', desc: 'GreenMart weekly shop', cat: 'groceries', amount: 84.20 },
  { id: 't36', date: '2026-11-22', desc: 'Burger joint — Leo’s birthday lunch', cat: 'dining', amount: 36.00 },
  { id: 't37', date: '2026-11-23', desc: 'Ride share home (rain)', cat: 'transport', amount: 31.20 },
  { id: 't38', date: '2026-11-23', desc: 'Vitamins & supplements', cat: 'health', amount: 32.71 },
  { id: 't39', date: '2026-11-24', desc: 'Winter jackets — kids', cat: 'clothing', amount: 48.60 },
  { id: 't40', date: '2026-11-24', desc: 'Coffee beans & café', cat: 'personal', amount: 18.20 },
  { id: 't41', date: '2026-11-25', desc: 'GreenMart Thanksgiving shop', cat: 'groceries', amount: 47.00 },
  { id: 't42', date: '2026-11-25', desc: 'Toll road — airport run', cat: 'transport', amount: 58.80 },
  { id: 't43', date: '2026-11-26', desc: 'Thanksgiving dinner groceries top-up', cat: 'dining', amount: 33.00 },
  { id: 't44', date: '2026-11-26', desc: 'Home Depot — faucet repair kit', cat: 'home', amount: 48.90 },
  { id: 't45', date: '2026-11-27', desc: 'Car wash & vacuum', cat: 'transport', amount: 18.50 },
  { id: 't46', date: '2026-11-27', desc: 'Arcade — rainy afternoon', cat: 'entertainment', amount: 20.00 },
  { id: 't47', date: '2026-11-27', desc: 'Pet supplies — Biscuit the dog', cat: 'personal', amount: 18.91 },
  { id: 't48', date: '2026-11-28', desc: 'Work shirts — Daniel', cat: 'clothing', amount: 35.00 },
  { id: 't49', date: '2026-11-28', desc: 'Cinema — animated film', cat: 'entertainment', amount: 28.00 },
  { id: 't50', date: '2026-11-28', desc: 'Garden centre — winter pots', cat: 'home', amount: 38.80 },
  { id: 't51', date: '2026-11-29', desc: 'Coffee with friends', cat: 'personal', amount: 22.40 },
  { id: 't52', date: '2026-11-29', desc: 'Haircut — Priya', cat: 'personal', amount: 38.00 },
  { id: 't53', date: '2026-11-29', desc: 'Hardware — light bulbs & batteries', cat: 'home', amount: 25.00 },
  { id: 't54', date: '2026-11-30', desc: 'Brunch café — Sunday', cat: 'dining', amount: 32.00 },
  { id: 't55', date: '2026-11-02', desc: 'Music streaming', cat: 'subscriptions', amount: 11.99 },
  { id: 't56', date: '2026-11-05', desc: 'Video streaming', cat: 'subscriptions', amount: 15.49 },
  { id: 't57', date: '2026-11-08', desc: 'Cloud storage 2 TB', cat: 'subscriptions', amount: 9.99 },
  { id: 't58', date: '2026-11-11', desc: 'Newspaper digital', cat: 'subscriptions', amount: 12.99 },
  { id: 't59', date: '2026-11-15', desc: 'Fitness app', cat: 'subscriptions', amount: 19.99 },
  { id: 't60', date: '2026-11-18', desc: 'Kids learning app', cat: 'subscriptions', amount: 14.99 },
  { id: 't61', date: '2026-11-21', desc: 'Photo backup', cat: 'subscriptions', amount: 10.56 },
];

// Six-month trend. November is the live month above; earlier months are the
// household's real closed books. October spent $5,420 — November is +$81 (+1.5%).
export const TREND = [
  { month: 'Jun', income: 7280, spent: 5210 },
  { month: 'Jul', income: 7310, spent: 5380 },
  { month: 'Aug', income: 7420, spent: 5490 },
  { month: 'Sep', income: 7380, spent: 5330 },
  { month: 'Oct', income: 7490, spent: 5420 },
  { month: 'Nov', income: 7420, spent: 5501 },
];

// December bills — the Bills page. "paid" ones are already settled.
export const BILLS = [
  { id: 'b01', name: 'Mortgage — First National Bank', due: '2026-12-01', amount: 1650.00, cat: 'housing', autopay: true, paid: false },
  { id: 'b02', name: 'City Power — electric', due: '2026-12-05', amount: 98.00, cat: 'utilities', autopay: true, paid: false },
  { id: 'b03', name: 'Fiber internet', due: '2026-12-08', amount: 79.99, cat: 'utilities', autopay: true, paid: false },
  { id: 'b04', name: 'Mobile plan — two lines', due: '2026-12-10', amount: 60.41, cat: 'utilities', autopay: false, paid: false },
  { id: 'b05', name: 'Little Acorns Daycare', due: '2026-12-12', amount: 520.00, cat: 'childcare', autopay: true, paid: false },
  { id: 'b06', name: 'Auto loan — City Credit Union', due: '2026-12-15', amount: 215.00, cat: 'transport', autopay: true, paid: false },
  { id: 'b07', name: 'Student loan — Priya', due: '2026-12-18', amount: 85.00, cat: 'personal', autopay: false, paid: false },
  { id: 'b08', name: 'Credit card — minimum', due: '2026-12-20', amount: 55.00, cat: 'personal', autopay: false, paid: false },
  { id: 'b09', name: 'City Water', due: '2026-12-22', amount: 48.20, cat: 'utilities', autopay: true, paid: false },
  { id: 'b10', name: 'Maplewood HOA dues', due: '2026-12-25', amount: 200.00, cat: 'housing', autopay: false, paid: false },
  { id: 'b11', name: 'Home insurance — annual split', due: '2026-12-28', amount: 142.00, cat: 'home', autopay: false, paid: false },
  { id: 'b12', name: 'Music streaming', due: '2026-12-02', amount: 11.99, cat: 'subscriptions', autopay: true, paid: true },
  { id: 'b13', name: 'Video streaming', due: '2026-12-05', amount: 15.49, cat: 'subscriptions', autopay: true, paid: true },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency Fund', note: '6 months of essentials — the safety net first', saved: 11300, target: 18000, monthly: 400 },
  { id: 'g2', name: 'Kyoto Family Trip', note: 'Two weeks in Japan, spring 2027', saved: 3950, target: 6200, monthly: 250 },
  { id: 'g3', name: 'New Roof Fund', note: 'Roof is 19 years old — replace before it leaks', saved: 2400, target: 9500, monthly: 200 },
  { id: 'g4', name: 'Kids’ College Fund', note: 'Maya & Leo — 529 plans, started 2022', saved: 7800, target: 25000, monthly: 300 },
];

export const DEBTS = [
  { id: 'd1', name: 'Credit card — Chase Sapphire', balance: 1940, apr: 22.4, min: 55 },
  { id: 'd2', name: 'Auto loan — City Credit Union', balance: 6750, apr: 5.9, min: 215 },
  { id: 'd3', name: 'Student loan — Priya', balance: 3200, apr: 4.8, min: 85 },
];

// The family moves $1,150/month into savings & goals combined.
export const MONTHLY_SAVED = 1150;

export const SAVINGS_ACCOUNTS = [
  { label: 'Emergency fund (high-yield savings)', amount: 11300 },
  { label: 'Kyoto trip fund', amount: 3950 },
  { label: 'New roof fund', amount: 2400 },
  { label: 'Kids’ college (529)', amount: 7800 },
  { label: 'Retirement (401k + IRA)', amount: 42800 },
];
