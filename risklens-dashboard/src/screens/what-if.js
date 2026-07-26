/* ============================================================
   WHAT-IF SCENARIO BUILDER SCREEN
   Interactive stress testing with parameter sliders
   ============================================================ */

import { AppState } from '../main.js';

const scenarios = {
  baseline: {
    interestRate: 0,
    fxShock: 0,
    volSpike: 0,
    creditSpread: 0,
    equityDrop: 0,
  },
  current: {
    interestRate: 0,
    fxShock: 0,
    volSpike: 0,
    creditSpread: 0,
    equityDrop: 0,
  },
};

function computeImpact(params) {
  const baseVaR = AppState.portfolio?.totalVaR || 2450000;
  const basePnL = AppState.portfolio?.totalPnL || 1250000;

  const rateImpact = params.interestRate * 85000;
  const fxImpact = params.fxShock * 120000;
  const volImpact = params.volSpike * 95000;
  const creditImpact = params.creditSpread * 75000;
  const equityImpact = params.equityDrop * 145000;

  const totalStress = rateImpact + fxImpact + volImpact + creditImpact + equityImpact;

  return {
    adjustedVaR: baseVaR + totalStress * 0.6,
    adjustedPnL: basePnL - totalStress,
    adjustedSharpe: Math.max(0.1, 1.85 - (Math.abs(totalStress) / basePnL) * 0.5),
    adjustedBeta: 1.12 + params.equityDrop * 0.3 + params.volSpike * 0.15,
    adjustedCVaR: (baseVaR + totalStress * 0.6) * 1.4,
    stressVaR: baseVaR * (1 + Math.abs(totalStress) / basePnL),
    maxDrawdown: Math.min(-2.5, -2.5 - totalStress / basePnL * 10),
    rateImpact, fxImpact, volImpact, creditImpact, equityImpact, totalStress,
  };
}

