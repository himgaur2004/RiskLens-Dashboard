/* ============================================================
   RISKLENS — ONBOARDING / GUIDED TOUR SCREEN (DAY 8 DELIVERABLE)
   ============================================================ */

import { AppState, navigateTo, formatValue } from '../main.js';

export function renderOnboarding() {
  const container = document.createElement('div');
  container.className = 'screen-container';

  container.innerHTML = `
    <div class="screen-header">
      <div>
        <h1 class="screen-title">Welcome to RiskLens — Guided Onboarding</h1>
        <p class="screen-subtitle">Interactive product tour establishing Tier 1, Tier 2, and Tier 3 progressive disclosure workflows.</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-primary" id="start-tour-btn">🚀 Start Interactive Product Tour</button>
      </div>
    </div>

    <!-- Onboarding Step Cards -->
    <div class="grid grid-3 gap-4 mb-6">
      <div class="card p-6">
        <div style="font-size: 36px; margin-bottom: 12px;">📊</div>
        <h3 class="card-title mb-2">Tier 1: Executive Summary</h3>
        <p class="text-secondary text-sm mb-4">High-level KPI cards displaying Portfolio VaR, Expected Shortfall, and active alert counters at a glance.</p>
        <button class="btn btn-sm btn-secondary" onclick="window.navigateTo('dashboard')">Explore Tier 1</button>
      </div>

      <div class="card p-6">
        <div style="font-size: 36px; margin-bottom: 12px;">📈</div>
        <h3 class="card-title mb-2">Tier 2: Component Breakdown</h3>
        <p class="text-secondary text-sm mb-4">Detailed asset class risk contributions, component VaR, and top market risk drivers.</p>
        <button class="btn btn-sm btn-secondary" onclick="window.navigateTo('var-analysis')">Explore Tier 2</button>
      </div>

      <div class="card p-6">
        <div style="font-size: 36px; margin-bottom: 12px;">🔢</div>
        <h3 class="card-title mb-2">Tier 3: Granular Analytics</h3>
        <p class="text-secondary text-sm mb-4">Position-level Greeks (Delta, Gamma, Vega, Theta), Monte Carlo simulations, and stress tests.</p>
        <button class="btn btn-sm btn-secondary" onclick="window.navigateTo('greeks')">Explore Tier 3</button>
      </div>
    </div>
  `;

  return container;
}
