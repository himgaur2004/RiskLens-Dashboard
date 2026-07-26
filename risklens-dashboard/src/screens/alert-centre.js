/* ============================================================
   ALERT CENTRE — 4-tier priority alert system
   Acknowledgement workflow, audit trail, calendar heatmap
   ============================================================ */

import { AppState, formatCurrencyShort } from '../main.js';
import { showModal, closeModal, showToast } from '../components/toast.js';

export function renderAlertCentre() {
  const alerts = AppState.alerts || [];
  const active = alerts.filter(a => a.status === 'active');
  const acknowledged = alerts.filter(a => a.status === 'acknowledged');

  // Count by priority
  const counts = { p1: 0, p2: 0, p3: 0, p4: 0, total: active.length };
  active.forEach(a => { counts[`p${a.priority}`]++; });

  const el = document.createElement('div');
  el.className = 'page-enter';

  el.innerHTML = `
    <div class="dashboard-header">
      <div class="dashboard-header-left">
        <div class="breadcrumb">
          <span class="breadcrumb-item" data-nav="dashboard">Dashboard</span>
          <span class="breadcrumb-sep">›</span>
          <span class="breadcrumb-item current">Alert Centre</span>
        </div>
        <h1 class="dashboard-title" style="margin-top: var(--space-2);">Alert Centre</h1>
      </div>
      <div class="dashboard-header-actions">
        <button class="btn btn-secondary btn-sm">📤 Export Log</button>
        <button class="btn btn-ghost btn-sm">⚙️ Preferences</button>
      </div>
    </div>

    <!-- Alert Stats -->
    <div class="alert-stats stagger" style="margin-bottom: var(--space-6);">
      <div class="alert-stat-card" style="border-left: 3px solid var(--color-semantic-alert-critical);">
        <div class="alert-stat-value" style="color: var(--color-semantic-alert-critical);">${counts.p1}</div>
        <div class="alert-stat-label">P1 Critical</div>
      </div>
      <div class="alert-stat-card" style="border-left: 3px solid var(--color-semantic-alert-high);">
        <div class="alert-stat-value" style="color: var(--color-semantic-alert-high);">${counts.p2}</div>
        <div class="alert-stat-label">P2 High</div>
      </div>
      <div class="alert-stat-card" style="border-left: 3px solid var(--color-semantic-alert-medium);">
        <div class="alert-stat-value" style="color: var(--color-semantic-alert-medium);">${counts.p3}</div>
        <div class="alert-stat-label">P3 Medium</div>
      </div>
      <div class="alert-stat-card" style="border-left: 3px solid var(--color-semantic-alert-low);">
        <div class="alert-stat-value" style="color: var(--color-semantic-alert-low);">${counts.p4}</div>
        <div class="alert-stat-label">P4 Low</div>
      </div>
    </div>

    <!-- Alert Priority Model Reference -->
    <div class="chart-container" style="margin-bottom: var(--space-6);">
      <div class="chart-header">
        <div class="chart-title">4-Tier Alert Priority Model</div>
        <button class="btn btn-ghost btn-sm" id="collapse-priority-ref">−</button>
      </div>
      <div class="chart-body" style="min-height: auto; padding: var(--space-3) var(--space-5);" id="priority-ref-body">
        <div style="overflow-x: auto;">
          <table class="data-table" style="font-size: 12px;">
            <thead>
              <tr>
                <th style="width: 80px;">Priority</th>
                <th>Trigger</th>
                <th>Visual</th>
                <th class="hide-mobile">Sound</th>
                <th>Required Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="badge badge-breach">P1 Critical</span></td>
                <td>VaR breach &gt;10% of limit</td>
                <td>Full-width red banner + pulse</td>
                <td class="hide-mobile">Alarm tone</td>
                <td>Immediate ack + mandatory comment</td>
              </tr>
              <tr>
                <td><span class="badge" style="background: rgba(249,115,22,0.15); color: var(--color-semantic-alert-high);">P2 High</span></td>
                <td>VaR within 5% of limit</td>
                <td>Orange card in alert panel</td>
                <td class="hide-mobile">Chime</td>
                <td>Ack within 30 min</td>
              </tr>
              <tr>
                <td><span class="badge badge-caution">P3 Medium</span></td>
                <td>Unusual correlation shift</td>
                <td>Yellow badge on widget</td>
                <td class="hide-mobile">None</td>
                <td>Review within 4 hrs</td>
              </tr>
              <tr>
                <td><span class="badge badge-neutral">P4 Low</span></td>
                <td>Data quality flag</td>
                <td>Grey info icon</td>
                <td class="hide-mobile">None</td>
                <td>Informational only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="alert-filters">
      <div class="filter-chip active" data-filter="all">All (${alerts.length})</div>
      <div class="filter-chip" data-filter="active">Active (${active.length})</div>
      <div class="filter-chip" data-filter="acknowledged">Acknowledged (${acknowledged.length})</div>
      <div style="flex: 1;"></div>
      <div class="search-bar" style="width: 200px;">
        <span class="search-bar-icon">🔍</span>
        <input class="input-field" type="search" placeholder="Search alerts..." style="padding-left: 36px; height: 32px; font-size: 12px;" aria-label="Search alerts" />
      </div>
    </div>

    <!-- Alert List + Detail -->
    <div class="alert-centre-layout">
      <div class="alert-list stagger" id="alert-list">
        ${alerts.map(a => renderAlertCard(a)).join('')}
      </div>

      <!-- Detail Panel -->
      <div class="alert-detail" id="alert-detail">
        <div style="text-align: center; padding: var(--space-8) 0; color: var(--color-text-tertiary);">
          <div style="font-size: 36px; margin-bottom: var(--space-3);">🔔</div>
          <div>Select an alert to view details</div>
        </div>
      </div>
    </div>
  `;

  // Bind events
  requestAnimationFrame(() => {
    // Alert card clicks
    el.querySelectorAll('.alert-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.alertId;
        const alert = alerts.find(a => a.id === id);
        if (alert) showAlertDetail(el, alert);
      });
    });

    // Filter chips
    el.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        el.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const filter = chip.dataset.filter;
        filterAlerts(el, filter, alerts);
      });
    });

    // Collapse priority ref
    const collapseBtn = el.querySelector('#collapse-priority-ref');
    const refBody = el.querySelector('#priority-ref-body');
    if (collapseBtn && refBody) {
      collapseBtn.addEventListener('click', () => {
        refBody.style.display = refBody.style.display === 'none' ? 'block' : 'none';
        collapseBtn.textContent = refBody.style.display === 'none' ? '+' : '−';
      });
    }
  });

  return el;
}

