/* ============================================================
   RISKLENS — MAIN APPLICATION ENGINE
   Router, State Management, Data Simulation, Screen Rendering
   ============================================================ */

import { DataSimulator } from './data/simulator.js';
import { renderLogin } from './screens/login.js';
import { renderDashboard } from './screens/dashboard.js';
import { renderVarAnalysis } from './screens/var-analysis.js';
import { renderAlertCentre } from './screens/alert-centre.js';
import { renderGreeks } from './screens/greeks.js';
import { renderSettings } from './screens/settings.js';
import { renderWhatIf } from './screens/what-if.js';
import { renderMonteCarlo } from './screens/monte-carlo.js';
import { renderRegulatoryReport } from './screens/regulatory.js';
import { initLottieLoader } from './components/lottie-loader.js';
import { SparklineRenderer } from './components/sparkline.js';
import { ChartRenderer } from './components/charts.js';
import { showToast } from './components/toast.js';

/* ──────────────────────────────────────────────
   APPLICATION STATE
   ────────────────────────────────────────────── */
export const AppState = {
  currentScreen: 'login',
  currentRole: 'senior-pm',
  theme: 'dark',
  sidebarCollapsed: false,
  sidebarMobileOpen: false,
  connectionStatus: 'connected',
  roleDropdownOpen: false,

  roles: {
    'junior-analyst': { label: 'Junior Analyst', icon: '📊', desc: 'Simplified view with guided workflows' },
    'senior-pm':      { label: 'Senior PM',      icon: '💼', desc: 'Maximum density, all widgets visible' },
    'cro':            { label: 'Chief Risk Officer', icon: '🏛️', desc: 'Executive summary with trends' },
    'compliance':     { label: 'Compliance Officer', icon: '📋', desc: 'Audit trails and regulatory reports' },
  },

  // Portfolio data (simulated)
  portfolio: null,
  alerts: [],
  positions: [],
  greeks: [],

  // Update listeners
  listeners: [],
  subscribe(fn) { this.listeners.push(fn); },
  notify(key) { this.listeners.forEach(fn => fn(key)); },
};

/* ──────────────────────────────────────────────
   ROUTER
   ────────────────────────────────────────────── */
const screens = {
  'login':        renderLogin,
  'dashboard':    renderDashboard,
  'var-analysis': renderVarAnalysis,
  'alert-centre': renderAlertCentre,
  'greeks':       renderGreeks,
  'settings':     renderSettings,
  'what-if':      renderWhatIf,
  'monte-carlo':  renderMonteCarlo,
  'regulatory':   renderRegulatoryReport,
};

export function navigateTo(screen) {
  if (!screens[screen]) return;
  AppState.currentScreen = screen;
  renderApp();
}

/* ──────────────────────────────────────────────
   MAIN RENDER
   ────────────────────────────────────────────── */
function renderApp() {
  const app = document.getElementById('app');

  if (AppState.currentScreen === 'login') {
    app.innerHTML = '';
    app.appendChild(renderLogin());
    return;
  }

  // Build app layout with sidebar + topbar + main
  app.innerHTML = `
    <div class="app-layout ${AppState.sidebarCollapsed ? 'sidebar-collapsed' : ''}">
      <aside class="sidebar ${AppState.sidebarMobileOpen ? 'mobile-open' : ''}" id="sidebar" role="navigation" aria-label="Main Navigation">
        ${renderSidebar()}
      </aside>
      <div class="sidebar-backdrop ${AppState.sidebarMobileOpen ? 'active' : ''}" id="sidebar-backdrop"></div>
      <header class="topbar" role="banner">
        ${renderTopbar()}
      </header>
      <main class="main-content page-enter" id="main-content" role="main" aria-label="Dashboard Content">
      </main>
    </div>
  `;

  // Render current screen into main content
  const main = document.getElementById('main-content');
  const screenFn = screens[AppState.currentScreen];
  if (screenFn) {
    const content = screenFn();
    if (typeof content === 'string') {
      main.innerHTML = content;
    } else if (content instanceof HTMLElement) {
      main.appendChild(content);
    }
  }

  // Bind events
  bindGlobalEvents();

  // Initialize charts and sparklines after DOM is ready
  requestAnimationFrame(() => {
    SparklineRenderer.renderAll();
    ChartRenderer.renderAll();
    initLottieLoader();
  });
}

/* ──────────────────────────────────────────────
   SIDEBAR
   ────────────────────────────────────────────── */
