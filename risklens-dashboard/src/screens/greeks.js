/* ============================================================
   GREEKS DISPLAY — Position-level Greeks with sparklines
   Delta/Gamma/Theta/Vega/Rho + limits + small multiples
   ============================================================ */

import { AppState, formatCurrencyShort } from '../main.js';

export function renderGreeks() {
  const greeksData = AppState.greeks;
  const positions = AppState.positions || [];
  if (!greeksData) return '<div class="empty-state"><div class="empty-state-icon">🔢</div><div class="empty-state-title">Loading Greeks data...</div></div>';

  const port = greeksData.portfolio;
  const limits = greeksData.limits;

  const el = document.createElement('div');
  el.className = 'page-enter';

  el.innerHTML = `
    <div class="dashboard-header">
      <div class="dashboard-header-left">
        <div class="breadcrumb">
          <span class="breadcrumb-item" data-nav="dashboard">Dashboard</span>
          <span class="breadcrumb-sep">›</span>
          <span class="breadcrumb-item current">Greeks Display</span>
        </div>
        <h1 class="dashboard-title" style="margin-top: var(--space-2);">Greeks Display</h1>
        <div class="dashboard-subtitle">
          <span>Portfolio-level and position-level risk sensitivities</span>
        </div>
      </div>
      <div class="dashboard-header-actions">
        <button class="btn btn-secondary btn-sm">📤 Export</button>
      </div>
    </div>

    <!-- Portfolio-Level Greeks Overview -->
    <div class="tier-label">Portfolio Greeks Summary</div>
    <div class="greeks-overview stagger">
      ${renderGreekCell('Delta (Δ)', port.delta, limits.delta, port.delta.toFixed(4), greeksData.history.delta, 'greeks.delta', 'decimal')}
      ${renderGreekCell('Gamma (Γ)', port.gamma, limits.gamma, port.gamma.toFixed(4), greeksData.history.gamma, 'greeks.gamma', 'decimal')}
      ${renderGreekCell('Theta (Θ)', port.theta, limits.theta, formatCurrencyShort(port.theta), greeksData.history.theta, 'greeks.theta', 'currency-k')}
      ${renderGreekCell('Vega (ν)', port.vega, limits.vega, formatCurrencyShort(port.vega), greeksData.history.vega, 'greeks.vega', 'currency-k')}
      ${renderGreekCell('Rho (ρ)', port.rho, limits.rho, formatCurrencyShort(port.rho), greeksData.history.rho, 'greeks.rho', 'currency-k')}
    </div>

    <!-- Greek Limit Utilization -->
    <div class="chart-container" style="margin-bottom: var(--space-6);">
      <div class="chart-header">
        <div>
          <div class="chart-title">Greek Limit Utilization</div>
          <div style="font-size: 11px; color: var(--color-text-tertiary);">Current values vs. approved limits</div>
        </div>
      </div>
      <div class="chart-body" style="min-height: auto; padding: var(--space-4) var(--space-5);">
        ${renderGreekLimitBars(port, limits)}
      </div>
    </div>

    <!-- Position-Level Greeks Table -->
    <div class="data-table-wrapper">
      <div class="data-table-header">
        <div>
          <div class="data-table-title">Position-Level Greeks</div>
          <div style="font-size: 11px; color: var(--color-text-tertiary);">Individual position sensitivities with limit breach highlighting</div>
        </div>
        <div class="flex items-center gap-2">
          <div class="filter-chip active">All Positions</div>
          <div class="filter-chip">Limit Breaches</div>
          <div class="search-bar" style="width: 180px;">
            <span class="search-bar-icon">🔍</span>
            <input class="input-field" type="search" placeholder="Filter..." style="padding-left: 36px; height: 32px; font-size: 12px;" aria-label="Filter positions" />
          </div>
        </div>
      </div>
      <div style="overflow-x: auto;">
        <table class="data-table" role="grid" aria-label="Position-level Greeks">
          <thead>
            <tr>
              <th>Position</th>
              <th>Sector</th>
              <th class="numeric">Delta (Δ)</th>
              <th class="numeric">Gamma (Γ)</th>
              <th class="numeric">Theta (Θ)</th>
              <th class="numeric">Vega (ν)</th>
              <th class="numeric hide-mobile">Rho (ρ)</th>
              <th class="hide-mobile" style="width: 80px;">Δ Trend</th>
            </tr>
          </thead>
          <tbody>
            ${positions.map(pos => {
              const gammaHigh = pos.gamma > 0.06;
              const thetaHigh = Math.abs(pos.theta) > 20000;
              return `
                <tr tabindex="0">
                  <td>
                    <div style="font-weight: var(--font-weight-medium);">${pos.ticker}</div>
                    <div style="font-size: 11px; color: var(--color-text-tertiary);">${pos.name}</div>
                  </td>
                  <td><span class="badge badge-neutral">${pos.sector}</span></td>
                  <td class="numeric" data-live-greek="${pos.id}.delta">
                    <span class="mono" style="font-weight: var(--font-weight-medium);">${pos.delta.toFixed(4)}</span>
                  </td>
                  <td class="numeric" data-live-greek="${pos.id}.gamma">
                    <span class="mono" style="font-weight: var(--font-weight-medium); ${gammaHigh ? 'color: var(--color-semantic-alert-critical);' : ''}">${pos.gamma.toFixed(4)}</span>
                    ${gammaHigh ? '<span class="badge badge-breach" style="margin-left: 4px; font-size: 9px;">LIMIT</span>' : ''}
                  </td>
                  <td class="numeric" data-live-greek="${pos.id}.theta">
                    <span class="mono" style="color: var(--color-semantic-pnl-negative);">${formatCurrencyShort(pos.theta)}</span>
                    ${thetaHigh ? '<span class="badge badge-warning" style="margin-left: 4px; font-size: 9px;">HIGH</span>' : ''}
                  </td>
                  <td class="numeric" data-live-greek="${pos.id}.vega">
                    <span class="mono">${formatCurrencyShort(pos.vega)}</span>
                  </td>
                  <td class="numeric hide-mobile" data-live-greek="${pos.id}.rho">
                    <span class="mono">${formatCurrencyShort(pos.rho)}</span>
                  </td>
                  <td class="hide-mobile">
                    <div class="sparkline-container" data-sparkline="${generateMiniData()}" data-spark-color="#3b82f6" style="width: 60px; height: 16px;"></div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div class="data-table-footer">
        <span>Showing ${positions.length} positions</span>
        <div class="pagination">
          <button class="pagination-btn" disabled>‹</button>
          <button class="pagination-btn active">1</button>
          <button class="pagination-btn">›</button>
        </div>
      </div>
    </div>

    <!-- Greek Definitions Reference -->
    <div class="chart-container" style="margin-top: var(--space-6);">
      <div class="chart-header">
        <div class="chart-title">Greeks Reference</div>
      </div>
      <div class="chart-body" style="min-height: auto; padding: var(--space-3) var(--space-5);">
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: var(--space-4); font-size: 13px;">
          <div>
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text-primary); margin-bottom: 2px;">Delta (Δ)</div>
            <div class="text-tertiary">Rate of change of option price with respect to the underlying asset price.</div>
          </div>
          <div>
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text-primary); margin-bottom: 2px;">Gamma (Γ)</div>
            <div class="text-tertiary">Rate of change of delta with respect to the underlying price. Measures convexity.</div>
          </div>
          <div>
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text-primary); margin-bottom: 2px;">Theta (Θ)</div>
            <div class="text-tertiary">Rate of decline of option value due to time decay. Usually negative for long options.</div>
          </div>
          <div>
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text-primary); margin-bottom: 2px;">Vega (ν)</div>
            <div class="text-tertiary">Sensitivity of option price to changes in implied volatility.</div>
          </div>
          <div>
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text-primary); margin-bottom: 2px;">Rho (ρ)</div>
            <div class="text-tertiary">Sensitivity of option price to changes in risk-free interest rate.</div>
          </div>
        </div>
      </div>
    </div>
  `;

  return el;
}

function renderGreekCell(label, value, limits, display, history, key, format) {
  const pct = typeof value === 'number' ? Math.abs(value - limits.min) / (limits.max - limits.min) : 0;
  const isBreach = value > limits.max || value < limits.min;
  const histStr = (history || []).slice(-12).join(',');

  return `
    <div class="metric-card ${isBreach ? 'card-breach' : ''}" style="flex: 1; min-width: 160px;">
      <div class="metric-card-header">
        <span class="metric-card-title">${label}</span>
        ${isBreach ? '<span class="badge badge-breach" style="font-size: 9px;">BREACH</span>' : ''}
      </div>
      <div class="metric-card-value" style="font-size: var(--type-scale-24); ${isBreach ? 'color: var(--color-semantic-alert-critical);' : ''}" ${key ? `data-live-value="${key}" data-format="${format}"` : ''}>
        ${display}
      </div>
      <div class="metric-card-footer" style="margin-top: var(--space-2);">
        <div class="sparkline-container" data-sparkline="${histStr}" data-spark-color="${isBreach ? '#ef4563' : '#3b82f6'}" style="width: 80px; height: 20px;"></div>
        <div class="progress ${pct > 0.9 ? 'progress-critical' : pct > 0.7 ? 'progress-caution' : 'progress-safe'}" style="width: 50px;">
          <div class="progress-bar" style="width: ${Math.min(100, pct * 100).toFixed(0)}%;"></div>
        </div>
      </div>
    </div>
  `;
}

function renderGreekLimitBars(port, limits) {
  const greeks = [
    { label: 'Delta', value: port.delta, min: limits.delta.min, max: limits.delta.max, color: '#3b82f6' },
    { label: 'Gamma', value: port.gamma, min: limits.gamma.min, max: limits.gamma.max, color: '#8b5cf6' },
    { label: 'Theta', value: Math.abs(port.theta), min: Math.abs(limits.theta.max), max: Math.abs(limits.theta.min), color: '#ef4563' },
    { label: 'Vega', value: port.vega, min: limits.vega.min, max: limits.vega.max, color: '#f0b92e' },
    { label: 'Rho', value: port.rho, min: limits.rho.min, max: limits.rho.max, color: '#0fa968' },
  ];

  return `
    <div class="bar-chart" style="gap: var(--space-4);">
      ${greeks.map(g => {
        const pct = ((g.value - g.min) / (g.max - g.min)) * 100;
        const clampedPct = Math.min(100, Math.max(0, pct));
        return `
          <div class="bar-chart-row">
            <span class="bar-chart-label" style="width: 60px; font-weight: var(--font-weight-medium);">${g.label}</span>
            <div class="bar-chart-track" style="height: 20px;">
              <div class="bar-chart-fill" style="width: ${clampedPct}%; background: ${g.color};">
                <span>${clampedPct.toFixed(0)}%</span>
              </div>
            </div>
            <span class="bar-chart-value" style="width: 80px;">${clampedPct.toFixed(0)}% util</span>
          </div>
        `;
      }).join('')}
    </div>
  `;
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
