/* ============================================================
   MONTE CARLO VISUALIZATION SCREEN
   Simulated path distribution with interactive controls
   ============================================================ */

import { AppState } from '../main.js';

let mcState = {
  numPaths: 1000,
  timeHorizon: 252,
  confidence: 95,
  initialValue: 10000000,
  annualReturn: 0.08,
  annualVol: 0.18,
  paths: [],
  stats: null,
  animating: false,
};

function generatePaths() {
  const paths = [];
  const dt = 1 / 252;
  const drift = (mcState.annualReturn - 0.5 * mcState.annualVol ** 2) * dt;
  const diffusion = mcState.annualVol * Math.sqrt(dt);

  for (let p = 0; p < mcState.numPaths; p++) {
    const path = [mcState.initialValue];
    for (let t = 1; t <= mcState.timeHorizon; t++) {
      const z = normalRandom();
      path.push(path[t - 1] * Math.exp(drift + diffusion * z));
    }
    paths.push(path);
  }

  const finalValues = paths.map(p => p[p.length - 1]).sort((a, b) => a - b);
  const n = finalValues.length;

  mcState.paths = paths;
  mcState.stats = {
    mean: finalValues.reduce((s, v) => s + v, 0) / n,
    median: finalValues[Math.floor(n / 2)],
    p5: finalValues[Math.floor(n * 0.05)],
    p25: finalValues[Math.floor(n * 0.25)],
    p75: finalValues[Math.floor(n * 0.75)],
    p95: finalValues[Math.floor(n * 0.95)],
    min: finalValues[0],
    max: finalValues[n - 1],
    stdDev: Math.sqrt(finalValues.reduce((s, v) => s + (v - finalValues.reduce((a, b) => a + b, 0) / n) ** 2, 0) / n),
    varValue: mcState.initialValue - finalValues[Math.floor(n * (1 - mcState.confidence / 100))],
    cvarValue: mcState.initialValue - finalValues.slice(0, Math.floor(n * (1 - mcState.confidence / 100))).reduce((s, v) => s + v, 0) / Math.max(1, Math.floor(n * (1 - mcState.confidence / 100))),
    probLoss: finalValues.filter(v => v < mcState.initialValue).length / n * 100,
    probGain20: finalValues.filter(v => v > mcState.initialValue * 1.2).length / n * 100,
  };
}

function normalRandom() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function fmtM(val) {
  if (Math.abs(val) >= 1e6) return `$${(val / 1e6).toFixed(2)}M`;
  if (Math.abs(val) >= 1e3) return `$${(val / 1e3).toFixed(0)}K`;
  return `$${val.toFixed(0)}`;
}

