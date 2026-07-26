# Persona Cards & Information Architecture
## RiskLens Technologies — ZeTheta Design Brief
**Phase:** Module 0.3 — Foundation Work
**Date:** 2026-07-24
**Deliverables:** 4 Persona Cards · 4 Empathy Maps · IA Tree · Navigation Hierarchy · 5 User Flow Diagrams
**Status:** ✅ Complete

---

# PART 1: PERSONA CARDS

---

## PERSONA 1 — Junior Risk Analyst

```
┌─────────────────────────────────────────────────────────────────────┐
│  👤  ARJUN MEHTA                        JUNIOR RISK ANALYST         │
│      Age: 24  |  Experience: 1.5 years  |  Location: Mumbai         │
├─────────────────────────────────────────────────────────────────────┤
│  ROLE          │ Risk Analyst, Equity Desk — Mid-size Asset Manager  │
│  EDUCATION     │ B.Com (Finance) + CFA Level 1 Candidate            │
│  TEAM SIZE     │ Reports to Senior Risk Manager                      │
│  SALARY BAND   │ ₹8–14 LPA                                          │
├─────────────────────────────────────────────────────────────────────┤
│  DEVICE PREFERENCES                                                  │
│  Primary:  Desktop (1440px workstation, dual monitor)               │
│  Secondary: Laptop (1280px, occasional remote work)                 │
│  Rarely:   Mobile (checks urgent alerts after hours)                │
├─────────────────────────────────────────────────────────────────────┤
│  GOALS                                                              │
│  • Complete morning risk check accurately before 9:30 AM open       │
│  • Learn financial risk concepts while performing tasks             │
│  • Generate correct daily VaR and P&L reports without errors        │
│  • Escalate genuine breaches to the right person quickly            │
│  • Build credibility by not missing anything important              │
├─────────────────────────────────────────────────────────────────────┤
│  FRUSTRATIONS                                                       │
│  • Dashboard shows too many metrics — unsure which to prioritise    │
│  • Alert flood — hard to tell urgent from informational             │
│  • No context or tooltips explaining what VaR numbers mean          │
│  • Fear of making a mistake on a report that goes to the CRO        │
│  • Has to ask senior colleagues basic questions (feels embarrassing) │
├─────────────────────────────────────────────────────────────────────┤
│  ACCESSIBILITY NEEDS                                                 │
│  • High colour contrast (works under bright office lighting)        │
│  • Clear error states — afraid of submitting incorrect data         │
│  • Tooltips and inline help text on complex financial terms         │
├─────────────────────────────────────────────────────────────────────┤
│  QUOTE                                                              │
│  "I know what VaR means in theory, but when I see 47 numbers on     │
│   screen at 8 AM, I honestly don't know where to start."           │
└─────────────────────────────────────────────────────────────────────┘
```

### Arjun's Needs → Design Implications
| Need | Design Response |
|------|----------------|
| Simplified views | Tier 1 glance layer: only 5 critical KPIs visible by default |
| Contextual tooltips | ? icon on every metric linking to inline glossary |
| Guided workflows | Step indicators and progress bars on multi-step tasks |
| Color-coded status | Traffic-light badges (Safe/Caution/Warning/Critical/Breach) |
| Report templates | One-click daily report generation with pre-filled parameters |
| Alert filtering | Default view filters to P1+P2 alerts only for junior role |

---

## PERSONA 2 — Senior Portfolio Manager

