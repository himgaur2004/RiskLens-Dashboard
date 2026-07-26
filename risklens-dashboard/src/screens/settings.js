/* ============================================================
   SETTINGS SCREEN — Role config, theme, alerts, layout
   ============================================================ */

import { AppState } from '../main.js';
import { showToast } from '../components/toast.js';

export function renderSettings() {
  const el = document.createElement('div');
  el.className = 'page-enter';

  el.innerHTML = `
    <div class="dashboard-header">
      <div class="dashboard-header-left">
        <div class="breadcrumb">
          <span class="breadcrumb-item" data-nav="dashboard">Dashboard</span>
          <span class="breadcrumb-sep">›</span>
          <span class="breadcrumb-item current">Settings</span>
        </div>
        <h1 class="dashboard-title" style="margin-top: var(--space-2);">Settings</h1>
      </div>
    </div>

    <div class="settings-layout">
      <!-- Settings Sidebar Nav -->
      <div class="settings-sidebar">
        <button class="settings-nav-item active" data-settings-tab="appearance">🎨 Appearance</button>
        <button class="settings-nav-item" data-settings-tab="role">👤 Role & Access</button>
        <button class="settings-nav-item" data-settings-tab="notifications">🔔 Notifications</button>
        <button class="settings-nav-item" data-settings-tab="dashboard">📊 Dashboard Layout</button>
        <button class="settings-nav-item" data-settings-tab="export">📤 Export & Reports</button>
        <button class="settings-nav-item" data-settings-tab="keyboard">⌨️ Keyboard Shortcuts</button>
        <button class="settings-nav-item" data-settings-tab="about">ℹ️ About</button>
      </div>

      <!-- Settings Content -->
      <div class="settings-content" id="settings-content">
        ${renderAppearanceSettings()}
      </div>
    </div>
  `;

  // Bind tab switching
  requestAnimationFrame(() => {
    el.querySelectorAll('[data-settings-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        el.querySelectorAll('.settings-nav-item').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const tabName = tab.dataset.settingsTab;
        const content = el.querySelector('#settings-content');
        if (!content) return;

        switch (tabName) {
          case 'appearance': content.innerHTML = renderAppearanceSettings(); break;
          case 'role': content.innerHTML = renderRoleSettings(); break;
          case 'notifications': content.innerHTML = renderNotificationSettings(); break;
          case 'dashboard': content.innerHTML = renderDashboardSettings(); break;
          case 'export': content.innerHTML = renderExportSettings(); break;
          case 'keyboard': content.innerHTML = renderKeyboardSettings(); break;
          case 'about': content.innerHTML = renderAboutSettings(); break;
        }
        bindSettingsEvents(content);
      });
    });
    bindSettingsEvents(el);
  });

  return el;
}

function renderAppearanceSettings() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">Appearance</div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Theme</div>
          <div class="settings-row-desc">Choose between dark and light mode</div>
        </div>
        <label class="toggle">
          <input type="checkbox" id="theme-setting" ${AppState.theme === 'dark' ? 'checked' : ''} />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
          <span class="toggle-label">${AppState.theme === 'dark' ? 'Dark' : 'Light'}</span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Sidebar Collapsed</div>
          <div class="settings-row-desc">Minimize sidebar to icon-only mode</div>
        </div>
        <label class="toggle">
          <input type="checkbox" ${AppState.sidebarCollapsed ? 'checked' : ''} />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Data Font Size</div>
          <div class="settings-row-desc">Adjust font size for numerical data</div>
        </div>
        <div class="select-wrapper">
          <select class="select-field" style="width: 120px;">
            <option>Small (12px)</option>
            <option selected>Default (14px)</option>
            <option>Large (16px)</option>
          </select>
        </div>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Animations</div>
          <div class="settings-row-desc">Enable micro-animations and transitions</div>
        </div>
        <label class="toggle">
          <input type="checkbox" checked />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Locale-Aware Colors</div>
          <div class="settings-row-desc">Western: Green=Gain, Red=Loss · East Asian: Red=Gain, Green=Loss</div>
        </div>
        <div class="select-wrapper">
          <select class="select-field" style="width: 140px;">
            <option selected>Western (Default)</option>
            <option>East Asian</option>
            <option>Custom</option>
          </select>
        </div>
      </div>
    </div>
  `;
}

function renderRoleSettings() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">Role & Access Configuration</div>
      <div style="margin-bottom: var(--space-4); font-size: 13px; color: var(--color-text-secondary); line-height: 1.6;">
        Role-based access is enforced server-side via component variants with role-based visibility props.
        Client-side role selection adjusts the UI density and available features. It does NOT replace server-side authorization.
      </div>
      ${Object.entries(AppState.roles).map(([key, role]) => `
        <div class="settings-row" style="cursor: pointer;" data-set-role="${key}">
          <div style="display: flex; align-items: center; gap: var(--space-3);">
            <span style="font-size: 24px;">${role.icon}</span>
            <div>
              <div class="settings-row-label">${role.label}</div>
              <div class="settings-row-desc">${role.desc}</div>
            </div>
          </div>
          <label class="radio">
            <input type="radio" name="role-setting" value="${key}" ${AppState.currentRole === key ? 'checked' : ''} />
          </label>
        </div>
      `).join('')}
    </div>
  `;
}

