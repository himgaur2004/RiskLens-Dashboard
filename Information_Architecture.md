# Information Architecture & User Flows
## RiskLens Technologies — ZeTheta Design Brief
**Phase:** Module 0.3 — Information Architecture
**Date:** 2026-07-24
**Deliverables:** IA Tree Diagram · Navigation Hierarchy (Primary/Secondary/Tertiary) · 5 Critical Task User Flows
**Status:** ✅ Complete

---

# PART 1: FULL IA TREE DIAGRAM

```
RiskLens Dashboard
│
├── 1. AUTHENTICATION
│   ├── 1.1 Login Screen (biometric / password / SSO)
│   └── 1.2 Onboarding Flow (first-time users only)
│       ├── 1.2.1 Role Selection & Profile Setup
│       ├── 1.2.2 Dashboard Tour (interactive walkthrough)
│       └── 1.2.3 Preference Configuration
│
├── 2. DASHBOARD HOME (Tier 1 — Glance Layer)
│   ├── 2.1 Portfolio VaR Summary Card
│   ├── 2.2 Aggregate P&L Card (Daily / MTD / YTD)
│   ├── 2.3 Top 5 Risk Contributors Card
│   ├── 2.4 Active Alert Count + Priority Badge
│   ├── 2.5 Traffic-Light Enterprise Status
│   └── 2.6 [Role-based] Widget Grid
│       ├── Junior Analyst View: 5 core KPIs + guided checklist
│       ├── Senior PM View: 12 widgets, custom layout, max density
│       ├── CRO View: 4 summary cards + trend indicators only
│       └── Compliance View: 3 KPIs + recent breach count
│
├── 3. RISK ANALYTICS (Tier 2 — Investigation Layer)
│   ├── 3.1 VaR Analysis Panel
│   │   ├── 3.1.1 Portfolio VaR Time Series Chart
│   │   ├── 3.1.2 VaR by Asset Class (Horizontal Bar)
│   │   ├── 3.1.3 VaR Decomposition Table (Sortable)
│   │   └── 3.1.4 VaR Drill-Down → Position Level [Tier 3]
│   │
│   ├── 3.2 Greeks Display
│   │   ├── 3.2.1 Portfolio-Level Greeks (Delta, Gamma, Theta, Vega, Rho)
│   │   ├── 3.2.2 Greeks by Position (sortable table)
│   │   ├── 3.2.3 Limit Breach Flags per Greek
│   │   └── 3.2.4 Greek Sensitivity Sparklines
│   │
│   ├── 3.3 Drawdown Analysis
│   │   ├── 3.3.1 Drawdown History (Inverted Area Chart)
│   │   ├── 3.3.2 Maximum Drawdown Summary
│   │   ├── 3.3.3 Recovery Period Analysis
│   │   └── 3.3.4 Drawdown by Fund / Asset Class
│   │
│   └── 3.4 Correlation Matrix
│       ├── 3.4.1 Correlation Heatmap (Diverging palette)
│       ├── 3.4.2 Filter by Asset Class / Time Period
│       └── 3.4.3 High Correlation Alerts
│
├── 4. STRESS TESTING (Tier 2/3)
│   ├── 4.1 Historical Scenarios
│   │   ├── 4.1.1 Scenario Results Table (grouped bar chart)
│   │   ├── 4.1.2 Scenario Library (2008 GFC, COVID, Dot-com, etc.)
│   │   └── 4.1.3 Worst Position per Scenario
│   │
│   └── 4.2 What-If Scenario Builder [Tier 3 / Sandbox]
│       ├── 4.2.1 Custom Shock Parameters
│       ├── 4.2.2 Impact Simulation
│       └── 4.2.3 Monte Carlo Visualisation
│
├── 5. ALERT CENTRE
│   ├── 5.1 Alert Feed (P1 → P4, filterable)
│   │   ├── 5.1.1 P1 Critical — Full-width banner + pulse animation
│   │   ├── 5.1.2 P2 High — Orange alert card
│   │   ├── 5.1.3 P3 Medium — Yellow badge on widget
│   │   └── 5.1.4 P4 Low — Grey info icon
│   │
│   ├── 5.2 Alert Detail & Acknowledgement Flow
│   │   ├── 5.2.1 Alert Context (trigger, metric, threshold, breach %)
│   │   ├── 5.2.2 Action Category Selection
│   │   ├── 5.2.3 Mandatory Comment Entry (min 20 chars)
│   │   ├── 5.2.4 Optional Supervisor Escalation
│   │   └── 5.2.5 Confirmation → Audit Log Entry
│   │
│   └── 5.3 Alert History & Audit Log [Compliance View]
│       ├── 5.3.1 Breach Log (filterable by date/fund/user)
│       ├── 5.3.2 Acknowledgement Timeline
│       └── 5.3.3 Audit Package Export (PDF)
│
├── 6. REPORTING
│   ├── 6.1 Report Templates
│   │   ├── 6.1.1 Daily Risk Report
│   │   ├── 6.1.2 Weekly Risk Summary
│   │   ├── 6.1.3 Board Report (CRO)
│   │   └── 6.1.4 Regulatory Report (Basel III/IV)
│   │
│   ├── 6.2 Historical Risk Analytics
│   │   ├── 6.2.1 VaR Backtesting (historical vs. actual P&L)
│   │   ├── 6.2.2 Breach Frequency Calendar Heatmap
│   │   └── 6.2.3 Risk Trend Analysis (90-day view)
│   │
│   └── 6.3 Export
│       ├── 6.3.1 PDF Export
│       ├── 6.3.2 Excel/CSV Export
│       └── 6.3.3 PPT Export (Board presentations)
│
└── 7. SETTINGS
    ├── 7.1 User Preferences
    │   ├── 7.1.1 Layout Customisation (widget order/size)
    │   ├── 7.1.2 Default Time Period
    │   ├── 7.1.3 Alert Threshold Configuration
    │   └── 7.1.4 Notification Preferences (email/in-app/mobile)
    │
    ├── 7.2 Role & Access Configuration
    │   ├── 7.2.1 Role-Based View Selection (server-enforced)
    │   └── 7.2.2 Fund/Portfolio Access Permissions
    │
    └── 7.3 System Settings (Admin only)
        ├── 7.3.1 User Management
        ├── 7.3.2 Data Source Configuration
        └── 7.3.3 Audit & Compliance Settings
```

