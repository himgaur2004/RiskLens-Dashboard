/* ============================================================
   RISKLENS — ALERT DETAIL & ACKNOWLEDGEMENT FLOW (DAY 9 DELIVERABLE)
   ============================================================ */

import { AppState, navigateTo, formatValue } from '../main.js';
import { showToast } from '../components/toast.js';

export function renderAlertDetail() {
  const container = document.createElement('div');
  container.className = 'screen-container';

  container.innerHTML = `
    <div class="screen-header">
      <div>
        <div style="font-size: 12px; color: var(--color-semantic-error-text); font-weight: 700; margin-bottom: 4px;">
          🚨 CRITICAL BREACH • ALERT #ALT-8941
        </div>
        <h1 class="screen-title">P1 Alert: Portfolio 99% 10-Day VaR Limit Exceeded</h1>
        <p class="screen-subtitle">Triggered at 2026-07-28T14:32:00Z • Asset Class: Tech Equities & Derivatives</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-secondary" id="back-alerts-btn">← Back to Alert Centre</button>
        <button class="btn btn-primary" id="ack-alert-btn">✅ Acknowledge & Assign Mitigation</button>
      </div>
    </div>

    <!-- Alert Breakdown Grid -->
    <div class="grid grid-3 gap-4 mb-6">
      <div class="card p-4">
        <div class="card-title mb-2">Breach Threshold</div>
        <div class="metric-card-value text-negative">$18.5M</div>
        <div class="text-secondary text-sm">Limit: $15.0M (Breach: +$3.5M / +23.3%)</div>
      </div>
      <div class="card p-4">
        <div class="card-title mb-2">Primary Risk Contributor</div>
        <div class="metric-card-value text-warning">NVDA Options Delta</div>
        <div class="text-secondary text-sm">Contributes 42.1% of total portfolio VaR</div>
      </div>
      <div class="card p-4">
        <div class="card-title mb-2">Required Action SLA</div>
        <div class="metric-card-value text-positive">14 Mins Remaining</div>
        <div class="text-secondary text-sm">SLA Target: 30 Mins (P1 Protocol)</div>
      </div>
    </div>

    <!-- Interactive Acknowledgement Workflow Box -->
    <div class="card p-6 mb-6" style="border: 2px solid var(--color-semantic-warning-border);">
      <h3 class="card-title mb-4">Interactive Alert Acknowledgement Workflow</h3>
      
      <div class="grid grid-2 gap-4 mb-4">
        <div>
          <label class="form-label">Mitigation Action Taken:</label>
          <select class="input-field" id="mitigation-select">
            <option value="hedge">Execute Delta Hedge (Sell Tech Index Futures)</option>
            <option value="reduce">De-risk Position (Liquidate 20% NVDA Options)</option>
            <option value="override">Request Temporary Limit Exemption (CRO Approval)</option>
          </select>
        </div>

        <div>
          <label class="form-label">Assignee Officer:</label>
          <input class="input-field" type="text" value="Priya Sharma (Senior PM)" readonly />
        </div>
      </div>

      <div class="mb-4">
        <label class="form-label">Risk Rationale & Notes:</label>
        <textarea class="input-field" rows="3" placeholder="Enter mitigation notes for audit trail log..."></textarea>
      </div>

      <button class="btn btn-primary" id="confirm-ack-btn">Submit Official Acknowledgement & Log Audit Trail</button>
    </div>
  `;

  // Bind Events
  setTimeout(() => {
    container.querySelector('#back-alerts-btn')?.addEventListener('click', () => navigateTo('alert-centre'));
    container.querySelector('#confirm-ack-btn')?.addEventListener('click', () => {
      showToast('success', 'Alert Acknowledged', 'Audit log #ACK-9012 recorded to blockchain compliance ledger.');
      navigateTo('alert-centre');
    });
  }, 0);

  return container;
}