function fmt(val) {
  if (Math.abs(val) >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
  if (Math.abs(val) >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val.toFixed(0)}`;
}

function pctFmt(val) { return `${val >= 0 ? '+' : ''}${(val * 100).toFixed(1)}%`; }

export function renderWhatIf() {
  const container = document.createElement('div');
  container.className = 'screen-content';

  const impact = computeImpact(scenarios.current);
  const baseVaR = AppState.portfolio?.totalVaR || 2450000;
  const basePnL = AppState.portfolio?.totalPnL || 1250000;
  const varChange = ((impact.adjustedVaR - baseVaR) / baseVaR * 100).toFixed(1);
  const pnlChange = ((impact.adjustedPnL - basePnL) / basePnL * 100).toFixed(1);

  container.innerHTML = `
    <div class="dashboard-header">
      <div>
        <h1 class="section-title">What-If Scenario Builder</h1>
        <p class="section-subtitle">Stress test portfolio with configurable market shocks</p>
      </div>
      <div style="display:flex; gap:var(--space-2); align-items:center;">
        <button class="btn btn-secondary" id="whatif-reset">⟲ Reset</button>
        <button class="btn btn-primary" id="whatif-preset-2008">2008 Crisis</button>
        <button class="btn btn-secondary" id="whatif-preset-covid">COVID-19</button>
        <button class="btn btn-secondary" id="whatif-preset-custom">Rate Hike</button>
      </div>
    </div>

    <div class="whatif-layout">
      <!-- Parameter Panel -->
      <div class="whatif-panel">
        <div class="whatif-panel-title">
          ⚙️ Scenario Parameters
        </div>

        <div class="whatif-slider-group">
          <div class="whatif-slider-header">
            <span class="whatif-slider-label">Interest Rate Shift</span>
            <span class="whatif-slider-value" id="val-interest">${pctFmt(scenarios.current.interestRate)}</span>
          </div>
          <input type="range" class="whatif-range" id="slider-interest" min="-5" max="5" step="0.1" value="${scenarios.current.interestRate * 100}">
        </div>

        <div class="whatif-slider-group">
          <div class="whatif-slider-header">
            <span class="whatif-slider-label">FX Shock (USD/EUR)</span>
            <span class="whatif-slider-value" id="val-fx">${pctFmt(scenarios.current.fxShock)}</span>
          </div>
          <input type="range" class="whatif-range" id="slider-fx" min="-5" max="5" step="0.1" value="${scenarios.current.fxShock * 100}">
        </div>

        <div class="whatif-slider-group">
          <div class="whatif-slider-header">
            <span class="whatif-slider-label">Volatility Spike</span>
            <span class="whatif-slider-value" id="val-vol">${pctFmt(scenarios.current.volSpike)}</span>
          </div>
          <input type="range" class="whatif-range" id="slider-vol" min="0" max="10" step="0.1" value="${scenarios.current.volSpike * 100}">
        </div>

        <div class="whatif-slider-group">
          <div class="whatif-slider-header">
            <span class="whatif-slider-label">Credit Spread Widening</span>
            <span class="whatif-slider-value" id="val-credit">${pctFmt(scenarios.current.creditSpread)}</span>
          </div>
          <input type="range" class="whatif-range" id="slider-credit" min="0" max="5" step="0.1" value="${scenarios.current.creditSpread * 100}">
        </div>

        <div class="whatif-slider-group" style="border-bottom:none; margin-bottom:0; padding-bottom:0;">
          <div class="whatif-slider-header">
            <span class="whatif-slider-label">Equity Market Drop</span>
            <span class="whatif-slider-value" id="val-equity">${pctFmt(scenarios.current.equityDrop)}</span>
          </div>
          <input type="range" class="whatif-range" id="slider-equity" min="0" max="8" step="0.1" value="${scenarios.current.equityDrop * 100}">
        </div>
      </div>

      <!-- Results Panel -->
      <div class="whatif-results">
        <!-- Comparison Cards -->
        <div class="whatif-comparison">
          <div class="whatif-compare-card baseline">
            <div class="metric-card-label">Baseline VaR (95%)</div>
            <div class="metric-card-value" style="font-size:var(--type-scale-24);">${fmt(baseVaR)}</div>
            <div class="metric-card-label" style="margin-top:var(--space-2);">Portfolio P&L</div>
            <div class="metric-card-value" style="font-size:var(--type-scale-18); color:var(--color-semantic-pnl-positive);">${fmt(basePnL)}</div>
          </div>

          <div class="whatif-arrow">→</div>

          <div class="whatif-compare-card scenario">
            <div class="metric-card-label">Stressed VaR (95%)</div>
            <div class="metric-card-value" id="stressed-var" style="font-size:var(--type-scale-24); color:${varChange > 0 ? 'var(--color-semantic-pnl-negative)' : 'var(--color-semantic-pnl-positive)'};">${fmt(impact.adjustedVaR)}</div>
            <div class="metric-card-label" style="margin-top:var(--space-2);">Stressed P&L</div>
            <div class="metric-card-value" id="stressed-pnl" style="font-size:var(--type-scale-18); color:${impact.adjustedPnL >= 0 ? 'var(--color-semantic-pnl-positive)' : 'var(--color-semantic-pnl-negative)'};">${fmt(impact.adjustedPnL)}</div>
          </div>
        </div>

        <!-- Impact Breakdown -->
        <div class="reg-report-card">
          <h3 class="section-title" style="font-size:var(--type-scale-16); margin-bottom:var(--space-4);">📊 Risk Impact Breakdown</h3>
          <div class="whatif-impact-grid">
            <div class="whatif-impact-item">
              <span class="whatif-slider-label">VaR Change</span>
              <span class="mc-stat-value" id="impact-var-change" style="color:${varChange > 0 ? 'var(--color-semantic-pnl-negative)' : 'var(--color-semantic-pnl-positive)'};">${varChange > 0 ? '+' : ''}${varChange}%</span>
            </div>
            <div class="whatif-impact-item">
              <span class="whatif-slider-label">P&L Impact</span>
              <span class="mc-stat-value" id="impact-pnl-change" style="color:${pnlChange >= 0 ? 'var(--color-semantic-pnl-positive)' : 'var(--color-semantic-pnl-negative)'};">${pnlChange > 0 ? '+' : ''}${pnlChange}%</span>
            </div>
            <div class="whatif-impact-item">
              <span class="whatif-slider-label">Adjusted Sharpe</span>
              <span class="mc-stat-value" id="impact-sharpe">${impact.adjustedSharpe.toFixed(2)}</span>
            </div>
            <div class="whatif-impact-item">
              <span class="whatif-slider-label">Adjusted Beta</span>
              <span class="mc-stat-value" id="impact-beta">${impact.adjustedBeta.toFixed(2)}</span>
            </div>
            <div class="whatif-impact-item">
              <span class="whatif-slider-label">Stressed CVaR</span>
              <span class="mc-stat-value" id="impact-cvar" style="color:var(--color-semantic-pnl-negative);">${fmt(impact.adjustedCVaR)}</span>
            </div>
            <div class="whatif-impact-item">
              <span class="whatif-slider-label">Max Drawdown</span>
              <span class="mc-stat-value" id="impact-drawdown" style="color:var(--color-semantic-pnl-negative);">${impact.maxDrawdown.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        <!-- Stress Canvas -->
        <div class="reg-report-card">
          <h3 class="section-title" style="font-size:var(--type-scale-16); margin-bottom:var(--space-4);">📈 Stress Impact Waterfall</h3>
          <canvas id="whatif-waterfall" width="700" height="250" style="width:100%; max-height:250px;"></canvas>
        </div>
      </div>
    </div>
  `;

  // Bind slider events after DOM insertion
  requestAnimationFrame(() => bindWhatIfEvents(container));

  return container;
}

function bindWhatIfEvents(container) {
  const sliderMap = {
    'slider-interest': { key: 'interestRate', valId: 'val-interest', div: 100 },
    'slider-fx':       { key: 'fxShock',       valId: 'val-fx',       div: 100 },
    'slider-vol':      { key: 'volSpike',      valId: 'val-vol',      div: 100 },
    'slider-credit':   { key: 'creditSpread',  valId: 'val-credit',   div: 100 },
    'slider-equity':   { key: 'equityDrop',    valId: 'val-equity',   div: 100 },
  };

  Object.entries(sliderMap).forEach(([sliderId, cfg]) => {
    const slider = document.getElementById(sliderId);
    if (!slider) return;
    slider.addEventListener('input', () => {
      scenarios.current[cfg.key] = parseFloat(slider.value) / cfg.div;
      const valEl = document.getElementById(cfg.valId);
      if (valEl) valEl.textContent = pctFmt(scenarios.current[cfg.key]);
      updateWhatIfResults();
    });
  });

  // Preset buttons
  document.getElementById('whatif-reset')?.addEventListener('click', () => {
    Object.keys(scenarios.current).forEach(k => scenarios.current[k] = 0);
    Object.entries(sliderMap).forEach(([id, cfg]) => {
      const s = document.getElementById(id);
      if (s) s.value = 0;
      const v = document.getElementById(cfg.valId);
      if (v) v.textContent = pctFmt(0);
    });
    updateWhatIfResults();
  });

  document.getElementById('whatif-preset-2008')?.addEventListener('click', () => {
    applyPreset({ interestRate: -0.03, fxShock: -0.04, volSpike: 0.08, creditSpread: 0.045, equityDrop: 0.065 }, sliderMap);
  });

  document.getElementById('whatif-preset-covid')?.addEventListener('click', () => {
    applyPreset({ interestRate: -0.02, fxShock: -0.02, volSpike: 0.06, creditSpread: 0.03, equityDrop: 0.04 }, sliderMap);
  });

  document.getElementById('whatif-preset-custom')?.addEventListener('click', () => {
    applyPreset({ interestRate: 0.03, fxShock: 0.01, volSpike: 0.02, creditSpread: 0.015, equityDrop: 0.01 }, sliderMap);
  });

  updateWhatIfResults();
}

function applyPreset(preset, sliderMap) {
  Object.entries(preset).forEach(([key, val]) => {
    scenarios.current[key] = val;
  });
  Object.entries(sliderMap).forEach(([id, cfg]) => {
    const s = document.getElementById(id);
    if (s) s.value = scenarios.current[cfg.key] * cfg.div;
    const v = document.getElementById(cfg.valId);
    if (v) v.textContent = pctFmt(scenarios.current[cfg.key]);
  });
  updateWhatIfResults();
}

function updateWhatIfResults() {
  const impact = computeImpact(scenarios.current);
  const baseVaR = AppState.portfolio?.totalVaR || 2450000;
  const basePnL = AppState.portfolio?.totalPnL || 1250000;
  const varChange = ((impact.adjustedVaR - baseVaR) / baseVaR * 100);
  const pnlChange = ((impact.adjustedPnL - basePnL) / basePnL * 100);

  const set = (id, txt, col) => {
    const el = document.getElementById(id);
    if (el) { el.textContent = txt; if (col) el.style.color = col; }
  };

  set('stressed-var', fmt(impact.adjustedVaR), varChange > 0 ? 'var(--color-semantic-pnl-negative)' : 'var(--color-semantic-pnl-positive)');
  set('stressed-pnl', fmt(impact.adjustedPnL), impact.adjustedPnL >= 0 ? 'var(--color-semantic-pnl-positive)' : 'var(--color-semantic-pnl-negative)');
  set('impact-var-change', `${varChange > 0 ? '+' : ''}${varChange.toFixed(1)}%`, varChange > 0 ? 'var(--color-semantic-pnl-negative)' : 'var(--color-semantic-pnl-positive)');
  set('impact-pnl-change', `${pnlChange > 0 ? '+' : ''}${pnlChange.toFixed(1)}%`, pnlChange >= 0 ? 'var(--color-semantic-pnl-positive)' : 'var(--color-semantic-pnl-negative)');
  set('impact-sharpe', impact.adjustedSharpe.toFixed(2));
  set('impact-beta', impact.adjustedBeta.toFixed(2));
  set('impact-cvar', fmt(impact.adjustedCVaR), 'var(--color-semantic-pnl-negative)');
  set('impact-drawdown', `${impact.maxDrawdown.toFixed(1)}%`, 'var(--color-semantic-pnl-negative)');

  drawWaterfall(impact);
}

function drawWaterfall(impact) {
  const canvas = document.getElementById('whatif-waterfall');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = 250 * dpr;
  ctx.scale(dpr, dpr);

  const w = canvas.clientWidth;
  const h = 250;
  ctx.clearRect(0, 0, w, h);

  const factors = [
    { label: 'Rate', value: impact.rateImpact },
    { label: 'FX', value: impact.fxImpact },
    { label: 'Vol', value: impact.volImpact },
    { label: 'Credit', value: impact.creditImpact },
    { label: 'Equity', value: impact.equityImpact },
    { label: 'Total', value: impact.totalStress },
  ];

  const maxAbs = Math.max(...factors.map(f => Math.abs(f.value)), 100000);
  const barW = (w - 80) / factors.length - 12;
  const midY = h * 0.55;
  const scale = (h * 0.35) / maxAbs;

  const styles = getComputedStyle(document.documentElement);
  const negColor = styles.getPropertyValue('--color-semantic-pnl-negative').trim() || '#ef4563';
  const posColor = styles.getPropertyValue('--color-semantic-pnl-positive').trim() || '#18c97e';
  const textCol = styles.getPropertyValue('--color-text-secondary').trim() || '#94a8cc';

  // Baseline
  ctx.strokeStyle = textCol;
  ctx.globalAlpha = 0.2;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(40, midY);
  ctx.lineTo(w - 20, midY);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;

  factors.forEach((f, i) => {
    const x = 50 + i * (barW + 12);
    const barH = Math.abs(f.value) * scale;
    const isNeg = f.value >= 0;
    const y = isNeg ? midY - barH : midY;

    ctx.fillStyle = i === factors.length - 1
      ? (f.value >= 0 ? negColor : posColor)
      : (f.value >= 0 ? negColor : posColor);
    ctx.globalAlpha = i === factors.length - 1 ? 1 : 0.7;

    // Rounded rect
    const r = 4;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + barW - r, y);
    ctx.quadraticCurveTo(x + barW, y, x + barW, y + r);
    ctx.lineTo(x + barW, y + barH - r);
    ctx.quadraticCurveTo(x + barW, y + barH, x + barW - r, y + barH);
    ctx.lineTo(x + r, y + barH);
    ctx.quadraticCurveTo(x, y + barH, x, y + barH - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.fill();

    ctx.globalAlpha = 1;

    // Label
    ctx.fillStyle = textCol;
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(f.label, x + barW / 2, h - 8);

    // Value
    const valText = Math.abs(f.value) >= 1000000 ? `$${(f.value / 1000000).toFixed(1)}M` : `$${(f.value / 1000).toFixed(0)}K`;
    ctx.fillStyle = f.value >= 0 ? negColor : posColor;
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText(valText, x + barW / 2, isNeg ? y - 8 : y + barH + 16);
  });
}
