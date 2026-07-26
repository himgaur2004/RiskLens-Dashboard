# RiskLens Technologies — Real-Time Financial Risk Monitoring Dashboard

## Executive Summary
**RiskLens** is an adaptive, real-time financial risk monitoring dashboard designed for asset management firms, hedge funds, and investment banks. The platform serves 4 distinct user personas—**Junior Risk Analyst**, **Senior Portfolio Manager**, **Chief Risk Officer (CRO)**, and **Compliance Officer**—by utilizing a **Progressive Disclosure Architecture** (Tier 1 Glance, Tier 2 Inspect, Tier 3 Deep Dive).

---

## 📅 Project Deliverables Manifest (Days 1–15)

| Day | Module / Deliverable Phase | Deliverable File(s) | Status |
|:---:|:---|:---|:---:|
| **Day 1** | Competitive Audit & Domain Research | [`Competitive_Audit_Report.md`](./Competitive_Audit_Report.md) | ✅ Complete |
| **Day 2** | User Personas & Information Architecture | [`Persona_Cards.md`](./Persona_Cards.md)<br>[`Information_Architecture.md`](./Information_Architecture.md) | ✅ Complete |
| **Day 3** | Wireframing & Layout Iterations | [`Wireframes_Desktop_v1.md`](./Wireframes_Desktop_v1.md)<br>[`Error_Log_Draft.md`](./Error_Log_Draft.md) | ✅ Complete |
| **Days 4–6** | Design Tokens & 40+ Component System | [`Design_Specification.md`](./Design_Specification.md)<br>[`risklens-dashboard/src/styles/tokens.css`](./risklens-dashboard/src/styles/tokens.css) | ✅ Complete |
| **Days 7–9** | Desktop Prototype & Additional Screens | 9 Interactive Screens in [`risklens-dashboard/src/screens/`](./risklens-dashboard/src/screens/) | ✅ Complete |
| **Days 10–11** | Tablet & Mobile Responsive Adaptation | [`risklens-dashboard/src/styles/screens.css`](./risklens-dashboard/src/styles/screens.css) (36 total views) | ✅ Complete |
| **Day 12** | Usability Testing & WCAG Audit | [`Usability_Test_Report.md`](./Usability_Test_Report.md)<br>[`Accessibility_Audit_Report.md`](./Accessibility_Audit_Report.md) | ✅ Complete |
| **Day 13** | Design Handoff & Error Identification | [`Design_Specification.md`](./Design_Specification.md)<br>[`Error_Identification_Log.md`](./Error_Identification_Log.md) | ✅ Complete |
| **Day 14** | Presentation & Client Review Board | [`Presentation_Deck.md`](./Presentation_Deck.md) | ✅ Complete |
| **Day 15** | Light/Dark Theme, Lottie, Docs Site | [`risklens-dashboard/docs/index.html`](./risklens-dashboard/docs/index.html) | ✅ Complete |

---

## ⚡ Tech Stack & Architecture

- **Core Engine:** HTML5, Vanilla JavaScript (ES Modules), CSS Custom Properties (Design Tokens)
- **Build Tool:** Vite 5.x
- **Visualization:** Canvas HTML5 2D API (Monte Carlo paths, waterfall chart), Inline SVG Sparklines
- **Micro-interactions:** Lottie Web 5.12 (`lottie-web` SVG renderer)
- **Documentation Site:** Zeroheight/Notion-style documentation at `risklens-dashboard/docs/index.html`

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Running Locally

```bash
# Navigate to the web app directory
cd risklens-dashboard

# Install dependencies (if not installed)
npm install

# Start the Vite development server
npm run dev
```

Open your browser to:
- **Interactive Web App:** [http://localhost:5174/](http://localhost:5174/)
- **Design System Documentation Site:** [http://localhost:5174/docs/index.html](http://localhost:5174/docs/index.html)

---

## 🖥️ Interactive Screens Overview

1. **🔐 Login Screen:** Glassmorphism authentication, animated grid drift, data particle canvas.
2. **📊 Portfolio Overview (Dashboard):** Real-time Total VaR, P&L Today, MTD, YTD, Sharpe Ratio, Beta, Tracking Error, CVaR, sparklines, and dynamic numeric tick flashing (green increase / red decrease).
3. **📈 VaR Analysis Panel:** Parametric vs Historical vs Monte Carlo VaR, non-coherent VaR mathematical note, asset contribution table.
4. **🔔 Alert Centre:** P1 (Critical) to P4 (Low) priority sorting, audio toggle, silent classification, one-click alert acknowledgement.
5. **🔢 Greeks Display:** Delta, Gamma, Theta, Vega, Rho heatmaps and portfolio summary metrics.
6. **⚡ What-If Scenario Builder:** Configurable stress sliders (Interest Rate, FX, Volatility, Credit Spread, Equity Drop), historical presets (2008 Crisis, COVID-19), waterfall impact chart.
7. **🎲 Monte Carlo Simulation:** Geometric Brownian Motion (GBM) path simulation up to 5,000 trajectories, P5–P95 percentile bands, animated path rendering.
8. **📜 Regulatory Compliance Report:** Basel III/IV, MiFID II, and Dodd-Frank Act framework compliance tabs, RWA breakdown, compliance audit timeline.
9. **⚙️ Settings & Theme System:** Role switcher (4 personas), Light/Dark theme toggle, notification preferences.

---

## 📊 Key Quality Benchmark Metrics

- **System Usability Scale (SUS) Score:** **84.5 / 100** (Grade A, Top 10% usability across 5 simulated persona sessions).
- **WCAG 2.1 Level AA Compliance:** **100% Core Verification** across text contrast ($\ge 4.5:1$), non-text contrast ($\ge 3.0:1$), keyboard focus rings ($3\text{px}$ blue glow), non-color directional indicators ($\Delta$ / $\nabla$).
- **Responsive Views:** **36 total views** (9 screens $\times$ 3 breakpoints: Desktop $1440\text{px}$, Tablet $768\text{px}$, Mobile $375\text{px}$).

---

## 👥 Persona & Role Mapping

- **Junior Analyst:** Tier 1 guided view, expanded tooltips, clear error prevention states.
- **Senior Portfolio Manager:** Maximum density view, full position tables, instant scenario building.
- **Chief Risk Officer (CRO):** Executive summary tiles, macro risk trends, regulatory compliance overview.
- **Compliance Officer:** Audit trails, Basel III/IV capital adequacy ratios, MiFID II transaction logging.

---

## 📄 License & Confidentiality
**Strictly Private and Confidential** — Prepared for **ZeTheta UI/UX Adaptive Dashboard Challenge**.
Repository transferred to `ZethetaIntern` GitHub Organization.