---

# PART 2: NAVIGATION HIERARCHY

### Primary Navigation (Persistent — Sidebar & Topbar)
```
[📊 Dashboard] [📈 VaR Analysis] [🔢 Greeks] [🔔 Alert Centre (3)] [⚡ What-If] [🎲 Monte Carlo] [📜 Regulatory] [⚙ Settings]
```

### Secondary Navigation (Within each primary section)
```
Risk Analytics → [VaR Analysis] [Greeks] [Drawdown] [Correlation]
Reports        → [Daily Report] [Board Report] [Regulatory] [Historical]
Alerts         → [Active Alerts] [Alert History] [Configure Thresholds]
Settings       → [Preferences] [Role Config] [System Admin]
```

### Tertiary Navigation (Contextual — within panels)
```
VaR Analysis → [Portfolio Level] [Asset Class] [Position Level]
Greeks       → [Portfolio View] [Position Detail] [Limit Breaches]
Alert Detail → [Context] [Acknowledge] [Escalate] [History]
```

---

# PART 3: USER FLOW DIAGRAMS (5 Critical Tasks)

---

## Flow 1 — Morning Risk Check (Junior Analyst — Arjun)

```
  START: Login (08:00 AM)
       │
       ▼
  [Biometric / SSO Auth]
       │
       ▼
  Dashboard Home — Glance Layer (Tier 1)
  ┌────────────────────────────────────────────┐
  │ Total VaR: $4.2M (52% of limit) ✅ SAFE    │
  │ P&L Today: +$320K ↑ MTD: +$1.2M           │
  │ Active Alerts: 2 (1 P2, 1 P3)             │
  │ Top Risk: Equity Concentration CAUTION ⚠️  │
  └────────────────────────────────────────────┘
       │
       ├── All GREEN? → Run Daily Report → Export PDF → Done ✅
       │
       └── Any AMBER/RED?
              │
              ▼
         View P2 Alert: "VaR near limit (87% utilised)"
              │
              ▼
         VaR Analysis Panel (Tier 2 — loaded on click)
         - VaR trend chart (last 30 days)
         - Asset class breakdown
              │
              ├── Within normal variation? → Add note → Acknowledge (P3) → Done ✅
              │
              └── Genuine concern?
                     │
                     ▼
                Alert Acknowledgement Flow
                - Action: "Escalating to Senior PM"
                - Comment: "VaR utilisation at 87%, approaching limit.
                           Equity overweight appears driver. Escalating
                           to Priya Sharma for review." [28 chars ✅]
                - Escalate to: Priya Sharma
                - Submit → Audit log entry created ✅
                     │
                     ▼
              Run Daily Report → Export → Done ✅

  TOTAL TIME TARGET: < 15 minutes for green run, < 25 min with escalation
```

