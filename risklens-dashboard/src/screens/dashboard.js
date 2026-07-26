/* ============================================================
   DASHBOARD HOME — Portfolio Overview
   Tier 1 Glance + Tier 2 Investigation + Role-based views
   ============================================================ */

import { AppState, formatCurrencyShort } from '../main.js';

export function renderDashboard() {
  const p = AppState.portfolio;
  if (!p) return '<div class="empty-state"><div class="empty-state-icon">📊</div><div class="empty-state-title">Loading portfolio data...</div></div>';

  const isJunior = AppState.currentRole === 'junior-analyst';
  const isCRO = AppState.currentRole === 'cro';
  const isCompliance = AppState.currentRole === 'compliance';

  const riskStatusLabel = { safe: 'Safe', caution: 'Caution', warning: 'Warning', critical: 'Critical', breach: 'Breach' };
  const riskStatusClass = `risk-status-${p.riskStatus}`;
  const cardClass = `card-${p.riskStatus}`;
  const varPctDisplay = (p.varPct * 100).toFixed(0);

  // Determine trend arrows
  const pnlArrow = p.pnlToday >= 0 ? '↑' : '↓';
  const pnlClass = p.pnlToday >= 0 ? 'positive' : 'negative';

  // Generate sparkline data strings
  const varSparkData = (p.varHistory || []).slice(-15).join(',');
  const pnlSparkData = (p.pnlHistory || []).slice(-15).join(',');

  const el = document.createElement('div');
  el.className = 'page-enter';

  el.innerHTML = `
    <!-- Dashboard Header -->
    <div class="dashboard-header">
      <div class="dashboard-header-left">
        <h1 class="dashboard-title">Portfolio Overview</h1>
        <div class="dashboard-subtitle">
          <span class="connection-status connection-connected">
            <span class="status-dot connected"></span>
            Live
          </span>
          <span>•</span>
          <span class="mono" style="font-size: 12px;">Last update: ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}</span>
          ${isJunior ? '<span class="badge badge-info">Simplified View</span>' : ''}
          ${isCRO ? '<span class="badge badge-info">Executive Summary</span>' : ''}
        </div>
      </div>
      <div class="dashboard-header-actions">
        <div class="time-selector">
          <button class="time-selector-btn active">1D</button>
          <button class="time-selector-btn">1W</button>
          <button class="time-selector-btn">1M</button>
          <button class="time-selector-btn">3M</button>
          <button class="time-selector-btn">YTD</button>
        </div>
        <div class="export-group hide-mobile">
          <button class="btn btn-ghost btn-sm">📤 Export</button>
          <button class="btn btn-ghost btn-sm">🖨️</button>
        </div>
      </div>
    </div>

    ${renderCriticalBanner(p)}

    <!-- TIER 1: GLANCE LAYER (renders <2s) -->
    <div class="tier-label">Tier 1 — Glance Layer</div>
    <div class="kpi-row stagger">
      <!-- Total VaR Card -->
      <div class="metric-card ${cardClass}" role="region" aria-label="Total Value at Risk">
        <div class="metric-card-header">
          <span class="metric-card-title">Total VaR (95%)</span>
          <span class="tooltip-trigger" tabindex="0" aria-describedby="var-tip">
            <span style="color: var(--color-text-disabled); cursor: help;">ⓘ</span>
            <span class="tooltip-content" id="var-tip" role="tooltip">Value at Risk: Maximum expected loss over 1 day at 95% confidence interval. VaR does NOT satisfy sub-additivity — it is not a coherent risk measure. CVaR (Expected Shortfall) is used as a complement.</span>
          </span>
        </div>
        <div class="metric-card-value" data-live-value="totalVaR" data-format="currency-m">
          ${formatCurrencyShort(p.totalVaR)}
        </div>
        <div class="metric-card-subtitle">
          <span>1-Day, 95% CI</span>
          <span>•</span>
          <span class="metric-card-change ${p.varPct > 0.6 ? 'negative' : 'positive'}">${varPctDisplay}% of limit</span>
        </div>
        <div class="metric-card-footer">
          <div class="sparkline-container" data-sparkline="${varSparkData}" data-spark-color="${p.varPct > 0.8 ? '#ef4563' : '#3b82f6'}" style="width: 80px; height: 20px;"></div>
          <div class="progress ${getProgressClass(p.varPct)}" style="width: 60px;">
            <div class="progress-bar" style="width: ${varPctDisplay}%;"></div>
          </div>
        </div>
      </div>

      <!-- P&L Today Card -->
      <div class="metric-card" role="region" aria-label="Profit and Loss Today">
        <div class="metric-card-header">
          <span class="metric-card-title">P&L Today</span>
          <span class="tooltip-trigger" tabindex="0">
            <span style="color: var(--color-text-disabled); cursor: help;">ⓘ</span>
            <span class="tooltip-content" role="tooltip">Daily unrealised profit/loss across the entire portfolio. MTD = Month-to-Date. YTD = Year-to-Date.</span>
          </span>
        </div>
        <div class="metric-card-value ${pnlClass}" style="color: var(--color-semantic-pnl-${p.pnlToday >= 0 ? 'positive' : 'negative'});" data-live-value="pnlToday" data-format="currency-k">
          ${p.pnlToday >= 0 ? '+' : ''}${formatCurrencyShort(p.pnlToday)}
        </div>
        <div class="metric-card-subtitle">
          <span class="metric-card-change positive">${pnlArrow} ${((Math.abs(p.pnlToday) / 15000000) * 100).toFixed(2)}%</span>
        </div>
        <div class="metric-card-footer" style="gap: var(--space-4);">
          <div style="font-size: 11px;">
            <span class="text-tertiary">MTD</span>
            <span class="mono text-positive" style="font-size: 12px;" data-live-value="pnlMtd" data-format="currency-k">+${formatCurrencyShort(p.pnlMtd)}</span>
          </div>
          <div style="font-size: 11px;">
            <span class="text-tertiary">YTD</span>
            <span class="mono text-positive" style="font-size: 12px;" data-live-value="pnlYtd" data-format="currency-k">+${formatCurrencyShort(p.pnlYtd)}</span>
          </div>
        </div>
      </div>

      <!-- Active Alerts Card -->
      <div class="metric-card" role="region" aria-label="Active Alerts">
        <div class="metric-card-header">
          <span class="metric-card-title">Active Alerts</span>
        </div>
        <div class="metric-card-value" style="color: ${getAlertCountColor()};">
          ${getActiveAlerts().length}
        </div>
        <div class="metric-card-subtitle">
          ${renderAlertMiniSummary()}
        </div>
        <div class="metric-card-footer">
          <button class="btn btn-secondary btn-sm" data-nav="alert-centre" style="font-size: 11px;">View Alerts →</button>
        </div>
      </div>

      <!-- Risk Status Card -->
      <div class="metric-card ${cardClass}" role="region" aria-label="Overall Risk Status">
        <div class="metric-card-header">
          <span class="metric-card-title">Risk Status</span>
        </div>
        <div style="margin: var(--space-1) 0;">
          <span class="risk-status ${riskStatusClass}">
            <span class="status-dot"></span>
            ${riskStatusLabel[p.riskStatus] || 'Unknown'}
          </span>
        </div>
        <div class="metric-card-subtitle">
          <span>${getStatusDescription(p)}</span>
        </div>
        <div class="metric-card-footer">
          <div class="select-wrapper" style="width: 100%;">
            <select class="select-field" style="font-size: 11px; height: 28px; padding: 4px 28px 4px 8px;">
              <option>Enterprise View</option>
              <option>Equity Desk</option>
              <option>Fixed Income</option>
              <option>FX Desk</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    ${!isJunior ? renderTier2Widgets(p) : renderJuniorSimplifiedView(p)}

    ${!isJunior && !isCRO ? renderTier3Links() : ''}
  `;

  // Bind time selector
  requestAnimationFrame(() => {
    el.querySelectorAll('.time-selector-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        el.querySelectorAll('.time-selector-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Bind nav buttons in cards
    el.querySelectorAll('[data-nav]').forEach(navBtn => {
      navBtn.addEventListener('click', () => {
        const { navigateTo } = require('../main.js');
      });
    });
  });

  return el;
}

/* ── P1 Critical Banner ────────────────────── */
function renderCriticalBanner(p) {
  const p1Alerts = getActiveAlerts().filter(a => a.priority === 1);
  if (p1Alerts.length === 0) return '';

  return p1Alerts.map(alert => `
    <div class="critical-banner" role="alert" aria-live="assertive">
      <span class="critical-banner-icon">🚨</span>
      <div class="critical-banner-body">
        <div class="critical-banner-title">P1 CRITICAL — ${alert.title}</div>
        <div class="critical-banner-desc">${alert.desc}</div>
      </div>
      <button class="btn btn-danger btn-sm" onclick="document.querySelector('[data-nav=\\'alert-centre\\']')?.click()">
        Acknowledge →
      </button>
    </div>
  `).join('');
}

/* ── TIER 2: Investigation Layer (Senior PM / CRO) ── */
function renderTier2Widgets(p) {
  const varByAssetBars = p.varByAsset.map(a => `
    <div class="bar-chart-row">
      <span class="bar-chart-label">${a.name}</span>
      <div class="bar-chart-track">
        <div class="bar-chart-fill" style="width: ${a.pct * 100}%; background: ${a.color};">
          <span>${(a.pct * 100).toFixed(0)}%</span>
        </div>
      </div>
      <span class="bar-chart-value">${formatCurrencyShort(a.value)}</span>
    </div>
  `).join('');

  const contributorRows = p.topContributors.map(c => `
    <tr>
      <td style="font-weight: var(--font-weight-semibold); color: var(--color-text-tertiary);">${c.rank}</td>
      <td>
        <div style="font-weight: var(--font-weight-medium);">${c.ticker}</div>
        <div style="font-size: 11px; color: var(--color-text-tertiary);">${c.name}</div>
      </td>
      <td class="numeric" data-live-contrib-var="${c.rank}">${formatCurrencyShort(c.varContrib)}</td>
      <td class="numeric hide-mobile" data-live-contrib-pct="${c.rank}">${c.pctTotal.toFixed(1)}%</td>
      <td class="numeric hide-mobile" data-live-contrib-change="${c.rank}">
        <span class="metric-card-change ${c.change >= 0 ? 'positive' : 'negative'}">
          ${c.change >= 0 ? '↑' : '↓'} ${Math.abs(c.change).toFixed(1)}%
        </span>
      </td>
      <td class="hide-mobile">
        <div class="sparkline-container" data-sparkline="${generateMiniData()}" data-spark-color="${c.change >= 0 ? '#18c97e' : '#ef4563'}" style="width: 60px; height: 16px;"></div>
      </td>
    </tr>
  `).join('');

  const varChartData = JSON.stringify({
    data: p.varHistory || [],
    threshold: p.varLimit * 0.95,
    color: '#3b82f6',
    format: 'currency-m',
    labels: generateDateLabels(p.varHistory?.length || 30),
  });

  return `
    <!-- TIER 2: Investigation Layer -->
    <div class="tier-label" style="margin-top: var(--space-8);">Tier 2 — Investigation Layer</div>
    <div class="widget-grid-2 stagger" style="margin-bottom: var(--space-6);">
      <!-- VaR by Asset Class -->
      <div class="chart-container">
        <div class="chart-header">
          <div>
            <div class="chart-title">VaR by Asset Class</div>
            <div style="font-size: 11px; color: var(--color-text-tertiary);">Horizontal breakdown, 1-Day 95% CI</div>
          </div>
          <div class="time-selector" style="font-size: 11px;">
            <button class="time-selector-btn active" style="padding: 4px 8px; font-size: 11px;">1D</button>
            <button class="time-selector-btn" style="padding: 4px 8px; font-size: 11px;">1W</button>
            <button class="time-selector-btn" style="padding: 4px 8px; font-size: 11px;">1M</button>
          </div>
        </div>
        <div class="chart-body" style="min-height: 160px;">
          <div class="bar-chart">${varByAssetBars}</div>
        </div>
      </div>

      <!-- Top Risk Contributors -->
      <div class="data-table-wrapper">
        <div class="data-table-header">
          <div>
            <div class="data-table-title">Top 5 Risk Contributors</div>
            <div style="font-size: 11px; color: var(--color-text-tertiary);">By VaR contribution</div>
          </div>
          <button class="btn btn-ghost btn-sm" data-nav="var-analysis">Full Table →</button>
        </div>
        <table class="data-table" role="grid" aria-label="Top risk contributors">
          <thead>
            <tr>
              <th style="width: 35px;">#</th>
              <th>Position</th>
              <th class="numeric">VaR Contrib</th>
              <th class="numeric hide-mobile">% Total</th>
              <th class="numeric hide-mobile">Change</th>
              <th class="hide-mobile" style="width: 70px;">Trend</th>
            </tr>
          </thead>
          <tbody>${contributorRows}</tbody>
        </table>
      </div>
    </div>

    <!-- VaR Time Series Chart -->
    <div class="widget-grid-2 stagger">
      <div class="chart-container">
        <div class="chart-header">
          <div>
            <div class="chart-title">VaR Over Time</div>
            <div style="font-size: 11px; color: var(--color-text-tertiary);">Line chart with threshold band</div>
          </div>
          <button class="btn btn-secondary btn-sm" data-nav="var-analysis">Drill Down →</button>
        </div>
        <div class="chart-body" data-chart="line" data-chart-data='${varChartData}' style="height: 220px;"></div>
      </div>

      <!-- Sector Exposure -->
      <div class="chart-container">
        <div class="chart-header">
          <div>
            <div class="chart-title">Sector Exposure</div>
            <div style="font-size: 11px; color: var(--color-text-tertiary);">Portfolio allocation by sector</div>
          </div>
        </div>
        <div class="chart-body" style="min-height: 160px;">
          ${renderSectorExposure(p.sectorExposure)}
        </div>
      </div>
    </div>

    <!-- Key Metrics Row -->
    <div class="kpi-row stagger" style="margin-top: var(--space-6); grid-template-columns: repeat(5, 1fr);">
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: rgba(59,130,246,0.12); color: var(--color-primitive-blue-400);">📊</div>
        <div>
          <div class="kpi-tile-value mono" data-live-value="sharpeRatio" data-format="decimal-2">${p.sharpeRatio.toFixed(2)}</div>
          <div class="kpi-tile-label">Sharpe Ratio</div>
        </div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: rgba(124,58,237,0.12); color: var(--color-primitive-purple-400);">β</div>
        <div>
          <div class="kpi-tile-value mono" data-live-value="beta" data-format="decimal-2">${p.beta.toFixed(2)}</div>
          <div class="kpi-tile-label">Beta</div>
        </div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: rgba(234,179,8,0.12); color: var(--color-primitive-amber-400);">σ</div>
        <div>
          <div class="kpi-tile-value mono" data-live-value="trackingError" data-format="pct">${p.trackingError.toFixed(2)}%</div>
          <div class="kpi-tile-label">Tracking Error</div>
        </div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: rgba(220,20,60,0.12); color: var(--color-primitive-crimson-400);">📉</div>
        <div>
          <div class="kpi-tile-value mono">${(p.maxDrawdown * 100).toFixed(1)}%</div>
          <div class="kpi-tile-label">Max Drawdown</div>
        </div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: rgba(15,169,104,0.12); color: var(--color-primitive-teal-400);">📈</div>
        <div>
          <div class="kpi-tile-value mono" data-live-value="cvar" data-format="currency-m">${formatCurrencyShort(p.cvar)}</div>
          <div class="kpi-tile-label">CVaR (ES)</div>
        </div>
      </div>
    </div>
  `;
}

/* ── Junior Analyst Simplified View ────────── */
function renderJuniorSimplifiedView(p) {
  return `
    <div class="tier-label" style="margin-top: var(--space-8);">Guided View — Junior Analyst</div>
    <div class="chart-container" style="margin-bottom: var(--space-4);">
      <div class="chart-header">
        <div>
          <div class="chart-title">📋 Morning Risk Checklist</div>
          <div style="font-size: 11px; color: var(--color-text-tertiary);">Complete these steps before market open</div>
        </div>
      </div>
      <div class="chart-body" style="min-height: auto; padding: var(--space-4) var(--space-5);">
        <div style="display: flex; flex-direction: column; gap: var(--space-3);">
          <label class="checkbox"><input type="checkbox" /><span>Review overnight VaR changes</span></label>
          <label class="checkbox"><input type="checkbox" /><span>Check active P1/P2 alerts</span></label>
          <label class="checkbox"><input type="checkbox" /><span>Verify limit utilization across desks</span></label>
          <label class="checkbox"><input type="checkbox" /><span>Review P&L attribution report</span></label>
          <label class="checkbox"><input type="checkbox" /><span>Generate and send daily risk summary</span></label>
        </div>
      </div>
    </div>
    <div class="widget-grid-2 stagger">
      <div class="chart-container">
        <div class="chart-header">
          <div class="chart-title">VaR Limit Utilization</div>
        </div>
        <div class="chart-body" style="min-height: 140px;">
          <div class="var-indicator">
            <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: var(--space-2);">
              <span class="text-secondary">Current: ${formatCurrencyShort(p.totalVaR)}</span>
              <span class="text-tertiary">Limit: ${formatCurrencyShort(p.varLimit)}</span>
            </div>
            <div class="var-gauge" style="height: 16px; border-radius: 8px;">
              <div class="var-gauge-fill" style="width: ${(p.varPct * 100).toFixed(0)}%; background: ${getVarColor(p.varPct)}; border-radius: 8px;"></div>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--color-text-disabled); margin-top: var(--space-1);">
              <span>0%</span><span>50%</span><span>100%</span>
            </div>
          </div>
        </div>
      </div>
      <div class="chart-container">
        <div class="chart-header">
          <div class="chart-title">Quick Report Generation</div>
        </div>
        <div class="chart-body" style="min-height: 140px; display: flex; flex-direction: column; gap: var(--space-3); align-items: flex-start;">
          <button class="btn btn-secondary btn-sm">📊 Daily VaR Report</button>
          <button class="btn btn-secondary btn-sm">📈 P&L Attribution</button>
          <button class="btn btn-secondary btn-sm">⚠️ Alert Summary</button>
          <button class="btn btn-secondary btn-sm">📋 Compliance Check</button>
        </div>
      </div>
    </div>
  `;
}

/* ── Tier 3 Deep Dive Links ────────────────── */
function renderTier3Links() {
  return `
    <div class="tier-label" style="margin-top: var(--space-8);">Tier 3 — Deep Dive (sub-pages)</div>
    <div class="widget-grid-3 stagger">
      ${[
        { icon: '🔬', title: 'Historical VaR Backtesting', desc: 'Compare predicted vs. actual losses', screen: 'var-analysis' },
        { icon: '🎲', title: 'Monte Carlo Simulation', desc: 'Run probabilistic scenario analysis', screen: 'var-analysis' },
        { icon: '📑', title: 'Regulatory Reports', desc: 'Basel III/IV report generation', screen: 'settings' },
      ].map(item => `
        <div class="kpi-tile" style="cursor: pointer; padding: var(--space-4);" data-nav="${item.screen}">
          <div class="kpi-tile-icon" style="font-size: 24px; background: var(--color-surface-hover); width: 44px; height: 44px;">${item.icon}</div>
          <div>
            <div style="font-weight: var(--font-weight-medium); margin-bottom: 2px;">${item.title}</div>
            <div style="font-size: 11px; color: var(--color-text-tertiary);">${item.desc}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

/* ── Sector Exposure Stacked Bar ───────────── */
function renderSectorExposure(sectors) {
  const colors = ['#3b82f6', '#8b5cf6', '#0fa968', '#f0b92e', '#ef4563', '#6b7894'];
  const bars = sectors.map((s, i) => `
    <div class="bar-chart-row">
      <span class="bar-chart-label">${s.sector}</span>
      <div class="bar-chart-track">
        <div class="bar-chart-fill" style="width: ${s.pct * 100}%; background: ${colors[i]};">
          <span>${(s.pct * 100).toFixed(0)}%</span>
        </div>
      </div>
    </div>
  `).join('');
  return `<div class="bar-chart">${bars}</div>`;
}

/* ── Helpers ────────────────────────────────── */
function getActiveAlerts() {
  return AppState.alerts.filter(a => a.status === 'active');
}

function getAlertCountColor() {
  const active = getActiveAlerts();
  if (active.some(a => a.priority === 1)) return 'var(--color-semantic-alert-critical)';
  if (active.some(a => a.priority === 2)) return 'var(--color-semantic-alert-high)';
  return 'var(--color-text-primary)';
}

function renderAlertMiniSummary() {
  const active = getActiveAlerts();
  const counts = [0, 0, 0, 0];
  active.forEach(a => { if (a.priority >= 1 && a.priority <= 4) counts[a.priority - 1]++; });
  const parts = [];
  if (counts[0]) parts.push(`<span style="color: var(--color-semantic-alert-critical);">${counts[0]}×P1</span>`);
  if (counts[1]) parts.push(`<span style="color: var(--color-semantic-alert-high);">${counts[1]}×P2</span>`);
  if (counts[2]) parts.push(`<span style="color: var(--color-semantic-alert-medium);">${counts[2]}×P3</span>`);
  if (counts[3]) parts.push(`<span style="color: var(--color-semantic-alert-low);">${counts[3]}×P4</span>`);
  return parts.join(' ');
}

function getProgressClass(pct) {
  if (pct > 0.95) return 'progress-critical';
  if (pct > 0.80) return 'progress-warning';
  if (pct > 0.60) return 'progress-caution';
  return 'progress-safe';
}

function getVarColor(pct) {
  if (pct > 0.95) return 'var(--color-semantic-risk-breach)';
  if (pct > 0.80) return 'var(--color-semantic-risk-critical)';
  if (pct > 0.60) return 'var(--color-semantic-risk-warning)';
  if (pct > 0.40) return 'var(--color-semantic-risk-caution)';
  return 'var(--color-semantic-risk-safe)';
}

function getStatusDescription(p) {
  if (p.varPct > 0.95) return 'VaR limit breached — immediate action required';
  if (p.varPct > 0.80) return 'Approaching VaR limit — close monitoring needed';
  if (p.varPct > 0.60) return 'EQ-01 approaching VaR limit';
  if (p.varPct > 0.40) return 'Minor concerns — FX delta near limit';
  return 'All portfolios within risk tolerance';
}

function generateMiniData() {
  const data = [];
  let val = 50;
  for (let i = 0; i < 12; i++) {
    val += (Math.random() - 0.5) * 20;
    val = Math.max(10, Math.min(90, val));
    data.push(val.toFixed(0));
  }
  return data.join(',');
}

function generateDateLabels(count) {
  const labels = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now - i * 86400000);
    labels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
  }
  return labels;
}