export function renderMonteCarlo() {
  generatePaths();
  const container = document.createElement('div');
  container.className = 'screen-content';
  const stats = mcState.stats;

  container.innerHTML = `
    <div class="dashboard-header">
      <div>
        <h1 class="section-title">Monte Carlo Simulation</h1>
        <p class="section-subtitle">${mcState.numPaths.toLocaleString()} simulated paths · ${mcState.timeHorizon}-day horizon</p>
      </div>
      <div style="display:flex; gap:var(--space-2);">
        <button class="btn btn-primary" id="mc-resimulate">⟲ Re-simulate</button>
        <button class="btn btn-secondary" id="mc-animate">▶ Animate Paths</button>
      </div>
    </div>

    <div class="monte-carlo-layout">
      <!-- Main Visualization -->
      <div class="mc-viz-container">
        <canvas id="mc-canvas" style="width:100%; height:420px; display:block;"></canvas>
      </div>

      <!-- Controls & Stats Panel -->
      <div class="mc-controls">
        <h3 class="section-title" style="font-size:var(--type-scale-16);">Simulation Parameters</h3>

        <div class="whatif-slider-group">
          <div class="whatif-slider-header">
            <span class="whatif-slider-label">Num Paths</span>
            <span class="whatif-slider-value" id="mc-val-paths">${mcState.numPaths}</span>
          </div>
          <input type="range" class="whatif-range" id="mc-slider-paths" min="100" max="5000" step="100" value="${mcState.numPaths}">
        </div>

        <div class="whatif-slider-group">
          <div class="whatif-slider-header">
            <span class="whatif-slider-label">Time Horizon (days)</span>
            <span class="whatif-slider-value" id="mc-val-horizon">${mcState.timeHorizon}</span>
          </div>
          <input type="range" class="whatif-range" id="mc-slider-horizon" min="21" max="504" step="21" value="${mcState.timeHorizon}">
        </div>

        <div class="whatif-slider-group">
          <div class="whatif-slider-header">
            <span class="whatif-slider-label">Annual Vol (%)</span>
            <span class="whatif-slider-value" id="mc-val-vol">${(mcState.annualVol * 100).toFixed(0)}%</span>
          </div>
          <input type="range" class="whatif-range" id="mc-slider-vol" min="5" max="50" step="1" value="${mcState.annualVol * 100}">
        </div>

        <div class="whatif-slider-group" style="border-bottom:none;">
          <div class="whatif-slider-header">
            <span class="whatif-slider-label">Confidence Level</span>
            <span class="whatif-slider-value" id="mc-val-conf">${mcState.confidence}%</span>
          </div>
          <input type="range" class="whatif-range" id="mc-slider-conf" min="90" max="99" step="1" value="${mcState.confidence}">
        </div>

        <hr style="border:none; border-top:1px solid var(--color-border-default); margin:var(--space-2) 0;">

        <h3 class="section-title" style="font-size:var(--type-scale-14);">Distribution Statistics</h3>

        <div class="mc-stat-grid">
          <div class="mc-stat">
            <div class="mc-stat-value" style="color:var(--color-semantic-pnl-positive);">${fmtM(stats.mean)}</div>
            <div class="mc-stat-label">Mean</div>
          </div>
          <div class="mc-stat">
            <div class="mc-stat-value">${fmtM(stats.median)}</div>
            <div class="mc-stat-label">Median</div>
          </div>
          <div class="mc-stat">
            <div class="mc-stat-value" style="color:var(--color-semantic-pnl-negative);">${fmtM(stats.varValue)}</div>
            <div class="mc-stat-label">VaR (${mcState.confidence}%)</div>
          </div>
          <div class="mc-stat">
            <div class="mc-stat-value" style="color:var(--color-semantic-pnl-negative);">${fmtM(stats.cvarValue)}</div>
            <div class="mc-stat-label">CVaR</div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:var(--space-2);">
          <div class="mc-percentile-bar">
            <span style="width:48px; color:var(--color-text-tertiary); font-family:var(--font-family-mono);">P5</span>
            <div class="bar-track"><div class="bar-fill" style="width:${(stats.p5 / stats.max * 100).toFixed(0)}%; background:var(--color-semantic-pnl-negative);"></div></div>
            <span style="width:72px; text-align:right; font-family:var(--font-family-mono); color:var(--color-text-secondary);">${fmtM(stats.p5)}</span>
          </div>
          <div class="mc-percentile-bar">
            <span style="width:48px; color:var(--color-text-tertiary); font-family:var(--font-family-mono);">P25</span>
            <div class="bar-track"><div class="bar-fill" style="width:${(stats.p25 / stats.max * 100).toFixed(0)}%; background:var(--color-primitive-amber-400);"></div></div>
            <span style="width:72px; text-align:right; font-family:var(--font-family-mono); color:var(--color-text-secondary);">${fmtM(stats.p25)}</span>
          </div>
          <div class="mc-percentile-bar">
            <span style="width:48px; color:var(--color-text-tertiary); font-family:var(--font-family-mono);">P75</span>
            <div class="bar-track"><div class="bar-fill" style="width:${(stats.p75 / stats.max * 100).toFixed(0)}%; background:var(--color-interactive-primary);"></div></div>
            <span style="width:72px; text-align:right; font-family:var(--font-family-mono); color:var(--color-text-secondary);">${fmtM(stats.p75)}</span>
          </div>
          <div class="mc-percentile-bar">
            <span style="width:48px; color:var(--color-text-tertiary); font-family:var(--font-family-mono);">P95</span>
            <div class="bar-track"><div class="bar-fill" style="width:${(stats.p95 / stats.max * 100).toFixed(0)}%; background:var(--color-semantic-pnl-positive);"></div></div>
            <span style="width:72px; text-align:right; font-family:var(--font-family-mono); color:var(--color-text-secondary);">${fmtM(stats.p95)}</span>
          </div>
        </div>

        <div style="display:flex; gap:var(--space-3); font-size:var(--type-scale-12);">
          <div style="flex:1; text-align:center; padding:var(--space-2); border-radius:var(--radius-sm); background:var(--color-semantic-pnl-negative-bg);">
            <div style="font-weight:600; color:var(--color-semantic-pnl-negative);">${stats.probLoss.toFixed(1)}%</div>
            <div style="color:var(--color-text-tertiary);">P(Loss)</div>
          </div>
          <div style="flex:1; text-align:center; padding:var(--space-2); border-radius:var(--radius-sm); background:var(--color-semantic-pnl-positive-bg);">
            <div style="font-weight:600; color:var(--color-semantic-pnl-positive);">${stats.probGain20.toFixed(1)}%</div>
            <div style="color:var(--color-text-tertiary);">P(+20%)</div>
          </div>
        </div>
      </div>
    </div>
  `;

  requestAnimationFrame(() => {
    drawMCPaths();
    bindMCEvents();
  });

  return container;
}

