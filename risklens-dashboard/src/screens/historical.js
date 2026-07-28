/* ============================================================
   RISKLENS — HISTORICAL ANALYTICS SCREEN (DAY 8 DELIVERABLE)
   ============================================================ */

import { AppState, navigateTo, formatValue } from '../main.js';

export function renderHistorical() {
  const container = document.createElement('div');
  container.className = 'screen-container';

  container.innerHTML = `
    <div class="screen-header">
      <div>
        <h1 class="screen-title">Historical Analytics & VaR Backtesting</h1>
        <p class="screen-subtitle">Multi-year risk model validation, exception counting, and Kupiec POF statistical test results.</p>
      </div>
    </div>

    <!-- Backtest Overview Cards -->
    <div class="grid grid-4 gap-4 mb-6">
      <div class="metric-card">
        <div class="metric-card-title">Backtest Window</div>
        <div class="metric-card-value">250 Days</div>
        <div class="metric-card-sub">Trailing 1-Year Window</div>
      </div>
      <div class="metric-card">
        <div class="metric-card-title">VaR Exceptions (99%)</div>
        <div class="metric-card-value text-positive">2 Exceptions</div>
        <div class="metric-card-sub">Expected: 2.5 (Basel Green Zone)</div>
      </div>
      <div class="metric-card">
        <div class="metric-card-title">Kupiec POF Test P-Value</div>
        <div class="metric-card-value text-positive">0.821</div>
        <div class="metric-card-sub">Model Validated (p > 0.05)</div>
      </div>
      <div class="metric-card">
        <div class="metric-card-title">Model Accuracy Rate</div>
        <div class="metric-card-value text-positive">99.2%</div>
        <div class="metric-card-sub">Matches 99.0% Confidence Target</div>
      </div>
    </div>

    <!-- Exception Log Table -->
    <div class="card p-4">
      <div class="card-header">
        <h3 class="card-title">Historical VaR Exception Audit Log</h3>
      </div>
      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Actual P&L ($)</th>
              <th>Predicted 99% VaR ($)</th>
              <th>Exception Magnitude</th>
              <th>Basel Traffic Light</th>
              <th>Market Cause</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2025-10-18</td>
              <td class="text-negative">-$18.4M</td>
              <td>-$14.2M</td>
              <td class="text-negative">+$4.2M Breach</td>
              <td><span class="badge badge-success">Green Zone</span></td>
              <td>Tech Sector Earnings Volatility Surge</td>
            </tr>
            <tr>
              <td>2025-06-20</td>
              <td class="text-negative">-$15.1M</td>
              <td>-$13.8M</td>
              <td class="text-negative">+$1.3M Breach</td>
              <td><span class="badge badge-success">Green Zone</span></td>
              <td>Federal Reserve Rate Decision Surprise</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  return container;
}
