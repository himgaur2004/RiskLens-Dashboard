/* ============================================================
   RISKLENS — DRAWDOWN ANALYSIS SCREEN (DAY 7-9 DELIVERABLE)
   ============================================================ */

import { AppState, navigateTo, formatValue } from '../main.js';

export function renderDrawdown() {
  const container = document.createElement('div');
  container.className = 'screen-container';

  container.innerHTML = `
    <div class="screen-header">
      <div>
        <h1 class="screen-title">Drawdown & Peak-to-Trough Analysis</h1>
        <p class="screen-subtitle">Track historical drawdown severity, recovery durations, and maximum drawdown limits.</p>
      </div>
    </div>

    <!-- Drawdown Overview Cards -->
    <div class="grid grid-3 gap-4 mb-6">
      <div class="metric-card">
        <div class="metric-card-title">Max Drawdown (1Y)</div>
        <div class="metric-card-value text-negative">-8.4%</div>
        <div class="metric-card-sub">Occurred Oct 2025 (Duration: 18 Days)</div>
      </div>
      <div class="metric-card">
        <div class="metric-card-title">Current Drawdown</div>
        <div class="metric-card-value text-warning">-2.1%</div>
        <div class="metric-card-sub">From peak of $306.2M on Jan 14</div>
      </div>
      <div class="metric-card">
        <div class="metric-card-title">Avg Recovery Time</div>
        <div class="metric-card-value">12.4 Days</div>
        <div class="metric-card-sub">Historical average across 14 events</div>
      </div>
    </div>

    <!-- Drawdown Event History Table -->
    <div class="card p-4">
      <div class="card-header">
        <h3 class="card-title">Historical Drawdown Events</h3>
      </div>
      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Peak Date</th>
              <th>Trough Date</th>
              <th>Recovery Date</th>
              <th>Peak NAV ($M)</th>
              <th>Drawdown Depth (%)</th>
              <th>Recovery (Days)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2025-10-02</td>
              <td>2025-10-20</td>
              <td>2025-11-08</td>
              <td>$298.5M</td>
              <td class="text-negative">-8.4%</td>
              <td>19 Days</td>
              <td><span class="badge badge-success">Recovered</span></td>
            </tr>
            <tr>
              <td>2025-06-12</td>
              <td>2025-06-24</td>
              <td>2025-07-04</td>
              <td>$282.1M</td>
              <td class="text-negative">-5.2%</td>
              <td>10 Days</td>
              <td><span class="badge badge-success">Recovered</span></td>
            </tr>
            <tr>
              <td>2026-01-14</td>
              <td>2026-01-22</td>
              <td>Active</td>
              <td>$306.2M</td>
              <td class="text-warning">-2.1%</td>
              <td>7 Days (Ongoing)</td>
              <td><span class="badge badge-warning">Active Drawdown</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  return container;
}