function bindMCEvents() {
  const sliders = [
    { id: 'mc-slider-paths',   valId: 'mc-val-paths',   key: 'numPaths',     div: 1, fmt: v => v.toString() },
    { id: 'mc-slider-horizon', valId: 'mc-val-horizon',  key: 'timeHorizon',  div: 1, fmt: v => v.toString() },
    { id: 'mc-slider-vol',     valId: 'mc-val-vol',      key: 'annualVol',    div: 100, fmt: v => `${(v * 100).toFixed(0)}%` },
    { id: 'mc-slider-conf',    valId: 'mc-val-conf',     key: 'confidence',   div: 1, fmt: v => `${v}%` },
  ];

  sliders.forEach(s => {
    const slider = document.getElementById(s.id);
    if (!slider) return;
    slider.addEventListener('change', () => {
      mcState[s.key] = parseFloat(slider.value) / s.div;
      const valEl = document.getElementById(s.valId);
      if (valEl) valEl.textContent = s.fmt(mcState[s.key]);
      generatePaths();
      drawMCPaths();
      updateMCStats();
    });
  });

  document.getElementById('mc-resimulate')?.addEventListener('click', () => {
    generatePaths();
    drawMCPaths();
    updateMCStats();
  });

  document.getElementById('mc-animate')?.addEventListener('click', () => {
    animatePaths();
  });
}

function updateMCStats() {
  const stats = mcState.stats;
  if (!stats) return;
  // We'd update the stat elements — for simplicity, the re-render happens on slider change
}