```
┌─────────────────────────────────────────────────────────────────────┐
│  👤  PRIYA SHARMA                       SENIOR PORTFOLIO MANAGER     │
│      Age: 41  |  Experience: 17 years   |  Location: Mumbai/London  │
├─────────────────────────────────────────────────────────────────────┤
│  ROLE          │ Senior PM, Multi-Asset Fund — Large Asset Manager   │
│  EDUCATION     │ MBA (Finance, IIM-A) + CFA Charterholder            │
│  TEAM SIZE     │ Manages team of 4 analysts; reports to CIO          │
│  AUM MANAGED   │ $850M across 3 funds                               │
├─────────────────────────────────────────────────────────────────────┤
│  DEVICE PREFERENCES                                                  │
│  Primary:  Desktop (1440px, triple monitor Bloomberg setup)         │
│  Secondary: Tablet (768px, during investment committee meetings)     │
│  Occasional: Mobile (P1 alerts only, never for analysis)            │
├─────────────────────────────────────────────────────────────────────┤
│  GOALS                                                              │
│  • Monitor entire portfolio risk position at maximum density        │
│  • Execute fast VaR drill-downs without leaving context             │
│  • Overlay multiple time series and position-level Greeks           │
│  • Receive P1 alerts instantly and action them within 5 minutes     │
│  • Customise dashboard layout without IT involvement               │
│  • Integrate risk view with OMS for immediate hedging               │
├─────────────────────────────────────────────────────────────────────┤
│  FRUSTRATIONS                                                       │
│  • Platforms force her to click 5 layers deep to see position data  │
│  • Can't overlay multiple risk metrics on one chart                 │
│  • No keyboard shortcuts — too much mousing for power workflows     │
│  • Dashboard resets to defaults every morning                       │
│  • Cannot see correlated risk across funds simultaneously           │
├─────────────────────────────────────────────────────────────────────┤
│  ACCESSIBILITY NEEDS                                                 │
│  • High information density (not a beginner — don't simplify away)  │
│  • Keyboard shortcuts for all primary actions                       │
│  • Persistent layout preferences saved per user session             │
├─────────────────────────────────────────────────────────────────────┤
│  QUOTE                                                              │
│  "I don't need the system to explain what Theta is. I need it to    │
│   show me my Theta exposure in 2 seconds and let me hedge it in 3." │
└─────────────────────────────────────────────────────────────────────┘
```

### Priya's Needs → Design Implications
| Need | Design Response |
|------|----------------|
| Maximum density | All widgets visible by default; 8–12 panel desktop layout |
| Custom layouts | Drag-and-drop widget rearrangement; saved layout profiles |
| Keyboard shortcuts | Ctrl+Shift+V (VaR), Ctrl+Shift+G (Greeks), Ctrl+/ (shortcut reference) |
| Multi-series overlay | Chart container supports up to 4 overlaid data series |
| Fast VaR drill-down | Portfolio → Position in ≤2 clicks (progressive disclosure Tier 1→2) |
| Split-view panels | Resizable panels; undockable windows for second monitor |

---

## PERSONA 3 — Chief Risk Officer

```
┌─────────────────────────────────────────────────────────────────────┐
│  👤  RAJIV NAIR                         CHIEF RISK OFFICER (CRO)    │
│      Age: 55  |  Experience: 28 years   |  Location: Mumbai         │
├─────────────────────────────────────────────────────────────────────┤
│  ROLE          │ CRO — Large Asset Management Firm (AUM: $12B)       │
│  EDUCATION     │ MBA (Chicago Booth) + FRM + CFA Charterholder       │
│  TEAM SIZE     │ Heads Risk function; 15-person team                 │
│  REPORTS TO    │ Board Risk Committee (monthly) + CEO                │
├─────────────────────────────────────────────────────────────────────┤
│  DEVICE PREFERENCES                                                  │
│  Primary:  Desktop (1440px; brief morning check only — 10–15 min)  │
│  Secondary: Tablet (768px; board meetings, travelling)              │
│  Occasional: Mobile (traffic-light status check only)               │
├─────────────────────────────────────────────────────────────────────┤
│  GOALS                                                              │
│  • Get enterprise-wide risk status in under 2 minutes daily         │
│  • Receive board-ready summary views with trend indicators          │
│  • Export PDF/PPT reports for Risk Committee without reformatting   │
│  • Drill down exactly 1 level deeper when something looks wrong     │
│  • Receive escalated P1 alerts with full context and action chain   │
│  • Demonstrate regulatory compliance (Basel III/IV) at any moment   │
├─────────────────────────────────────────────────────────────────────┤
│  FRUSTRATIONS                                                       │
│  • Has to wade through analyst-level detail to find the summary     │
│  • Report exports require manual reformatting in PowerPoint         │
│  • Breach notifications arrive without full context or history      │
│  • Cannot see which analyst has acknowledged what alert             │
│  • Dashboard doesn't distinguish "normal variation" from "problem"  │
├─────────────────────────────────────────────────────────────────────┤
│  ACCESSIBILITY NEEDS                                                 │
│  • Reading glasses user — minimum 14px text for body, 16px+ labels  │
│  • High-contrast traffic-light status indicators                    │
│  • One-tap escalation path from any breach indicator                │
├─────────────────────────────────────────────────────────────────────┤
│  QUOTE                                                              │
│  "I don't need to see 400 numbers. I need to see green, amber, or   │
│   red — and if it's red, I need to know who's already on it."      │
└─────────────────────────────────────────────────────────────────────┘
```

