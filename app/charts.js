// Charts: hand-drawn canvas donut + monthly bar trend. No libraries,
// no network — just 2D canvas and the household's own numbers.

export function drawDonut(canvas, rows) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 300, H = canvas.clientHeight || 300;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 14, r = R * 0.58;
  const total = rows.reduce((s, x) => s + x.spent, 0) || 1;
  let a = -Math.PI / 2;
  for (const row of rows) {
    const sweep = (row.spent / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R, a, a + sweep);
    ctx.arc(cx, cy, r, a + sweep, a, true);
    ctx.closePath();
    ctx.fillStyle = row.color;
    ctx.fill();
    a += sweep;
  }
  ctx.fillStyle = '#0f172a';
  ctx.font = '700 26px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('$' + Math.round(total).toLocaleString('en-US'), cx, cy - 2);
  ctx.fillStyle = '#64748b';
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillText('spent in November', cx, cy + 20);
}

export function drawTrend(canvas, months) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 560, H = canvas.clientHeight || 240;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);
  const padL = 46, padB = 26, padT = 12;
  const max = Math.max(...months.map(m => m.income), ...months.map(m => m.spent)) * 1.08;
  const plotW = W - padL - 12, plotH = H - padT - padB;
  ctx.strokeStyle = '#e2e8f0'; ctx.fillStyle = '#94a3b8';
  ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const v = max * i / 4, y = padT + plotH - (plotH * i / 4);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - 12, y); ctx.stroke();
    ctx.fillText('$' + Math.round(v / 1000 * 10) / 10 + 'k', padL - 6, y + 4);
  }
  const slot = plotW / months.length, bw = 22;
  months.forEach((m, i) => {
    const x0 = padL + i * slot + slot / 2;
    const hI = (m.income / max) * plotH, hS = (m.spent / max) * plotH;
    ctx.fillStyle = '#0f766e';
    ctx.fillRect(x0 - bw - 3, padT + plotH - hI, bw, hI);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(x0 + 3, padT + plotH - hS, bw, hS);
    ctx.fillStyle = '#334155'; ctx.textAlign = 'center';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(m.month, x0, H - 8);
  });
  // legend
  ctx.textAlign = 'left'; ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#0f766e'; ctx.fillRect(W - 168, 4, 10, 10);
  ctx.fillStyle = '#334155'; ctx.fillText('Income', W - 154, 13);
  ctx.fillStyle = '#f59e0b'; ctx.fillRect(W - 96, 4, 10, 10);
  ctx.fillStyle = '#334155'; ctx.fillText('Spent', W - 82, 13);
}

export function drawBars(canvas, rows) {
  // Horizontal category bars for the Reports page.
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 560, H = rows.length * 34 + 10;
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.height = H + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);
  const max = Math.max(...rows.map(r => r.spent));
  rows.forEach((r, i) => {
    const y = 8 + i * 34;
    ctx.fillStyle = '#334155'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(r.label, 0, y + 11);
    const bw = (r.spent / max) * (W - 210);
    ctx.fillStyle = r.color;
    ctx.fillRect(120, y, Math.max(bw, 2), 16);
    ctx.fillStyle = '#0f172a'; ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText('$' + Math.round(r.spent).toLocaleString('en-US'), 128 + Math.max(bw, 2), y + 12);
  });
}