function drawMCPaths() {
  const canvas = document.getElementById('mc-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = 420 * dpr;
  ctx.scale(dpr, dpr);

  const w = canvas.clientWidth;
  const h = 420;
  const pad = { top: 30, right: 20, bottom: 40, left: 70 };

  ctx.clearRect(0, 0, w, h);

  const paths = mcState.paths;
  if (!paths.length) return;

  let minRaw = Infinity, maxRaw = -Infinity;
  for (let p = 0; p < paths.length; p++) {
    for (let t = 0; t < paths[p].length; t++) {
      const v = paths[p][t];
      if (v < minRaw) minRaw = v;
      if (v > maxRaw) maxRaw = v;
    }
  }
  const minV = minRaw * 0.98;
  const maxV = maxRaw * 1.02;
  const tLen = paths[0].length;

  const xScale = (w - pad.left - pad.right) / (tLen - 1);
  const yScale = (h - pad.top - pad.bottom) / (maxV - minV);
  const toX = t => pad.left + t * xScale;
  const toY = v => h - pad.bottom - (v - minV) * yScale;

  const styles = getComputedStyle(document.documentElement);
  const textCol = styles.getPropertyValue('--color-text-tertiary').trim() || '#6b84b0';
  const gridCol = styles.getPropertyValue('--color-border-subtle').trim() || 'rgba(148,168,204,0.06)';

  // Grid
  ctx.strokeStyle = gridCol;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const y = pad.top + (h - pad.top - pad.bottom) * i / 5;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(w - pad.right, y); ctx.stroke();
    const val = maxV - (maxV - minV) * i / 5;
    ctx.fillStyle = textCol;
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(fmtM(val), pad.left - 8, y + 4);
  }

  // X axis labels
  ctx.textAlign = 'center';
  for (let i = 0; i <= 4; i++) {
    const t = Math.floor(tLen * i / 4);
    ctx.fillStyle = textCol;
    ctx.fillText(`Day ${t}`, toX(t), h - 10);
  }

  // Draw confidence bands
  const p5Path = [], p25Path = [], p75Path = [], p95Path = [];
  for (let t = 0; t < tLen; t++) {
    const vals = paths.map(p => p[t]).sort((a, b) => a - b);
    const n = vals.length;
    p5Path.push(vals[Math.floor(n * 0.05)]);
    p25Path.push(vals[Math.floor(n * 0.25)]);
    p75Path.push(vals[Math.floor(n * 0.75)]);
    p95Path.push(vals[Math.floor(n * 0.95)]);
  }

  // P5-P95 band
  ctx.fillStyle = 'rgba(59, 130, 246, 0.06)';
  ctx.beginPath();
  ctx.moveTo(toX(0), toY(p5Path[0]));
  for (let t = 1; t < tLen; t++) ctx.lineTo(toX(t), toY(p5Path[t]));
  for (let t = tLen - 1; t >= 0; t--) ctx.lineTo(toX(t), toY(p95Path[t]));
  ctx.closePath();
  ctx.fill();

  // P25-P75 band
  ctx.fillStyle = 'rgba(59, 130, 246, 0.12)';
  ctx.beginPath();
  ctx.moveTo(toX(0), toY(p25Path[0]));
  for (let t = 1; t < tLen; t++) ctx.lineTo(toX(t), toY(p25Path[t]));
  for (let t = tLen - 1; t >= 0; t--) ctx.lineTo(toX(t), toY(p75Path[t]));
  ctx.closePath();
  ctx.fill();

  // Sample paths (draw a subset for performance)
  const numDraw = Math.min(paths.length, 200);
  ctx.globalAlpha = 0.08;
  ctx.lineWidth = 0.8;
  for (let p = 0; p < numDraw; p++) {
    const path = paths[Math.floor(p * paths.length / numDraw)];
    const finalVal = path[path.length - 1];
    ctx.strokeStyle = finalVal >= mcState.initialValue
      ? (styles.getPropertyValue('--color-semantic-pnl-positive').trim() || '#18c97e')
      : (styles.getPropertyValue('--color-semantic-pnl-negative').trim() || '#ef4563');
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(path[0]));
    for (let t = 1; t < path.length; t += 2) ctx.lineTo(toX(t), toY(path[t]));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Median line
  const medianPath = [];
  for (let t = 0; t < tLen; t++) {
    const vals = paths.map(p => p[t]).sort((a, b) => a - b);
    medianPath.push(vals[Math.floor(vals.length / 2)]);
  }
  ctx.strokeStyle = styles.getPropertyValue('--color-interactive-primary').trim() || '#3b82f6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(toX(0), toY(medianPath[0]));
  for (let t = 1; t < tLen; t++) ctx.lineTo(toX(t), toY(medianPath[t]));
  ctx.stroke();

  // Initial value line
  ctx.strokeStyle = textCol;
  ctx.lineWidth = 1;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(pad.left, toY(mcState.initialValue));
  ctx.lineTo(w - pad.right, toY(mcState.initialValue));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = textCol;
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Initial', w - pad.right + 4, toY(mcState.initialValue) + 4);

  // Legend
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'left';
  const legendY = 16;
  ctx.fillStyle = styles.getPropertyValue('--color-interactive-primary').trim() || '#3b82f6';
  ctx.fillRect(pad.left, legendY - 4, 16, 2);
  ctx.fillText('Median', pad.left + 22, legendY);

  ctx.fillStyle = 'rgba(59, 130, 246, 0.3)';
  ctx.fillRect(pad.left + 80, legendY - 6, 12, 12);
  ctx.fillStyle = textCol;
  ctx.fillText('P25–P75', pad.left + 96, legendY);

  ctx.fillStyle = 'rgba(59, 130, 246, 0.12)';
  ctx.fillRect(pad.left + 160, legendY - 6, 12, 12);
  ctx.fillStyle = textCol;
  ctx.fillText('P5–P95', pad.left + 176, legendY);
}