function renderAlertCard(alert) {
  const icons = { 1: '🚨', 2: '⚠️', 3: '📊', 4: 'ℹ️' };
  const timeAgo = getTimeAgo(alert.timestamp);
  const isNew = alert.status === 'active' && !alert.acknowledged;

  return `
    <div class="alert-card alert-p${alert.priority} ${isNew ? 'alert-new' : ''} ${alert.acknowledged ? 'alert-acknowledged' : ''}"
         data-alert-id="${alert.id}" role="button" tabindex="0" aria-label="${alert.title}">
      <div class="alert-card-icon">${icons[alert.priority]}</div>
      <div class="alert-card-body">
        <div class="alert-card-title">${alert.title}</div>
        <div class="alert-card-desc">${alert.desc}</div>
        <div class="alert-card-meta">
          <span class="badge badge-${alert.priority === 1 ? 'breach' : alert.priority === 2 ? 'warning' : alert.priority === 3 ? 'caution' : 'neutral'}">
            <span class="badge-dot"></span>
            P${alert.priority}
          </span>
          <span>•</span>
          <span>${alert.source}</span>
          <span>•</span>
          <span class="mono">${timeAgo}</span>
          ${alert.acknowledged ? '<span>•</span><span class="badge badge-safe">Acknowledged</span>' : ''}
        </div>
      </div>
    </div>
  `;
}

