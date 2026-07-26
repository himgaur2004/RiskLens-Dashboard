/* ============================================================
   REGULATORY REPORT SCREEN
   Basel III/IV, MiFID II, Dodd-Frank compliance dashboard
   ============================================================ */

import { AppState } from '../main.js';
import { showToast } from '../components/toast.js';

let activeTab = 'basel';

const regData = {
  basel: {
    title: 'Basel III/IV Capital Adequacy',
    status: 'compliant',
    lastUpdated: new Date().toISOString().split('T')[0],
    metrics: [
      { name: 'CET1 Ratio', value: '14.2%', limit: '≥ 4.5%', status: 'pass' },
      { name: 'Tier 1 Capital Ratio', value: '16.1%', limit: '≥ 6.0%', status: 'pass' },
      { name: 'Total Capital Ratio', value: '19.8%', limit: '≥ 8.0%', status: 'pass' },
      { name: 'Leverage Ratio', value: '5.4%', limit: '≥ 3.0%', status: 'pass' },
      { name: 'LCR (Liquidity Coverage)', value: '142%', limit: '≥ 100%', status: 'pass' },
      { name: 'NSFR (Net Stable Funding)', value: '118%', limit: '≥ 100%', status: 'pass' },
      { name: 'Countercyclical Buffer', value: '2.5%', limit: '0–2.5%', status: 'pass' },
      { name: 'Risk-Weighted Assets (RWA)', value: '$4.82B', limit: '—', status: 'info' },
    ],
    breakdown: [
      { label: 'Credit Risk RWA', value: '$3.12B', pct: 64.7 },
      { label: 'Market Risk RWA', value: '$0.89B', pct: 18.5 },
      { label: 'Operational Risk RWA', value: '$0.81B', pct: 16.8 },
    ],
  },
  mifid: {
    title: 'MiFID II / MiFIR Compliance',
    status: 'compliant',
    lastUpdated: new Date().toISOString().split('T')[0],
    metrics: [
      { name: 'Best Execution Reports', value: 'Filed', limit: 'Quarterly', status: 'pass' },
      { name: 'Transaction Reporting', value: '99.97%', limit: '≥ 99.5%', status: 'pass' },
      { name: 'Product Governance', value: 'Active', limit: 'Required', status: 'pass' },
      { name: 'Cost Disclosure', value: 'Published', limit: 'Annual', status: 'pass' },
      { name: 'Algo Trading Flags', value: '12 flagged', limit: 'Monitor', status: 'warning' },
      { name: 'Position Limits', value: 'Within', limit: 'Commodity', status: 'pass' },
    ],
  },
  dodd: {
    title: 'Dodd-Frank Act Compliance',
    status: 'pending',
    lastUpdated: new Date().toISOString().split('T')[0],
    metrics: [
      { name: 'Swap Dealer Registration', value: 'Active', limit: 'Required', status: 'pass' },
      { name: 'Central Clearing', value: '98.2%', limit: '≥ 95%', status: 'pass' },
      { name: 'Trade Reporting (SDR)', value: '100%', limit: '100%', status: 'pass' },
      { name: 'Margin Requirements', value: 'Compliant', limit: 'IM/VM', status: 'pass' },
      { name: 'Volcker Rule', value: 'Review', limit: 'Q3 2026', status: 'warning' },
      { name: 'Stress Test (DFAST)', value: 'Pending', limit: 'Annual', status: 'pending' },
    ],
  },
};

const timeline = [
  { date: '2026-01-15', title: 'Basel III Annual Review — Passed', status: 'completed' },
  { date: '2026-03-30', title: 'MiFID II Q1 Best Execution Report Filed', status: 'completed' },
  { date: '2026-04-22', title: 'DFAST Scenario Submission', status: 'completed' },
  { date: '2026-06-15', title: 'Volcker Rule Compliance Audit', status: 'completed' },
  { date: '2026-07-25', title: 'MiFID II Q2 Transaction Reporting', status: 'completed' },
  { date: '2026-09-01', title: 'DFAST Results Publication', status: 'upcoming' },
  { date: '2026-10-15', title: 'Basel IV FRTB Migration (Phase 1)', status: 'upcoming' },
  { date: '2026-12-31', title: 'Annual Regulatory Filing Deadline', status: 'upcoming' },
];

function statusBadge(status) {
  const map = {
    compliant: { cls: 'compliant', text: '✓ Compliant' },
    'non-compliant': { cls: 'non-compliant', text: '✗ Non-Compliant' },
    pending: { cls: 'pending', text: '◷ Pending Review' },
  };
  const s = map[status] || map.pending;
  return `<span class="reg-compliance-badge ${s.cls}">${s.text}</span>`;
}

function statusIcon(status) {
  const map = { pass: '✅', warning: '⚠️', pending: '⏳', info: 'ℹ️' };
  return map[status] || '—';
}

