/* ============================================================
   RISKLENS — MAIN APPLICATION ENGINE
   Router, State Management, Data Simulation, Screen Rendering
   ============================================================ */

import { DataSimulator } from './data/simulator.js';
import { renderLogin } from './screens/login.js';
import { renderDashboard } from './screens/dashboard.js';
import { renderVarAnalysis } from './screens/var-analysis.js';
import { renderGreeks } from './screens/greeks.js';
import { renderStressTesting } from './screens/stress-testing.js';
import { renderDrawdown } from './screens/drawdown.js';
import { renderAlertCentre } from './screens/alert-centre.js';
import { renderAlertDetail } from './screens/alert-detail.js';
import { renderSettings } from './screens/settings.js';
import { renderRegulatoryReport } from './screens/regulatory.js';
import { renderHistorical } from './screens/historical.js';
import { renderOnboarding } from './screens/onboarding.js';
import { renderWhatIf } from './screens/what-if.js';
import { renderMonteCarlo } from './screens/monte-carlo.js';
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

  portfolio: null,
  alerts: [],
  positions: [],
  greeks: [],

  listeners: [],
  subscribe(fn) { this.listeners.push(fn); },
  notify(key) { this.listeners.forEach(fn => fn(key)); },
};

/* ──────────────────────────────────────────────
   ROUTER (ALL 14 SCREENS REGISTERED)
   ────────────────────────────────────────────── */
const screens = {
  'login':          renderLogin,
  'dashboard':      renderDashboard,
  'var-analysis':   renderVarAnalysis,
  'greeks':         renderGreeks,
  'stress-testing': renderStressTesting,
  'drawdown':       renderDrawdown,
  'alert-centre':   renderAlertCentre,
  'alert-detail':   renderAlertDetail,
  'settings':       renderSettings,
  'regulatory':     renderRegulatoryReport,
  'historical':     renderHistorical,
  'onboarding':     renderOnboarding,
  'what-if':        renderWhatIf,
  'monte-carlo':    renderMonteCarlo,
};

window.navigateTo = navigateTo;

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

  bindGlobalEvents();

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
    { id: 'dashboard',      icon: '📊', label: 'Dashboard',       screen: 'dashboard' },
    { id: 'var-analysis',   icon: '📈', label: 'VaR Analysis',    screen: 'var-analysis' },
    { id: 'greeks',         icon: '🔢', label: 'Greeks Display',  screen: 'greeks' },
    { id: 'stress-testing', icon: '⚡', label: 'Stress Testing',  screen: 'stress-testing' },
    { id: 'drawdown',       icon: '📉', label: 'Drawdown Meter',  screen: 'drawdown' },
    { id: 'alert-centre',   icon: '🔔', label: 'Alert Centre',    screen: 'alert-centre', badge: getActiveAlertCount() },
    { id: 'what-if',        icon: '🎲', label: 'What-If Builder', screen: 'what-if' },
    { id: 'monte-carlo',    icon: '🔮', label: 'Monte Carlo Viz', screen: 'monte-carlo' },
    { id: 'regulatory',     icon: '📜', label: 'Regulatory Rpt',  screen: 'regulatory' },
    { id: 'historical',     icon: '📜', label: 'Historical VaR',  screen: 'historical' },
    { id: 'onboarding',     icon: '🚀', label: 'Guided Tour',     screen: 'onboarding' },
    { id: 'settings',       icon: '⚙️', label: 'Settings',        screen: 'settings' },
  ];

  return `
    <div class="sidebar-header">
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">R</div>
        <div class="sidebar-logo-text ${AppState.sidebarCollapsed ? 'sr-only' : ''}">Risk<span>Lens</span></div>
      </div>
    </div>
    <nav class="sidebar-nav" aria-label="Primary Navigation">
      <div class="sidebar-section-label">Analytics & Risk</div>
      ${navItems.slice(0, 6).map(item => renderNavItem(item)).join('')}
      <div class="sidebar-section-label" style="margin-top: var(--space-3);">Advanced Scenarios</div>
      ${navItems.slice(6, 10).map(item => renderNavItem(item)).join('')}
      <div class="sidebar-section-label" style="margin-top: var(--space-3);">System & Help</div>
      ${navItems.slice(10).map(item => renderNavItem(item)).join('')}
    </nav>
  `;
}

function renderNavItem(item) {
  const isActive = AppState.currentScreen === item.screen;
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
        <input class="input-field" type="search" placeholder="Search risk..." aria-label="Search dashboard" style="padding-left: 36px; height: 32px; font-size: 12px;" />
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
    'dashboard':      'Portfolio Overview',
    'var-analysis':   'VaR Analysis',
    'alert-centre':   'Alert Centre',
    'alert-detail':   'Alert Detail & Mitigation',
    'greeks':         'Greeks Display',
    'stress-testing': 'Stress Testing',
    'drawdown':       'Drawdown Analysis',
    'what-if':        'What-If Scenario Builder',
    'monte-carlo':    'Monte Carlo Simulation',
    'regulatory':     'Regulatory Compliance Report',
    'historical':     'Historical VaR Backtesting',
    'onboarding':     'Guided Product Tour',
    'settings':       'Settings',
  };
  return titles[AppState.currentScreen] || 'Dashboard';
}

function getActiveAlertCount() {
  return AppState.alerts.filter(a => a.status === 'active').length || 3;
}

function bindGlobalEvents() {
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const screen = el.dataset.nav;
      AppState.sidebarMobileOpen = false;
      navigateTo(screen);
    });
  });

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      AppState.theme = AppState.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', AppState.theme);
      renderApp();
    });
  }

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

  document.addEventListener('click', (e) => {
    if (AppState.roleDropdownOpen && !e.target.closest('#role-switcher')) {
      AppState.roleDropdownOpen = false;
      const dropdown = document.getElementById('role-dropdown');
      if (dropdown) dropdown.classList.remove('open');
    }
  });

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

  const notifBtn = document.getElementById('notif-btn');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => navigateTo('alert-centre'));
  }
}

/* ──────────────────────────────────────────────
   INIT & DATA SIMULATION
   ────────────────────────────────────────────── */
const simulator = new DataSimulator();

function initApp() {
  AppState.portfolio = simulator.generatePortfolioData();
  AppState.alerts = simulator.generateAlerts();
  AppState.positions = simulator.generatePositions();
  AppState.greeks = simulator.generateGreeks();

  document.documentElement.setAttribute('data-theme', AppState.theme);

  renderApp();

  setInterval(() => {
    if (AppState.currentScreen !== 'login') {
      simulator.updatePortfolioData(AppState.portfolio, AppState.positions, AppState.greeks);
      AppState.notify('portfolio');
      updateLiveValues();
      SparklineRenderer.renderAll();
      ChartRenderer.renderAll();
    }
  }, 2500);
}

const previousValues = new Map();

function updateLiveValues() {
  document.querySelectorAll('[data-live-value]').forEach(el => {
    const key = el.dataset.liveValue;
    const val = getNestedValue(AppState.portfolio, key);
    if (val !== undefined) {
      const formatted = formatValue(val, el.dataset.format);
      applyLiveFlash(el, val, formatted);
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

function getNestedValue(obj, path) {
  if (path.startsWith('greeks.')) {
    const key = path.replace('greeks.', '');
    return AppState.greeks?.portfolio?.[key];
  }
  return path.split('.').reduce((o, k) => o?.[k], obj);
}

export function formatValue(val, format) {
  if (format === 'currency') return '$' + Math.abs(val).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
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

initApp();