function showAlertDetail(parentEl, alert) {
  const detail = parentEl.querySelector('#alert-detail');
  if (!detail) return;

  const timeFormatted = new Date(alert.timestamp).toLocaleString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  });

  detail.innerHTML = `
    <div class="alert-detail-header">
      <h3 style="font-size: var(--type-scale-16); font-weight: var(--font-weight-semibold);">Alert Detail</h3>
      <span class="badge badge-${alert.priority === 1 ? 'breach' : alert.priority === 2 ? 'warning' : alert.priority === 3 ? 'caution' : 'neutral'}">
        P${alert.priority}
      </span>
    </div>

    <div class="alert-detail-section">
      <div class="alert-detail-label">Title</div>
      <div class="alert-detail-value">${alert.title}</div>
    </div>

    <div class="alert-detail-section">
      <div class="alert-detail-label">Description</div>
      <div class="alert-detail-value" style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.6;">${alert.desc}</div>
    </div>

    <div class="alert-detail-section">
      <div class="alert-detail-label">Details</div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-2); font-size: 13px;">
        <div><span class="text-tertiary">Source:</span> ${alert.source}</div>
        <div><span class="text-tertiary">Trigger:</span> ${alert.trigger}</div>
        <div><span class="text-tertiary">Time:</span> <span class="mono">${timeFormatted}</span></div>
        <div><span class="text-tertiary">ID:</span> <span class="mono">${alert.id}</span></div>
      </div>
    </div>

    <hr class="divider" />

    ${alert.acknowledged ? renderAcknowledgedInfo(alert) : renderAcknowledgeButton(alert)}

    <div class="alert-detail-section" style="margin-top: var(--space-4);">
      <div class="alert-detail-label">Audit Trail</div>
      <div class="audit-trail">
        <div class="audit-entry">
          <div class="audit-entry-time">${timeFormatted}</div>
          <div class="audit-entry-desc">Alert triggered by ${alert.source}</div>
        </div>
        ${alert.acknowledged ? `
          <div class="audit-entry">
            <div class="audit-entry-time">${new Date(alert.acknowledgedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })}</div>
            <div class="audit-entry-desc">Acknowledged by ${alert.acknowledgedBy} — Action: ${alert.action}</div>
          </div>
          <div class="audit-entry">
            <div class="audit-entry-time">${new Date(alert.acknowledgedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })}</div>
            <div class="audit-entry-desc">Comment: "${alert.comment}"</div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  // Bind acknowledge button
  const ackBtn = detail.querySelector('#ack-btn');
  if (ackBtn) {
    ackBtn.addEventListener('click', () => openAckModal(alert));
  }
}

function renderAcknowledgedInfo(alert) {
  return `
    <div class="alert-detail-section">
      <div class="alert-detail-label">Acknowledgement</div>
      <div style="background: rgba(15,169,104,0.08); border: 1px solid rgba(15,169,104,0.2); border-radius: var(--radius-md); padding: var(--space-3); font-size: 13px;">
        <div style="color: var(--color-semantic-risk-safe); font-weight: var(--font-weight-medium); margin-bottom: var(--space-1);">✓ Acknowledged</div>
        <div class="text-secondary">By: ${alert.acknowledgedBy}</div>
        <div class="text-secondary">Action: ${alert.action}</div>
        <div class="text-secondary" style="margin-top: var(--space-1);">"${alert.comment}"</div>
      </div>
    </div>
  `;
}

function renderAcknowledgeButton(alert) {
  return `
    <button class="btn btn-primary w-full" id="ack-btn" style="margin-top: var(--space-2);">
      ✓ Acknowledge Alert
    </button>
  `;
}

