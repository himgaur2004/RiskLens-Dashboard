/* ============================================================
   LOGIN SCREEN — Glassmorphism + animated background
   ============================================================ */

import { navigateTo } from '../main.js';

export function renderLogin() {
  const el = document.createElement('div');
  el.className = 'login-screen';

  // Generate particles
  const particles = [];
  const particleTexts = [
    'VaR: $4.2M', 'Δ: 0.82', 'Γ: 0.045', 'Θ: -12.5K', 'ρ: 3.4K',
    'P&L: +320K', 'CVaR: $6.8M', 'β: 1.04', 'σ: 14.2%', 'SR: 0.87',
    '$AAPL ↑2.1%', '$NVDA ↑5.3%', 'EQ-01 ALERT', 'LIMIT 95%', 'FEED OK',
  ];
  for (let i = 0; i < 12; i++) {
    const text = particleTexts[i % particleTexts.length];
    const left = Math.random() * 90 + 5;
    const delay = Math.random() * 15;
    const duration = 12 + Math.random() * 10;
    particles.push(`<span class="particle" style="left: ${left}%; animation-delay: ${delay}s; animation-duration: ${duration}s;">${text}</span>`);
  }

  el.innerHTML = `
    <div class="login-bg">
      <div class="login-grid"></div>
      <div class="login-particles">${particles.join('')}</div>
    </div>
    <div class="login-card">
      <div class="login-logo">
        <div class="login-logo-icon">R</div>
        <h1>Risk<span>Lens</span></h1>
        <p>Real-Time Risk Monitoring Platform</p>
      </div>
      <form class="login-form" id="login-form">
        <div class="input-wrapper">
          <label class="input-label" for="login-email">Email Address</label>
          <input class="input-field" type="email" id="login-email" placeholder="analyst@risklens.com" value="priya.sharma@risklens.com" autocomplete="email" />
        </div>
        <div class="input-wrapper">
          <label class="input-label" for="login-password">Password</label>
          <input class="input-field" type="password" id="login-password" placeholder="Enter your password" value="••••••••••" autocomplete="current-password" />
        </div>
        <div class="login-options">
          <label class="checkbox">
            <input type="checkbox" checked />
            <span>Remember me</span>
          </label>
          <a href="#" tabindex="0">Forgot password?</a>
        </div>
        <button type="submit" class="btn btn-primary btn-lg w-full" id="login-btn">
          Sign In to Dashboard
        </button>
        <div class="login-divider">or continue with</div>
        <button type="button" class="login-biometric" id="biometric-btn">
          <span>🔐</span>
          <span>Biometric Authentication</span>
        </button>
      </form>
      <div style="text-align: center; margin-top: var(--space-6); font-size: var(--type-scale-12); color: var(--color-text-disabled);">
        RiskLens Technologies © 2026 · v2.4.1 · WCAG 2.1 AA Compliant
      </div>
    </div>
  `;

  // Bind events after DOM insert
  requestAnimationFrame(() => {
    const form = document.getElementById('login-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin();
      });
    }
    const biometricBtn = document.getElementById('biometric-btn');
    if (biometricBtn) {
      biometricBtn.addEventListener('click', handleLogin);
    }
  });

  return el;
}

function handleLogin() {
  const btn = document.getElementById('login-btn');
  if (btn) {
    btn.innerHTML = '<span class="btn-spinner"></span> Authenticating...';
    btn.disabled = true;
  }
  setTimeout(() => {
    navigateTo('dashboard');
  }, 800);
}