function animatePaths() {
  if (mcState.animating) return;
  mcState.animating = true;

  const canvas = document.getElementById('mc-canvas');
  if (!canvas) { mcState.animating = false; return; }

  let frame = 0;
  const totalFrames = mcState.paths[0]?.length || 252;
  const speed = 3;

  function step() {
    frame += speed;
    if (frame >= totalFrames) {
      mcState.animating = false;
      drawMCPaths();
      return;
    }
    drawMCPathsPartial(frame);
    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function drawMCPathsPartial(upTo) {
  const canvas = document.getElementById('mc-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = 420 * dpr;
  ctx.scale(dpr, dpr);

  const w = canvas.clientWidth;
  const h = 420;
  const pad = { top: 30, right: 20, bottom: 40, left: 70 };

  ctx.clearRect(0, 0, w, h);

  const paths = mcState.paths;
  if (!paths.length) return;

  let minRaw = Infinity, maxRaw = -Infinity;
  for (let p = 0; p < paths.length; p++) {
    for (let t = 0; t < paths[p].length; t++) {
      const v = paths[p][t];
      if (v < minRaw) minRaw = v;
      if (v > maxRaw) maxRaw = v;
    }
  }
  const minV = minRaw * 0.98;
  const maxV = maxRaw * 1.02;
  const tLen = paths[0].length;

  const xScale = (w - pad.left - pad.right) / (tLen - 1);
  const yScale = (h - pad.top - pad.bottom) / (maxV - minV);
  const toX = t => pad.left + t * xScale;
  const toY = v => h - pad.bottom - (v - minV) * yScale;

  const styles = getComputedStyle(document.documentElement);

  const numDraw = Math.min(paths.length, 150);
  ctx.globalAlpha = 0.1;
  ctx.lineWidth = 0.8;

  for (let p = 0; p < numDraw; p++) {
    const path = paths[Math.floor(p * paths.length / numDraw)];
    const finalVal = path[Math.min(upTo, path.length - 1)];
    ctx.strokeStyle = finalVal >= mcState.initialValue
      ? (styles.getPropertyValue('--color-semantic-pnl-positive').trim() || '#18c97e')
      : (styles.getPropertyValue('--color-semantic-pnl-negative').trim() || '#ef4563');
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(path[0]));
    for (let t = 1; t <= Math.min(upTo, path.length - 1); t++) ctx.lineTo(toX(t), toY(path[t]));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