function openAckModal(alert) {
  const modalHTML = `
    <div class="modal">
      <div class="modal-header">
        <div class="modal-title">Acknowledge Alert — ${alert.id}</div>
        <button class="modal-close" id="modal-close-btn">✕</button>
      </div>
      <div class="modal-body">
        <div style="margin-bottom: var(--space-4);">
          <div style="font-weight: var(--font-weight-semibold); margin-bottom: var(--space-1);">${alert.title}</div>
          <div style="font-size: 13px; color: var(--color-text-secondary);">${alert.desc}</div>
        </div>

        <div class="input-wrapper" style="margin-bottom: var(--space-4);">
          <label class="input-label">Action Category *</label>
          <div style="display: flex; flex-direction: column; gap: var(--space-2); margin-top: var(--space-2);">
            <label class="radio"><input type="radio" name="ack-action" value="Investigating" checked /> Investigating</label>
            <label class="radio"><input type="radio" name="ack-action" value="Hedging" /> Hedging</label>
            <label class="radio"><input type="radio" name="ack-action" value="Escalating" /> Escalating</label>
            <label class="radio"><input type="radio" name="ack-action" value="Accepting Risk" /> Accepting Risk</label>
          </div>
        </div>

        <div class="input-wrapper" style="margin-bottom: var(--space-4);">
          <label class="input-label" for="ack-comment">Comment * (minimum 20 characters)</label>
          <textarea class="input-field" id="ack-comment" rows="3" placeholder="Describe the action being taken..." style="resize: vertical; min-height: 80px; font-family: var(--font-family-sans);"></textarea>
          <div class="input-hint" id="ack-char-count">0/20 characters minimum</div>
        </div>

        <div class="input-wrapper">
          <label class="checkbox">
            <input type="checkbox" id="ack-escalate" />
            <span>Escalate to supervisor</span>
          </label>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-ghost" id="modal-cancel-btn">Cancel</button>
        <button class="btn btn-primary" id="modal-submit-btn" disabled>Submit Acknowledgement</button>
      </div>
    </div>
  `;

  showModal(modalHTML);

  // Bind modal events
  requestAnimationFrame(() => {
    const closeBtn = document.getElementById('modal-close-btn');
    const cancelBtn = document.getElementById('modal-cancel-btn');
    const submitBtn = document.getElementById('modal-submit-btn');
    const commentField = document.getElementById('ack-comment');
    const charCount = document.getElementById('ack-char-count');

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    if (commentField && charCount && submitBtn) {
      commentField.addEventListener('input', () => {
        const len = commentField.value.length;
        charCount.textContent = `${len}/20 characters minimum`;
        charCount.style.color = len >= 20 ? 'var(--color-semantic-risk-safe)' : 'var(--color-text-tertiary)';
        submitBtn.disabled = len < 20;
      });
    }

    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        const comment = commentField?.value || '';
        if (comment.length < 20) return;

        const action = document.querySelector('input[name="ack-action"]:checked')?.value || 'Investigating';
        const escalate = document.getElementById('ack-escalate')?.checked || false;

        // Update alert state
        alert.status = 'acknowledged';
        alert.acknowledged = true;
        alert.acknowledgedBy = AppState.roles[AppState.currentRole].label;
        alert.acknowledgedAt = new Date().toISOString();
        alert.action = action;
        alert.comment = comment;

        closeModal();
        showToast('success', 'Alert Acknowledged', `${alert.id} has been acknowledged. Action: ${action}`);

        // Re-render alert centre
        const main = document.getElementById('main-content');
        if (main) {
          main.innerHTML = '';
          main.appendChild(renderAlertCentre());
          requestAnimationFrame(() => {
            const { SparklineRenderer } = require('../components/sparkline.js');
            SparklineRenderer.renderAll();
          });
        }
      });
    }
  });
}

function filterAlerts(parentEl, filter, alerts) {
  const list = parentEl.querySelector('#alert-list');
  if (!list) return;

  let filtered = alerts;
  if (filter === 'active') filtered = alerts.filter(a => a.status === 'active');
  if (filter === 'acknowledged') filtered = alerts.filter(a => a.status === 'acknowledged');

  list.innerHTML = filtered.map(a => renderAlertCard(a)).join('');

  // Re-bind click events
  list.querySelectorAll('.alert-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.alertId;
      const alert = alerts.find(a => a.id === id);
      if (alert) showAlertDetail(parentEl, alert);
    });
  });
}

function getTimeAgo(timestamp) {
  const diff = Date.now() - new Date(timestamp).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