function renderSidebar() {
  const navItems = [
    { id: 'dashboard',    icon: '📊', label: 'Dashboard',       screen: 'dashboard' },
    { id: 'var-analysis', icon: '📈', label: 'VaR Analysis',    screen: 'var-analysis' },
    { id: 'greeks',       icon: '🔢', label: 'Greeks Display',  screen: 'greeks' },
    { id: 'alert-centre', icon: '🔔', label: 'Alert Centre',    screen: 'alert-centre', badge: getActiveAlertCount() },
    { id: 'what-if',      icon: '⚡', label: 'What-If Builder', screen: 'what-if' },
    { id: 'monte-carlo',  icon: '🎲', label: 'Monte Carlo Viz', screen: 'monte-carlo' },
    { id: 'regulatory',   icon: '📜', label: 'Regulatory Rpt',  screen: 'regulatory' },
    { id: 'settings',     icon: '⚙️', label: 'Settings',        screen: 'settings' },
  ];

  return `
    <div class="sidebar-header">
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">R</div>
        <div class="sidebar-logo-text ${AppState.sidebarCollapsed ? 'sr-only' : ''}">Risk<span>Lens</span></div>
      </div>
    </div>
    <nav class="sidebar-nav" aria-label="Primary Navigation">
      <div class="sidebar-section-label">Analytics</div>
      ${navItems.slice(0, 4).map(item => renderNavItem(item)).join('')}
      <div class="sidebar-section-label" style="margin-top: var(--space-3);">Advanced Tools</div>
      ${navItems.slice(4, 7).map(item => renderNavItem(item)).join('')}
      <div class="sidebar-section-label" style="margin-top: var(--space-3);">System</div>
      ${navItems.slice(7).map(item => renderNavItem(item)).join('')}
    </nav>
  `;
}

function renderNavItem(item) {
  const isActive = AppState.currentScreen === item.screen && item.id === item.screen;
  return `
    <button class="nav-item ${isActive ? 'active' : ''}" data-nav="${item.screen}" aria-current="${isActive ? 'page' : 'false'}">
      <span class="nav-item-icon">${item.icon}</span>
      <span class="${AppState.sidebarCollapsed ? 'sr-only' : ''}">${item.label}</span>
      ${item.badge ? `<span class="nav-item-badge">${item.badge}</span>` : ''}
    </button>
  `;
}

/* ──────────────────────────────────────────────
   TOPBAR
   ────────────────────────────────────────────── */
