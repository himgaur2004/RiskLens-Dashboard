/* ============================================================
   RISKLENS — STRESS TESTING SCREEN (DAY 7-9 DELIVERABLE)
   ============================================================ */

import { AppState, navigateTo, formatValue } from '../main.js';

export function renderStressTesting() {
  const container = document.createElement('div');
  container.className = 'screen-container';

  container.innerHTML = `
    <div class="screen-header">
      <div>
        <h1 class="screen-title">Stress Testing & Scenario Analysis</h1>
        <p class="screen-subtitle">Evaluate portfolio P&L resilience under extreme historical and hypothetical tail-risk scenarios.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-primary" id="run-stress-btn">⚡ Run Stress Simulation</button>
      </div>
    </div>

    <!-- Stress Overview Cards -->
    <div class="grid grid-3 gap-4 mb-6">
      <div class="metric-card">
        <div class="metric-card-title">Worst-Case Scenario Impact</div>
        <div class="metric-card-value text-negative">-$42.8M (-14.2%)</div>
        <div class="metric-card-sub">2008 Global Financial Crisis Model</div>
      </div>
      <div class="metric-card">
        <div class="metric-card-title">Stress Capital Buffer</div>
        <div class="metric-card-value text-positive">$85.0M</div>
        <div class="metric-card-sub">Adequate for 99.9% 10-day tail events</div>
      </div>
      <div class="metric-card">
        <div class="metric-card-title">Liquidity Shortfall Risk</div>
        <div class="metric-card-value text-warning">Low (2.1%)</div>
        <div class="metric-card-sub">Unfunded commitments stress tested</div>
      </div>
    </div>

    <!-- Stress Scenarios Grid -->
    <div class="card p-4 mb-6">
      <div class="card-header">
        <h3 class="card-title">Pre-Configured Stress Scenarios</h3>
      </div>
      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Scenario Name</th>
              <th>Market Shock Parameters</th>
              <th>Portfolio Impact ($)</th>
              <th>P&L Shock (%)</th>
              <th>Capital Tier Impact</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>2008 Lehman Collapse</strong></td>
              <td>Equities -45%, Credit Spreads +450bps</td>
              <td class="text-negative">-$42,800,000</td>
              <td><span class="badge badge-error">-14.2%</span></td>
              <td>Tier 2 Buffer Breach</td>
              <td><button class="btn btn-sm btn-secondary">Drill Down</button></td>
            </tr>
            <tr>
              <td><strong>2020 COVID Market Crash</strong></td>
              <td>Equities -34%, VIX +250%, Oil -65%</td>
              <td class="text-negative">-$31,500,000</td>
              <td><span class="badge badge-error">-10.5%</span></td>
              <td>Tier 1 Adequate</td>
              <td><button class="btn btn-sm btn-secondary">Drill Down</button></td>
            </tr>
            <tr>
              <td><strong>2023 Central Bank Rate Surge</strong></td>
              <td>Rates +200bps Shift, Curve Inversion</td>
              <td class="text-negative">-$18,200,000</td>
              <td><span class="badge badge-warning">-6.1%</span></td>
              <td>Normal Reserves</td>
              <td><button class="btn btn-sm btn-secondary">Drill Down</button></td>
            </tr>
            <tr>
              <td><strong>Geopolitical Oil Supply Shock</strong></td>
              <td>Brent Oil +80%, Inflation Expectations +150bps</td>
              <td class="text-negative">-$12,400,000</td>
              <td><span class="badge badge-warning">-4.1%</span></td>
              <td>Normal Reserves</td>
              <td><button class="btn btn-sm btn-secondary">Drill Down</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  return container;
}