### Rajiv's Needs → Design Implications
| Need | Design Response |
|------|----------------|
| Executive summary view | CRO role: 5-card traffic-light top-line view, no raw data by default |
| Trend indicators | Every KPI card shows 7-day trend arrow + colour delta |
| PDF/PPT export | One-click "Board Report" export template — pre-formatted |
| 1-level drill-down | Tier 1 → Tier 2 only; no deep navigation required |
| Alert accountability | Alert acknowledgement log visible: "Acknowledged by Arjun M., 09:12 AM" |
| Regulatory view | Dedicated Basel III/IV compliance summary panel |

---

## PERSONA 4 — Compliance Officer

```
┌─────────────────────────────────────────────────────────────────────┐
│  👤  SARAH CHEN                         COMPLIANCE OFFICER          │
│      Age: 37  |  Experience: 11 years   |  Location: Hong Kong      │
├─────────────────────────────────────────────────────────────────────┤
│  ROLE          │ Head of Compliance — Regional Asset Manager          │
│  EDUCATION     │ LLB (Finance & Regulation) + FRM                    │
│  TEAM SIZE     │ 3-person compliance team                            │
│  JURISDICTION  │ MAS (Singapore), SFC (HK), FCA (UK) aligned         │
├─────────────────────────────────────────────────────────────────────┤
│  DEVICE PREFERENCES                                                  │
│  Primary:  Desktop (1440px; detailed audit trail reviews)           │
│  Secondary: Laptop (1280px; regulator meetings, remote audit prep)  │
│  Rarely:   Mobile (breach notification receipt only)                │
├─────────────────────────────────────────────────────────────────────┤
│  GOALS                                                              │
│  • Access timestamped, immutable breach logs at any time            │
│  • Generate Basel III/IV-compliant reports on demand                │
│  • Verify that all alerts were acknowledged with mandatory comments  │
│  • Produce audit evidence packages for regulatory examination       │
│  • Monitor ongoing compliance against investment mandate limits      │
│  • Ensure all user actions are logged with date, time, and user ID  │
├─────────────────────────────────────────────────────────────────────┤
│  FRUSTRATIONS                                                       │
│  • Alert logs don't show who acknowledged what or when              │
│  • Reports are analyst-formatted, not regulator-formatted           │
│  • Has to manually compile audit trails from multiple system exports│
│  • Dashboard shows current state only — no historical breach record │
│  • Difficult to prove to a regulator that a breach was actioned     │
├─────────────────────────────────────────────────────────────────────┤
│  ACCESSIBILITY NEEDS                                                 │
│  • Print-friendly views (audit packages often printed for regulators)│
│  • Chronological, filterable log with date-range selectors          │
│  • Clear user attribution on every action (no "System" anonymity)  │
├─────────────────────────────────────────────────────────────────────┤
│  QUOTE                                                              │
│  "When a regulator asks 'what happened on March 3rd at 2 PM',       │
│   I need to show them exactly who saw the breach, who actioned it,  │
│   what they did, and when — in under 30 seconds."                  │
└─────────────────────────────────────────────────────────────────────┘
```

### Sarah's Needs → Design Implications
| Need | Design Response |
|------|----------------|
| Breach logs | Compliance view: chronological breach log with filter by date/fund/user |
| Timestamped audit trail | Every alert action: user ID + timestamp + action type + comment stored |
| Regulatory reports | Basel III/IV report templates pre-formatted for regulators |
| Mandatory comments | P1 alert acknowledgement requires minimum 20-char comment |
| Historical view | Compliance view shows 90-day breach history by default |
| Export for audit | "Audit Package" export: PDF with all logs, timestamps, and comments |

---

# PART 2: EMPATHY MAPS

---

