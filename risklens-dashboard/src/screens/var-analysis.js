/* ============================================================
   VaR ANALYSIS SCREEN — Drill-down from portfolio to position
   Line chart + histogram + asset breakdown + position table
   ============================================================ */

import { AppState, formatCurrencyShort } from '../main.js';

export function renderVarAnalysis() {
  const p = AppState.portfolio;
  if (!p) return '<div class="empty-state"><div class="empty-state-icon">📈</div><div class="empty-state-title">Loading VaR data...</div></div>';

  const positions = AppState.positions || [];

  // Generate histogram data (simulated P&L distribution)
  const histData = [];
  for (let i = 0; i < 30; i++) {
    histData.push(Math.floor(Math.random() * 80 + (i < 22 ? 20 : 5)));
  }

  const lineChartData = JSON.stringify({
    data: p.varHistory || [],
    threshold: p.varLimit * 0.95,
    color: '#3b82f6',
    format: 'currency-m',
    labels: generateDateLabels(p.varHistory?.length || 30),
  });

  const histChartData = JSON.stringify({
    data: histData,
    varMarkerIndex: 23,
    format: 'number',
  });

  const el = document.createElement('div');
  el.className = 'page-enter';

  el.innerHTML = `
    <!-- Header -->
    <div class="dashboard-header">
      <div class="dashboard-header-left">
        <div class="breadcrumb">
          <span class="breadcrumb-item" data-nav="dashboard">Dashboard</span>
          <span class="breadcrumb-sep">›</span>
          <span class="breadcrumb-item current">VaR Analysis</span>
        </div>
        <h1 class="dashboard-title" style="margin-top: var(--space-2);">Value at Risk Analysis</h1>
        <div class="dashboard-subtitle">
          <span>95% Confidence Interval</span>
          <span>•</span>
          <span>1-Day Horizon</span>
          <span>•</span>
          <span class="mono">${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>
      <div class="dashboard-header-actions">
        <div class="time-selector" id="var-time-selector">
          <button class="time-selector-btn active">1D</button>
          <button class="time-selector-btn">1W</button>
          <button class="time-selector-btn">1M</button>
          <button class="time-selector-btn">3M</button>
          <button class="time-selector-btn">YTD</button>
        </div>
        <button class="btn btn-secondary btn-sm">📤 Export Report</button>
      </div>
    </div>

    <!-- VaR Summary KPIs -->
    <div class="kpi-row stagger" style="grid-template-columns: repeat(5, 1fr);">
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: rgba(59,130,246,0.12); color: var(--color-primitive-blue-400);">📊</div>
        <div>
          <div class="kpi-tile-value mono">${formatCurrencyShort(p.totalVaR)}</div>
          <div class="kpi-tile-label">Portfolio VaR</div>
        </div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: rgba(15,169,104,0.12); color: var(--color-primitive-teal-400);">📈</div>
        <div>
          <div class="kpi-tile-value mono">${formatCurrencyShort(p.cvar)}</div>
          <div class="kpi-tile-label">CVaR (ES)</div>
        </div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: rgba(234,179,8,0.12); color: var(--color-primitive-amber-400);">⚡</div>
        <div>
          <div class="kpi-tile-value mono">${formatCurrencyShort(p.varLimit)}</div>
          <div class="kpi-tile-label">VaR Limit</div>
        </div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: ${p.varPct > 0.8 ? 'rgba(220,20,60,0.12)' : 'rgba(59,130,246,0.12)'}; color: ${p.varPct > 0.8 ? 'var(--color-primitive-crimson-400)' : 'var(--color-primitive-blue-400)'};">%</div>
        <div>
          <div class="kpi-tile-value mono">${(p.varPct * 100).toFixed(1)}%</div>
          <div class="kpi-tile-label">Utilization</div>
        </div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-tile-icon" style="background: rgba(124,58,237,0.12); color: var(--color-primitive-purple-400);">𝛿</div>
        <div>
          <div class="kpi-tile-value mono">${p.sharpeRatio.toFixed(2)}</div>
          <div class="kpi-tile-label">Sharpe Ratio</div>
        </div>
      </div>
    </div>

    <!-- Charts Grid -->
    <div class="var-analysis-grid stagger" style="margin-top: var(--space-6);">
      <!-- VaR Over Time Line Chart -->
      <div class="chart-container full-width">
        <div class="chart-header">
          <div>
            <div class="chart-title">VaR Over Time</div>
            <div style="font-size: 11px; color: var(--color-text-tertiary);">Line chart with threshold band · Dashed line = 95% of limit</div>
          </div>
          <div class="flex items-center gap-3">
            <div class="filter-chip active">95% VaR</div>
            <div class="filter-chip">99% VaR</div>
            <div class="filter-chip">CVaR</div>
          </div>
        </div>
        <div class="chart-body" data-chart="line" data-chart-data='${lineChartData}' style="height: 260px;"></div>
      </div>

      <!-- P&L Distribution Histogram -->
      <div class="chart-container">
        <div class="chart-header">
          <div>
            <div class="chart-title">P&L Distribution</div>
            <div style="font-size: 11px; color: var(--color-text-tertiary);">Histogram with VaR marker</div>
          </div>
        </div>
        <div class="chart-body" data-chart="histogram" data-chart-data='${histChartData}' style="height: 200px;"></div>
      </div>

      <!-- VaR by Asset Class -->
      <div class="chart-container">
        <div class="chart-header">
          <div>
            <div class="chart-title">VaR by Asset Class</div>
            <div style="font-size: 11px; color: var(--color-text-tertiary);">Horizontal bar chart</div>
          </div>
        </div>
        <div class="chart-body" style="min-height: 180px;">
          <div class="bar-chart">
            ${p.varByAsset.map(a => `
              <div class="bar-chart-row">
                <span class="bar-chart-label">${a.name}</span>
                <div class="bar-chart-track">
                  <div class="bar-chart-fill" style="width: ${a.pct * 100}%; background: ${a.color};">
                    <span>${(a.pct * 100).toFixed(0)}%</span>
                  </div>
                </div>
                <span class="bar-chart-value">${formatCurrencyShort(a.value)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Position-Level VaR Table (Drill Down) -->
    <div class="data-table-wrapper" style="margin-top: var(--space-6);">
      <div class="data-table-header">
        <div>
          <div class="data-table-title">Position-Level VaR Breakdown</div>
          <div style="font-size: 11px; color: var(--color-text-tertiary);">Click any position to drill down to individual Greeks and stress test results</div>
        </div>
        <div class="flex items-center gap-2">
          <div class="search-bar" style="width: 180px;">
            <span class="search-bar-icon">🔍</span>
            <input class="input-field" type="search" placeholder="Filter positions..." style="padding-left: 36px; height: 32px; font-size: 12px;" aria-label="Filter positions" />
          </div>
          <button class="btn btn-ghost btn-sm">📤 Export</button>
        </div>
      </div>
      <div style="overflow-x: auto;">
        <table class="data-table" role="grid" aria-label="Position-level VaR breakdown">
          <thead>
            <tr>
              <th>Position</th>
              <th>Sector</th>
              <th class="numeric">Quantity</th>
              <th class="numeric">Mkt Value</th>
              <th class="numeric">P&L</th>
              <th class="numeric">P&L %</th>
              <th class="numeric">VaR (95%)</th>
              <th class="numeric hide-mobile">% of Total</th>
              <th class="hide-mobile" style="width: 70px;">Trend</th>
            </tr>
          </thead>
          <tbody>
            ${positions.map(pos => `
              <tr style="cursor: pointer;" tabindex="0" role="row">
                <td>
                  <div style="font-weight: var(--font-weight-medium);">${pos.ticker}</div>
                  <div style="font-size: 11px; color: var(--color-text-tertiary);">${pos.name}</div>
                </td>
                <td><span class="badge badge-neutral">${pos.sector}</span></td>
                <td class="numeric">${pos.qty.toLocaleString()}</td>
                <td class="numeric" data-live-pos-mktval="${pos.id}">${formatCurrencyShort(pos.mktVal)}</td>
                <td class="numeric" data-live-pos-pnl="${pos.id}">
                  <span style="color: var(--color-semantic-pnl-${pos.pnl >= 0 ? 'positive' : 'negative'});">
                    ${pos.pnl >= 0 ? '+' : ''}${formatCurrencyShort(pos.pnl)}
                  </span>
                </td>
                <td class="numeric" data-live-pos-pnlpct="${pos.id}">
                  <span class="metric-card-change ${pos.pnlPct >= 0 ? 'positive' : 'negative'}">
                    ${pos.pnlPct >= 0 ? '↑' : '↓'} ${Math.abs(pos.pnlPct * 100).toFixed(2)}%
                  </span>
                </td>
                <td class="numeric" style="font-weight: var(--font-weight-semibold);" data-live-pos-var95="${pos.id}">${formatCurrencyShort(pos.var95)}</td>
                <td class="numeric hide-mobile" data-live-pos-pcttotal="${pos.id}">${((pos.var95 / p.totalVaR) * 100).toFixed(1)}%</td>
                <td class="hide-mobile">
                  <div class="sparkline-container" data-sparkline="${generateMiniSparkline()}" data-spark-color="${pos.pnl >= 0 ? '#18c97e' : '#ef4563'}" style="width: 60px; height: 16px;"></div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="data-table-footer">
        <span>Showing ${positions.length} of ${positions.length} positions</span>
        <div class="pagination">
          <button class="pagination-btn" disabled>‹</button>
          <button class="pagination-btn active">1</button>
          <button class="pagination-btn">2</button>
          <button class="pagination-btn">›</button>
        </div>
      </div>
    </div>
  `;

  // Bind time selector
  requestAnimationFrame(() => {
    el.querySelectorAll('#var-time-selector .time-selector-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        el.querySelectorAll('#var-time-selector .time-selector-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    el.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => chip.classList.toggle('active'));
    });
  });

  return el;
}

function generateMiniSparkline() {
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