function renderNotificationSettings() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">Alert & Notification Preferences</div>
      <div style="margin-bottom: var(--space-3); padding: var(--space-3); background: rgba(234,179,8,0.08); border: 1px solid rgba(234,179,8,0.2); border-radius: var(--radius-md); font-size: 12px; color: var(--color-semantic-risk-caution);">
        ⚠️ Audio alerts are reserved for properly prioritized alerts only. Defaulting all alerts to audio worsens alert fatigue. Proper severity classification is the primary mitigation.
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">P1 Critical — Audio Alert</div>
          <div class="settings-row-desc">Alarm tone for VaR breaches &gt;10% of limit</div>
        </div>
        <label class="toggle">
          <input type="checkbox" checked />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
          <span class="toggle-label">On</span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">P2 High — Chime</div>
          <div class="settings-row-desc">Chime for near-limit warnings</div>
        </div>
        <label class="toggle">
          <input type="checkbox" checked />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
          <span class="toggle-label">On</span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">P3 Medium — Sound</div>
          <div class="settings-row-desc">No sound by default (reduces fatigue)</div>
        </div>
        <label class="toggle">
          <input type="checkbox" />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
          <span class="toggle-label">Off</span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">P4 Low — Sound</div>
          <div class="settings-row-desc">Informational only, no sound</div>
        </div>
        <label class="toggle">
          <input type="checkbox" />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
          <span class="toggle-label">Off</span>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Stale Data Warning</div>
          <div class="settings-row-desc">Show badge if no data update in 30 seconds</div>
        </div>
        <label class="toggle">
          <input type="checkbox" checked />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Desktop Notifications</div>
          <div class="settings-row-desc">Push browser notifications for P1/P2 alerts</div>
        </div>
        <label class="toggle">
          <input type="checkbox" checked />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
        </label>
      </div>
    </div>
  `;
}

function renderDashboardSettings() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">Dashboard Layout Customization</div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Default View</div>
          <div class="settings-row-desc">Starting screen after login</div>
        </div>
        <div class="select-wrapper">
          <select class="select-field" style="width: 160px;">
            <option selected>Portfolio Overview</option>
            <option>VaR Analysis</option>
            <option>Alert Centre</option>
            <option>Greeks Display</option>
          </select>
        </div>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Widget Density</div>
          <div class="settings-row-desc">Number of widgets visible on dashboard</div>
        </div>
        <div class="select-wrapper">
          <select class="select-field" style="width: 140px;">
            <option>Compact (6-8)</option>
            <option selected>Standard (8-12)</option>
            <option>Dense (12+)</option>
          </select>
        </div>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Auto-refresh Interval</div>
          <div class="settings-row-desc">How often data updates (WebSocket preferred)</div>
        </div>
        <div class="select-wrapper">
          <select class="select-field" style="width: 140px;">
            <option>Real-time (WS)</option>
            <option selected>3 seconds</option>
            <option>5 seconds</option>
            <option>10 seconds</option>
            <option>30 seconds</option>
          </select>
        </div>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Show Progressive Disclosure Tiers</div>
          <div class="settings-row-desc">Display Tier 1/2/3 labels on dashboard</div>
        </div>
        <label class="toggle">
          <input type="checkbox" checked />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
        </label>
      </div>
    </div>
  `;
}