function renderTopbar() {
  const role = AppState.roles[AppState.currentRole];
  const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  return `
    <button class="hamburger-btn" id="hamburger-btn" aria-label="Toggle navigation menu">☰</button>
    <nav class="breadcrumb hide-mobile" aria-label="Breadcrumb">
      <span class="breadcrumb-item" data-nav="dashboard">Dashboard</span>
      <span class="breadcrumb-sep">›</span>
      <span class="breadcrumb-item current">${getScreenTitle()}</span>
    </nav>
    <div class="nav-actions">
      <div class="nav-status hide-mobile">
        <span class="status-dot ${AppState.connectionStatus}"></span>
        <span class="mono" style="font-size: 11px;">${time}</span>
        <span>•</span>
        <span>Live</span>
      </div>
      <div class="search-bar hide-mobile" style="width: 200px;">
        <span class="search-bar-icon">🔍</span>
        <input class="input-field" type="search" placeholder="Search..." aria-label="Search dashboard" style="padding-left: 36px; height: 32px; font-size: 12px;" />
        <span class="search-bar-shortcut">⌘K</span>
      </div>
      <button class="notification-btn" id="notif-btn" aria-label="Notifications">
        🔔
        ${getActiveAlertCount() > 0 ? `<span class="notif-count">${getActiveAlertCount()}</span>` : ''}
      </button>
      <button class="theme-toggle" id="theme-toggle" aria-label="Toggle dark/light mode">
        ${AppState.theme === 'dark' ? '☀️' : '🌙'}
      </button>
      <div class="role-switcher" id="role-switcher">
        <button class="role-switcher-btn" id="role-switcher-btn" aria-expanded="${AppState.roleDropdownOpen}" aria-haspopup="listbox">
          <span>${role.icon}</span>
          <span class="hide-mobile">${role.label}</span>
          <span style="font-size: 10px; color: var(--color-text-disabled);">▾</span>
        </button>
        <div class="role-switcher-dropdown ${AppState.roleDropdownOpen ? 'open' : ''}" id="role-dropdown" role="listbox" aria-label="Select role">
          ${Object.entries(AppState.roles).map(([key, r]) => `
            <button class="role-option ${AppState.currentRole === key ? 'active' : ''}" data-role="${key}" role="option" aria-selected="${AppState.currentRole === key}">
              <span style="font-size: 20px;">${r.icon}</span>
              <div>
                <div class="role-option-name">${r.label}</div>
                <div class="role-option-desc">${r.desc}</div>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
      <div class="avatar avatar-lg">
        <span>PS</span>
        <span class="avatar-status online"></span>
      </div>
    </div>
  `;
}

function getScreenTitle() {
  const titles = {
    'dashboard': 'Portfolio Overview',
    'var-analysis': 'VaR Analysis',
    'alert-centre': 'Alert Centre',
    'greeks': 'Greeks Display',
    'what-if': 'What-If Scenario Builder',
    'monte-carlo': 'Monte Carlo Simulation',
    'regulatory': 'Regulatory Compliance Report',
    'settings': 'Settings',
  };
  return titles[AppState.currentScreen] || 'Dashboard';
}

function getActiveAlertCount() {
  return AppState.alerts.filter(a => a.status === 'active').length || 3;
}

/* ──────────────────────────────────────────────
   GLOBAL EVENT BINDINGS
   ────────────────────────────────────────────── */
function bindGlobalEvents() {
  // Navigation
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const screen = el.dataset.nav;
      AppState.sidebarMobileOpen = false;
      navigateTo(screen);
    });
  });

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      AppState.theme = AppState.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', AppState.theme);
      renderApp();
    });
  }

  // Role switcher
  const roleSwitcherBtn = document.getElementById('role-switcher-btn');
  if (roleSwitcherBtn) {
    roleSwitcherBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      AppState.roleDropdownOpen = !AppState.roleDropdownOpen;
      const dropdown = document.getElementById('role-dropdown');
      if (dropdown) dropdown.classList.toggle('open', AppState.roleDropdownOpen);
      roleSwitcherBtn.setAttribute('aria-expanded', AppState.roleDropdownOpen);
    });
  }

  document.querySelectorAll('[data-role]').forEach(el => {
    el.addEventListener('click', () => {
      AppState.currentRole = el.dataset.role;
      AppState.roleDropdownOpen = false;
      showToast('info', 'Role Changed', `Switched to ${AppState.roles[AppState.currentRole].label} view`);
      renderApp();
    });
  });

  // Close dropdowns on outside click
  document.addEventListener('click', (e) => {
    if (AppState.roleDropdownOpen && !e.target.closest('#role-switcher')) {
      AppState.roleDropdownOpen = false;
      const dropdown = document.getElementById('role-dropdown');
      if (dropdown) dropdown.classList.remove('open');
    }
  });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger-btn');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      AppState.sidebarMobileOpen = !AppState.sidebarMobileOpen;
      const sidebar = document.getElementById('sidebar');
      const backdrop = document.getElementById('sidebar-backdrop');
      if (sidebar) sidebar.classList.toggle('mobile-open', AppState.sidebarMobileOpen);
      if (backdrop) backdrop.classList.toggle('active', AppState.sidebarMobileOpen);
    });
  }

  const backdrop = document.getElementById('sidebar-backdrop');
  if (backdrop) {
    backdrop.addEventListener('click', () => {
      AppState.sidebarMobileOpen = false;
      document.getElementById('sidebar')?.classList.remove('mobile-open');
      backdrop.classList.remove('active');
    });
  }

  // Notification button
  const notifBtn = document.getElementById('notif-btn');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => navigateTo('alert-centre'));
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // Ctrl+Shift+V = VaR panel
    if (e.ctrlKey && e.shiftKey && e.key === 'V') { e.preventDefault(); navigateTo('var-analysis'); }
    // Ctrl+Shift+G = Greeks panel
    if (e.ctrlKey && e.shiftKey && e.key === 'G') { e.preventDefault(); navigateTo('greeks'); }
    // Ctrl+Shift+A = Alert centre
    if (e.ctrlKey && e.shiftKey && e.key === 'A') { e.preventDefault(); navigateTo('alert-centre'); }
    // Escape = close modals
    if (e.key === 'Escape') {
      const modal = document.getElementById('modal-overlay');
      if (modal?.classList.contains('active')) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
      }
      if (AppState.sidebarMobileOpen) {
        AppState.sidebarMobileOpen = false;
        document.getElementById('sidebar')?.classList.remove('mobile-open');
        document.getElementById('sidebar-backdrop')?.classList.remove('active');
      }
    }
    // F6 = cycle panels
    if (e.key === 'F6') {
      e.preventDefault();
      cycleFocusPanels();
    }
  });
}

/* ──────────────────────────────────────────────
   F6 PANEL CYCLING (Accessibility)
   ────────────────────────────────────────────── */
let currentPanelIndex = 0;
function cycleFocusPanels() {
  const panels = [
    document.getElementById('sidebar'),
    document.querySelector('.topbar'),
    document.getElementById('main-content'),
  ].filter(Boolean);
  currentPanelIndex = (currentPanelIndex + 1) % panels.length;
  const panel = panels[currentPanelIndex];
  const focusable = panel.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (focusable) focusable.focus();
}

/* ──────────────────────────────────────────────
   INIT & DATA SIMULATION
   ────────────────────────────────────────────── */
const simulator = new DataSimulator();

function initApp() {
  // Initialize simulated data
  AppState.portfolio = simulator.generatePortfolioData();
  AppState.alerts = simulator.generateAlerts();
  AppState.positions = simulator.generatePositions();
  AppState.greeks = simulator.generateGreeks();

  // Set theme
  document.documentElement.setAttribute('data-theme', AppState.theme);

  // Render
  renderApp();

  // Start real-time simulation
  setInterval(() => {
    if (AppState.currentScreen !== 'login') {
      simulator.updatePortfolioData(AppState.portfolio, AppState.positions, AppState.greeks);
      AppState.notify('portfolio');

      // Update visible numeric values with dynamic increase/decrease colors
      updateLiveValues();

      // Redraw sparklines and charts
      SparklineRenderer.renderAll();
      ChartRenderer.renderAll();
    }
  }, 2500);

  // Simulate occasional alerts
  setInterval(() => {
    if (AppState.currentScreen !== 'login' && Math.random() > 0.7) {
      const newAlert = simulator.generateSingleAlert();
      AppState.alerts.unshift(newAlert);
      if (newAlert.priority <= 2) {
        showToast(
          newAlert.priority === 1 ? 'error' : 'warning',
          `P${newAlert.priority} Alert`,
          newAlert.title
        );
      }
    }
  }, 15000);
}

const previousValues = new Map();

function updateLiveValues() {
  // 1. Portfolio KPIs
  document.querySelectorAll('[data-live-value]').forEach(el => {
    const key = el.dataset.liveValue;
    const val = getNestedValue(AppState.portfolio, key);
    if (val !== undefined) {
      const formatted = formatValue(val, el.dataset.format);
      applyLiveFlash(el, val, formatted);
    }
  });

  // 2. Top Risk Contributors
  document.querySelectorAll('[data-live-contrib-var]').forEach(el => {
    const rank = Number(el.dataset.liveContribVar);
    const item = AppState.portfolio?.topContributors?.find(c => c.rank === rank);
    if (item) applyLiveFlash(el, item.varContrib, formatCurrencyShort(item.varContrib));
  });

  document.querySelectorAll('[data-live-contrib-pct]').forEach(el => {
    const rank = Number(el.dataset.liveContribPct);
    const item = AppState.portfolio?.topContributors?.find(c => c.rank === rank);
    if (item) applyLiveFlash(el, item.pctTotal, `${item.pctTotal.toFixed(1)}%`);
  });

  document.querySelectorAll('[data-live-contrib-change]').forEach(el => {
    const rank = Number(el.dataset.liveContribChange);
    const item = AppState.portfolio?.topContributors?.find(c => c.rank === rank);
    if (item) {
      const formatted = `<span class="metric-card-change ${item.change >= 0 ? 'positive' : 'negative'}">${item.change >= 0 ? '↑' : '↓'} ${Math.abs(item.change).toFixed(1)}%</span>`;
      el.innerHTML = formatted;
    }
  });

  // 3. Position Rows (Market Val, P&L, P&L %, VaR 95%)
  if (AppState.positions) {
    AppState.positions.forEach(pos => {
      const mktEl = document.querySelector(`[data-live-pos-mktval="${pos.id}"]`);
      if (mktEl) applyLiveFlash(mktEl, pos.mktVal, formatCurrencyShort(pos.mktVal));

      const pnlEl = document.querySelector(`[data-live-pos-pnl="${pos.id}"]`);
      if (pnlEl) {
        const formatted = `<span style="color: var(--color-semantic-pnl-${pos.pnl >= 0 ? 'positive' : 'negative'});">${pos.pnl >= 0 ? '+' : ''}${formatCurrencyShort(pos.pnl)}</span>`;
        applyLiveFlashHTML(pnlEl, pos.pnl, formatted);
      }

      const pnlPctEl = document.querySelector(`[data-live-pos-pnlpct="${pos.id}"]`);
      if (pnlPctEl) {
        const formatted = `<span class="metric-card-change ${pos.pnlPct >= 0 ? 'positive' : 'negative'}">${pos.pnlPct >= 0 ? '↑' : '↓'} ${Math.abs(pos.pnlPct * 100).toFixed(2)}%</span>`;
        pnlPctEl.innerHTML = formatted;
      }

      const varEl = document.querySelector(`[data-live-pos-var95="${pos.id}"]`);
      if (varEl) applyLiveFlash(varEl, pos.var95, formatCurrencyShort(pos.var95));

      const pctTotalEl = document.querySelector(`[data-live-pos-pcttotal="${pos.id}"]`);
      if (pctTotalEl && AppState.portfolio?.totalVaR) {
        const pct = (pos.var95 / AppState.portfolio.totalVaR) * 100;
        applyLiveFlash(pctTotalEl, pct, `${pct.toFixed(1)}%`);
      }
    });
  }

  // 4. Position Greeks
  document.querySelectorAll('[data-live-greek]').forEach(el => {
    const [posId, greekKey] = el.dataset.liveGreek.split('.');
    const pos = AppState.positions?.find(p => p.id === posId);
    if (pos && pos[greekKey] !== undefined) {
      const val = pos[greekKey];
      let formatted = val;
      if (greekKey === 'delta' || greekKey === 'gamma') formatted = val.toFixed(4);
      else formatted = formatCurrencyShort(val);
      applyLiveFlash(el, val, String(formatted));
    }
  });
}

function applyLiveFlash(el, numVal, formattedText) {
  const prevVal = previousValues.get(el);
  if (prevVal !== undefined && prevVal !== numVal) {
    const isIncreased = numVal > prevVal;
    const flashClass = isIncreased ? 'flash-increase' : 'flash-decrease';
    el.classList.remove('flash-increase', 'flash-decrease');
    void el.offsetWidth;
    el.classList.add(flashClass);
    setTimeout(() => el.classList.remove(flashClass), 800);
  }
  previousValues.set(el, numVal);
  el.textContent = formattedText;
}

function applyLiveFlashHTML(el, numVal, html) {
  const prevVal = previousValues.get(el);
  if (prevVal !== undefined && prevVal !== numVal) {
    const isIncreased = numVal > prevVal;
    const flashClass = isIncreased ? 'flash-increase' : 'flash-decrease';
    el.classList.remove('flash-increase', 'flash-decrease');
    void el.offsetWidth;
    el.classList.add(flashClass);
    setTimeout(() => el.classList.remove(flashClass), 800);
  }
  previousValues.set(el, numVal);
  el.innerHTML = html;
}

function getNestedValue(obj, path) {
  if (path.startsWith('greeks.')) {
    const key = path.replace('greeks.', '');
    return AppState.greeks?.portfolio?.[key];
  }
  return path.split('.').reduce((o, k) => o?.[k], obj);
}

export function formatValue(val, format) {
  if (format === 'currency') return '$' + Math.abs(val).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + (val >= 1000000 ? '' : '');
  if (format === 'currency-m') return '$' + (val / 1000000).toFixed(1) + 'M';
  if (format === 'currency-k') return (val >= 0 ? '+' : '-') + '$' + Math.abs(val / 1000).toFixed(0) + 'K';
  if (format === 'pct') return (val * 100).toFixed(1) + '%';
  if (format === 'pct-change') return (val >= 0 ? '+' : '') + (val * 100).toFixed(2) + '%';
  if (format === 'number') return val.toLocaleString('en-US');
  if (format === 'decimal') return val.toFixed(4);
  if (format === 'decimal-2') return val.toFixed(2);
  return String(val);
}

export function formatCurrencyShort(val) {
  if (Math.abs(val) >= 1e9) return '$' + (val / 1e9).toFixed(1) + 'B';
  if (Math.abs(val) >= 1e6) return '$' + (val / 1e6).toFixed(1) + 'M';
  if (Math.abs(val) >= 1e3) return '$' + (val / 1e3).toFixed(0) + 'K';
  return '$' + val.toFixed(0);
}

// Start the app
initApp();