---

## Flow 2 — VaR Breach Investigation (Senior PM — Priya)

```
  TRIGGER: P1 Alert received — "VaR BREACH: GLOBAL-EQ-01"
  Full-width red banner appears + alarm tone
       │
       ▼
  [Acknowledge] button clicked on banner
       │
       ▼
  Alert Detail Modal opens
  ┌─────────────────────────────────────────────────────┐
  │ P1 CRITICAL — VaR Breach                           │
  │ Portfolio: GLOBAL-EQ-01                             │
  │ Breach: VaR $9.2M vs limit $8.0M (+15%)            │
  │ Trigger time: 10:47:23 AM                           │
  │ Primary driver: Technology sector concentration     │
  └─────────────────────────────────────────────────────┘
       │
       ▼
  [View VaR Analysis] → VaR Drill-Down (Tier 2)
  - Asset class breakdown: Technology 78% of VaR
       │
       ▼
  [Drill to Position Level] (Tier 3 — click on Technology row)
  - AAPL: $2.8M VaR, Delta 0.84, Position: 12,000 shares
  - NVDA: $2.1M VaR, Delta 0.91, Position: 3,500 shares
       │
       ▼
  Decision: Hedge NVDA position
  [Keyboard shortcut: Ctrl+Shift+O → OMS Integration]
       │
       ▼
  Return to Alert Modal
  - Action: "Hedging"
  - Comment: "NVDA overweight identified as primary driver. Selling
              2,000 shares to reduce VaR by est. $1.2M. OMS order
              placed at 10:52 AM." [52 chars ✅]
  - Submit → Alert status: Active → Acknowledged ✅
  - Audit log: timestamp + user ID + action + comment
       │
       ▼
  Notify CRO via escalation toggle (optional)
  Done ✅

  TOTAL TIME TARGET: < 5 minutes from alert to action
```

---

## Flow 3 — Board Presentation Prep (CRO — Rajiv)

```
  TRIGGER: Board Risk Committee meeting in 30 minutes
       │
       ▼
  Dashboard Home — CRO View (Tier 1)
  ┌──────────────────────────────────────────────────┐
  │  Enterprise Risk Status                          │
  │  ┌──────────┐ ┌──────────┐ ┌──────────────────┐ │
  │  │GLOBAL-EQ │ │FIXED-INC │ │MULTI-ASSET       │ │
  │  │  🟡 CAUTION│ │  🟢 SAFE  │ │  🟢 SAFE         │ │
  │  └──────────┘ └──────────┘ └──────────────────┘ │
  │  Active P1 Alerts: 0   P2 Alerts: 1             │
  │  Last breach: 3 days ago (resolved)              │
  └──────────────────────────────────────────────────┘
       │
       ▼
  1-click drill on GLOBAL-EQ (Caution) → Tier 2 Summary
  - VaR at 87% of limit (not breached, near limit)
  - Risk contributor: Technology sector +15% overweight
  - Trend: Increasing for 3 days
       │
       ▼
  [Generate Board Report] button
  ┌───────────────────────────────────────────────┐
  │  Board Report Template                        │
  │  ✅ Enterprise VaR Summary                    │
  │  ✅ Traffic-Light Status Grid                 │
  │  ✅ Alert History (30 days)                   │
  │  ✅ Top Risk Contributors                     │
  │  ✅ Trend Indicators                          │
  │  Period: [Last 30 days ▼]                     │
  │  [Export PDF] [Export PPT]                    │
  └───────────────────────────────────────────────┘
       │
       ▼
  [Export PPT] clicked → Download: Board_Report_2024-01-15.pptx
  Pre-formatted, board-ready ✅

  TOTAL TIME TARGET: < 5 minutes
```