function renderExportSettings() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">Export & Report Preferences</div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Default Export Format</div>
          <div class="settings-row-desc">File format for report exports</div>
        </div>
        <div class="select-wrapper">
          <select class="select-field" style="width: 120px;">
            <option selected>PDF</option>
            <option>CSV</option>
            <option>Excel (.xlsx)</option>
            <option>PPT</option>
          </select>
        </div>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Include Charts in Export</div>
          <div class="settings-row-desc">Embed chart images in exported reports</div>
        </div>
        <label class="toggle">
          <input type="checkbox" checked />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
        </label>
      </div>
      <div class="settings-row">
        <div>
          <div class="settings-row-label">Scheduled Reports</div>
          <div class="settings-row-desc">Auto-generate and email daily risk summary</div>
        </div>
        <label class="toggle">
          <input type="checkbox" />
          <div class="toggle-track"><div class="toggle-thumb"></div></div>
        </label>
      </div>
    </div>
  `;
}

function renderKeyboardSettings() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">Keyboard Shortcuts</div>
      <div style="font-size: 13px; color: var(--color-text-secondary); margin-bottom: var(--space-4);">
        Keyboard navigation follows WCAG 2.1 AA requirements. F6 cycles major panels; Tab/Shift+Tab moves between elements; Arrow keys navigate within composite widgets.
      </div>
      <div style="display: flex; flex-direction: column; gap: var(--space-3);">
        ${[
          { keys: 'F6', desc: 'Cycle major dashboard panels (sidebar → topbar → main)' },
          { keys: 'Tab / Shift+Tab', desc: 'Move between interactive elements in current panel' },
          { keys: '← → ↑ ↓', desc: 'Navigate within composite widgets (tables, charts)' },
          { keys: 'Enter / Space', desc: 'Activate focused element' },
          { keys: 'Escape', desc: 'Close modal / dismiss tooltip / collapse panel' },
          { keys: 'Home / End', desc: 'Jump to first / last item' },
          { keys: 'Ctrl+/', desc: 'Open keyboard shortcut reference (this panel)' },
          { keys: 'Ctrl+Shift+V', desc: 'Navigate to VaR Analysis panel' },
          { keys: 'Ctrl+Shift+G', desc: 'Navigate to Greeks Display panel' },
          { keys: 'Ctrl+Shift+A', desc: 'Navigate to Alert Centre' },
          { keys: '⌘K', desc: 'Focus search bar' },
        ].map(s => `
          <div style="display: flex; align-items: center; gap: var(--space-4); padding: var(--space-2) 0; border-bottom: 1px solid var(--color-border-subtle);">
            <div style="min-width: 160px;">
              <kbd style="background: var(--color-surface-hover); border: 1px solid var(--color-border-default); padding: 2px 8px; border-radius: var(--radius-sm); font-family: var(--font-family-mono); font-size: 12px;">${s.keys}</kbd>
            </div>
            <div style="font-size: 13px; color: var(--color-text-secondary);">${s.desc}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAboutSettings() {
  return `
    <div class="settings-section">
      <div class="settings-section-title">About RiskLens</div>
      <div style="display: flex; align-items: center; gap: var(--space-4); margin-bottom: var(--space-6);">
        <div style="width: 48px; height: 48px; background: linear-gradient(135deg, var(--color-primitive-blue-500), var(--color-primitive-purple-500)); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 20px;">R</div>
        <div>
          <div style="font-size: var(--type-scale-18); font-weight: var(--font-weight-bold);">Risk<span style="color: var(--color-primitive-blue-400);">Lens</span> Technologies</div>
          <div style="font-size: 13px; color: var(--color-text-tertiary);">Real-Time Risk Monitoring Platform</div>
        </div>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); font-size: 13px;">
        <div>
          <div class="text-tertiary">Version</div>
          <div class="mono" style="font-weight: var(--font-weight-medium);">v2.4.1</div>
        </div>
        <div>
          <div class="text-tertiary">Build</div>
          <div class="mono">2026.07.25-prod</div>
        </div>
        <div>
          <div class="text-tertiary">Design System</div>
          <div>Atomic Design (Brad Frost, 2013)</div>
        </div>
        <div>
          <div class="text-tertiary">Accessibility</div>
          <div>WCAG 2.1 AA Compliant</div>
        </div>
        <div>
          <div class="text-tertiary">Components</div>
          <div>40+ with all variants/states</div>
        </div>
        <div>
          <div class="text-tertiary">Breakpoints</div>
          <div>375px / 768px / 1440px</div>
        </div>
      </div>
    </div>
  `;
}

function bindSettingsEvents(container) {
  // Theme toggle
  const themeSetting = container.querySelector('#theme-setting');
  if (themeSetting) {
    themeSetting.addEventListener('change', () => {
      AppState.theme = themeSetting.checked ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', AppState.theme);
      showToast('info', 'Theme Changed', `Switched to ${AppState.theme} mode`);
    });
  }

  // Role setting
  container.querySelectorAll('[data-set-role]').forEach(row => {
    row.addEventListener('click', () => {
      const role = row.dataset.setRole;
      AppState.currentRole = role;
      const radio = row.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
      showToast('info', 'Role Changed', `Switched to ${AppState.roles[role].label} view`);
    });
  });
}