export function renderRegulatoryReport() {
  const container = document.createElement('div');
  container.className = 'screen-content';

  const data = regData[activeTab];

  container.innerHTML = `
    <div class="dashboard-header">
      <div>
        <h1 class="section-title">Regulatory Compliance Dashboard</h1>
        <p class="section-subtitle">Real-time compliance monitoring across regulatory frameworks</p>
      </div>
      <div style="display:flex; gap:var(--space-2);">
        <button class="btn btn-secondary" id="reg-export">📄 Export PDF</button>
        <button class="btn btn-secondary" id="reg-audit-log">📋 Audit Log</button>
      </div>
    </div>

    <div class="reg-report-layout">
      <!-- Tab Selector -->
      <div class="reg-report-tabs" id="reg-tabs">
        <button class="reg-report-tab ${activeTab === 'basel' ? 'active' : ''}" data-tab="basel">Basel III/IV</button>
        <button class="reg-report-tab ${activeTab === 'mifid' ? 'active' : ''}" data-tab="mifid">MiFID II</button>
        <button class="reg-report-tab ${activeTab === 'dodd' ? 'active' : ''}" data-tab="dodd">Dodd-Frank</button>
      </div>

      <!-- Summary Cards -->
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:var(--space-4);">
        <div class="metric-card">
          <div class="metric-card-label">Overall Status</div>
          <div style="margin-top:var(--space-2);">${statusBadge(data.status)}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Last Updated</div>
          <div class="metric-card-value" style="font-size:var(--type-scale-16);">${data.lastUpdated}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Checks Passed</div>
          <div class="metric-card-value" style="font-size:var(--type-scale-24); color:var(--color-semantic-pnl-positive);">
            ${data.metrics.filter(m => m.status === 'pass').length}/${data.metrics.length}
          </div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Items Flagged</div>
          <div class="metric-card-value" style="font-size:var(--type-scale-24); color:${data.metrics.some(m => m.status === 'warning' || m.status === 'pending') ? 'var(--color-semantic-risk-caution)' : 'var(--color-semantic-pnl-positive)'};">
            ${data.metrics.filter(m => m.status === 'warning' || m.status === 'pending').length}
          </div>
        </div>
      </div>

      <!-- Main Content: Two Columns -->
      <div style="display:grid; grid-template-columns: 1fr 360px; gap:var(--space-5);">
        <!-- Compliance Metrics -->
        <div class="reg-report-card">
          <div class="reg-report-card-header">
            <h3 class="section-title" style="font-size:var(--type-scale-16); margin:0;">${data.title}</h3>
            ${statusBadge(data.status)}
          </div>

          <div class="data-table-wrapper" style="background:transparent; border:none;">
            <table class="data-table" style="width:100%;">
              <thead>
                <tr>
                  <th style="text-align:left;">Metric</th>
                  <th style="text-align:right;">Value</th>
                  <th style="text-align:right;">Requirement</th>
                  <th style="text-align:center;">Status</th>
                </tr>
              </thead>
              <tbody>
                ${data.metrics.map(m => `
                  <tr>
                    <td style="text-align:left;">${m.name}</td>
                    <td style="text-align:right; font-family:var(--font-family-mono); font-weight:600;">${m.value}</td>
                    <td style="text-align:right; color:var(--color-text-tertiary);">${m.limit}</td>
                    <td style="text-align:center;">${statusIcon(m.status)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          ${activeTab === 'basel' && data.breakdown ? `
            <hr style="border:none; border-top:1px solid var(--color-border-default); margin:var(--space-4) 0;">
            <h4 style="font-size:var(--type-scale-14); font-weight:var(--font-weight-semibold); color:var(--color-text-primary); margin-bottom:var(--space-3);">RWA Breakdown</h4>
            ${data.breakdown.map(b => `
              <div class="reg-metric-row">
                <span class="reg-metric-name">${b.label}</span>
                <div style="display:flex; align-items:center; gap:var(--space-3);">
                  <div style="width:120px; height:8px; background:var(--color-surface-hover); border-radius:var(--radius-full); overflow:hidden;">
                    <div style="width:${b.pct}%; height:100%; background:var(--color-interactive-primary); border-radius:var(--radius-full);"></div>
                  </div>
                  <span class="reg-metric-value">${b.value} (${b.pct}%)</span>
                </div>
              </div>
            `).join('')}
          ` : ''}
        </div>

        <!-- Compliance Timeline -->
        <div class="reg-report-card">
          <h3 class="section-title" style="font-size:var(--type-scale-16); margin-bottom:var(--space-4);">📅 Compliance Timeline</h3>
          <div class="reg-timeline">
            ${timeline.map(t => `
              <div class="reg-timeline-item ${t.status}">
                <div class="reg-timeline-date">${t.date}</div>
                <div class="reg-timeline-title">${t.title}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  requestAnimationFrame(() => bindRegEvents(container));

  return container;
}

function bindRegEvents(container) {
  const tabsContainer = document.getElementById('reg-tabs');
  if (!tabsContainer) return;

  tabsContainer.addEventListener('click', (e) => {
    const tab = e.target.closest('.reg-report-tab');
    if (!tab) return;
    const tabId = tab.dataset.tab;
    if (tabId && tabId !== activeTab) {
      activeTab = tabId;
      const main = document.getElementById('main-content');
      if (main) {
        main.innerHTML = '';
        main.appendChild(renderRegulatoryReport());
      }
    }
  });

  document.getElementById('reg-export')?.addEventListener('click', () => {
    showToast('info', 'Export Complete', '📄 Regulatory report exported as PDF');
  });
}