---

## Flow 4 — Breach History Review (Compliance — Sarah)

```
  TRIGGER: Regulatory examination prep — need Q4 breach evidence
       │
       ▼
  Dashboard Home → [Alert Centre] (top nav)
       │
       ▼
  Alert Centre → [Alert History & Audit Log] tab
       │
       ▼
  Filter Panel:
  - Date Range: [Oct 1, 2023] to [Dec 31, 2023]
  - Fund: [All ▼]
  - Priority: [P1, P2 ▼]
  - Status: [All ▼]
  [Apply Filters]
       │
       ▼
  Filtered Breach Log:
  ┌───────────────────────────────────────────────────────────────┐
  │ Date/Time       │ Alert         │ Ack By      │ Comment       │
  │─────────────────│───────────────│─────────────│───────────────│
  │ Oct 14 10:47 AM │ VaR Breach P1 │ Arjun Mehta │ "NVDA hedge   │
  │                 │ GLOBAL-EQ-01  │ 10:52 AM    │  placed..."   │
  │ Nov 3  02:13 PM │ VaR Breach P1 │ Priya Sharma│ "Reviewed and │
  │                 │ FIXED-INC-02  │ 02:28 PM    │  accepted..."  │
  │ Dec 18 09:31 AM │ Near Limit P2 │ Arjun Mehta │ "Escalated to │
  │                 │ GLOBAL-EQ-01  │ 09:45 AM    │  Priya S..."  │
  └───────────────────────────────────────────────────────────────┘
       │
       ▼
  Click any row → Full Acknowledgement Timeline
  - Initial alert state, all status transitions, all comments
       │
       ▼
  [Export Audit Package] → PDF with all filtered logs + signatures
  Done ✅

  TOTAL TIME TARGET: < 3 minutes from filter to export
```

---

## Flow 5 — First-Time User Onboarding (Junior Analyst — new hire)

```
  TRIGGER: First login on Day 1 at new firm
       │
       ▼
  Login Screen → SSO via firm identity provider
       │
       ▼
  Onboarding Splash Screen
  ┌──────────────────────────────────────────────────┐
  │  Welcome to RiskLens!                            │
  │  Let's set up your workspace in 2 minutes.       │
  │  [Get Started] [Skip →]                          │
  └──────────────────────────────────────────────────┘
       │
       ▼
  Step 1 of 3 — Role Setup
  ● Who are you? [Junior Analyst] [Senior PM] [CRO] [Compliance]
  → Select: Junior Analyst
  [Next →]
       │
       ▼
  Step 2 of 3 — Portfolio Access
  ● Which funds can you see? (pre-populated by IT admin)
  ✅ GLOBAL-EQ-01  ✅ FIXED-INC-02
  [Confirm →]
       │
       ▼
  Step 3 of 3 — Notification Preferences
  ● Alert me about: ✅ P1 Critical  ✅ P2 High  ☐ P3  ☐ P4
  ● How: ✅ In-app  ✅ Email  ☐ Mobile push
  [Finish Setup]
       │
       ▼
  Interactive Dashboard Tour (5 steps, skippable)
  Step 1: "This is your Glance Layer — your morning starting point"
  Step 2: "This is the Alert Centre — P1 alerts always appear here"
  Step 3: "Click any metric card to drill down for more detail"
  Step 4: "Use the ? icon on any metric for a plain-English explanation"
  Step 5: "Press Ctrl+/ at any time to see keyboard shortcuts"
  [Done — Go to Dashboard]
       │
       ▼
  Dashboard Home — Junior Analyst View ✅
  "Morning Checklist" widget visible as first-time helper
  Auto-dismisses after first successful risk check completion

  TOTAL TIME TARGET: < 3 minutes to complete onboarding
```