## Empathy Map — Arjun Mehta (Junior Risk Analyst)

```
                        ┌──────────────────┐
                        │     ARJUN        │
                        │  Junior Analyst  │
                        └────────┬─────────┘
                                 │
          ┌──────────────────────┼───────────────────────┐
          │                      │                       │
   ┌──────▼──────┐        ┌──────▼──────┐       ┌───────▼─────┐
   │    THINKS   │        │    FEELS    │       │    DOES     │
   │─────────────│        │─────────────│       │─────────────│
   │• "Did I     │        │• Anxious    │       │• Runs the   │
   │  miss       │        │  about      │       │  same 3     │
   │  something?"│        │  making     │       │  reports    │
   │• "Which     │        │  mistakes   │       │  every day  │
   │  metric is  │        │• Overwhelmed│       │• Screenshots│
   │  most       │        │  by data    │       │  dashboard  │
   │  important?"│        │  density    │       │  for records│
   │• "Should I  │        │• Proud when │       │• Asks senior│
   │  escalate   │        │  catches    │       │  colleagues │
   │  this?"     │        │  a breach   │       │  for help   │
   └─────────────┘        └─────────────┘       └─────────────┘
          │                                             │
          └────────────────────┬────────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │       SAYS          │
                    │─────────────────────│
                    │• "The system        │
                    │  doesn't explain    │
                    │  what to do next"   │
                    │• "Too many alerts   │
                    │  — I ignore most"   │
                    │• "I need to know    │
                    │  what's normal"     │
                    └─────────────────────┘

  PAIN POINTS                           GAIN POINTS
  ───────────                           ───────────
  • Alert overload                      • Clear priority ranking
  • No inline help                      • Contextual tooltips
  • Fear of mistakes                    • Validation confirmations
  • No "start here" guidance            • Guided morning workflow
```

---

## Empathy Map — Priya Sharma (Senior Portfolio Manager)

```
                        ┌──────────────────┐
                        │     PRIYA        │
                        │  Senior PM       │
                        └────────┬─────────┘
                                 │
          ┌──────────────────────┼───────────────────────┐
          │                      │                       │
   ┌──────▼──────┐        ┌──────▼──────┐       ┌───────▼─────┐
   │    THINKS   │        │    FEELS    │       │    DOES     │
   │─────────────│        │─────────────│       │─────────────│
   │• "I know    │        │• Frustrated │       │• Uses 3     │
   │  what I     │        │  by clicks  │       │  monitors   │
   │  need —     │        │  needed     │       │  side by    │
   │  just show  │        │• Confident  │       │  side       │
   │  it faster" │        │  in her     │       │• Memorises  │
   │• "This could│        │  expertise  │       │  keyboard   │
   │  be done    │        │• Impatient  │       │  shortcuts  │
   │  in half    │        │  with slow  │       │• Builds     │
   │  the clicks"│        │  systems    │       │  custom     │
   │             │        │             │       │  Excel      │
   │             │        │             │       │  overlays   │
   └─────────────┘        └─────────────┘       └─────────────┘
          │                                             │
          └────────────────────┬────────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │       SAYS          │
                    │─────────────────────│
                    │• "I want a terminal,│
                    │  not a toy"         │
                    │• "I rearrange my    │
                    │  Bloomberg every    │
                    │  morning"           │
                    │• "Two clicks max"   │
                    └─────────────────────┘

  PAIN POINTS                           GAIN POINTS
  ───────────                           ───────────
  • Too many clicks to reach data       • Keyboard shortcuts
  • Cannot overlay charts               • Drag-and-drop layout
  • Dashboard resets daily              • Persistent user preferences
  • No split-view / multi-monitor       • Undockable panel windows
```

---

## Empathy Map — Rajiv Nair (CRO)

```
                        ┌──────────────────┐
                        │     RAJIV        │
                        │  CRO             │
                        └────────┬─────────┘
                                 │
          ┌──────────────────────┼───────────────────────┐
          │                      │                       │
   ┌──────▼──────┐        ┌──────▼──────┐       ┌───────▼─────┐
   │    THINKS   │        │    FEELS    │       │    DOES     │
   │─────────────│        │─────────────│       │─────────────│
   │• "Is our    │        │• Stressed   │       │• Spends 10  │
   │  overall    │        │  when board │       │  min/day on │
   │  risk       │        │  meeting    │       │  dashboard  │
   │  position   │        │  approaches │       │• Reformats  │
   │  okay?"     │        │• Relieved   │       │  reports    │
   │• "Who is    │        │  when       │       │  manually   │
   │  handling   │        │  everything │       │• Calls team │
   │  that        │        │  is green   │       │  for verbal │
   │  breach?"   │        │• Accountable│       │  updates    │
   └─────────────┘        └─────────────┘       └─────────────┘
          │                                             │
          └────────────────────┬────────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │       SAYS          │
                    │─────────────────────│
                    │• "Give me the       │
                    │  headline, not the  │
                    │  footnotes"         │
                    │• "I need board-     │
                    │  ready output"      │
                    │• "Is everyone       │
                    │  across this?"      │
                    └─────────────────────┘

  PAIN POINTS                           GAIN POINTS
  ───────────                           ───────────
  • Buried in analyst-level detail      • Executive summary view
  • Manual report reformatting          • One-click board report export
  • Alert acknowledgement opacity       • Real-time ack status visibility
  • No enterprise-wide snapshot         • Portfolio aggregate view
```

---

## Empathy Map — Sarah Chen (Compliance Officer)

```
                        ┌──────────────────┐
                        │     SARAH        │
                        │  Compliance      │
                        └────────┬─────────┘
                                 │
          ┌──────────────────────┼───────────────────────┐
          │                      │                       │
   ┌──────▼──────┐        ┌──────▼──────┐       ┌───────▼─────┐
   │    THINKS   │        │    FEELS    │       │    DOES     │
   │─────────────│        │─────────────│       │─────────────│
   │• "Can I     │        │• Nervous    │       │• Exports    │
   │  prove      │        │  before     │       │  logs to    │
   │  this was   │        │  regulatory │       │  Excel and  │
   │  actioned   │        │  exams      │       │  manually   │
   │  correctly?"│        │• Meticulous │       │  formats    │
   │• "Where is  │        │  — zero     │       │• Keeps her  │
   │  the audit  │        │  tolerance  │       │  own paper  │
   │  trail?"    │        │  for errors │       │  breach log │
   │             │        │• Protective │       │• Chases     │
   │             │        │  of firm    │       │  analysts   │
   │             │        │  reputation │       │  for ack    │
   └─────────────┘        └─────────────┘       └─────────────┘
          │                                             │
          └────────────────────┬────────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │       SAYS          │
                    │─────────────────────│
                    │• "Where is the      │
                    │  audit trail?"      │
                    │• "I need this in a  │
                    │  format a regulator │
                    │  can read"          │
                    │• "Who saw this and  │
                    │  when?"             │
                    └─────────────────────┘

  PAIN POINTS                           GAIN POINTS
  ───────────                           ───────────
  • No immutable audit trail in system  • Timestamped, locked breach log
  • Manual Excel log maintenance        • Auto-generated audit package
  • Hard to attribute actions to users  • Full user attribution on all actions
  • Regulator-unfriendly report formats • Basel III/IV compliant export
```

---

# PART 3: INFORMATION ARCHITECTURE

---

## Full IA Tree Diagram

```
RiskLens Dashboard
│
├── 1. AUTHENTICATION
│   ├── 1.1 Login Screen (biometric / password / SSO)
│   └── 1.2 Onboarding Flow (first-time users only)
│       ├── 1.2.1 Role Selection & Profile Setup
│       ├── 1.2.2 Dashboard Tour (interactive walthrough)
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

## Navigation Hierarchy

### Primary Navigation (Persistent — Top/Side Nav)
```
[🏠 Dashboard] [📊 Risk Analytics] [⚡ Alerts (3)] [📋 Reports] [⚙ Settings]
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

# PART 4: USER FLOW DIAGRAMS (5 Critical Tasks)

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

---

## Commit Note
> **Day 2: Persona cards + IA complete – 4 personas, 4 empathy maps, full IA tree, 5 user flow diagrams**

---

**Phase 0.3 Complete ✅**
*Upload `Persona_Cards_and_IA.md` before proceeding to Phase 0.4 — Desktop Wireframes.*
