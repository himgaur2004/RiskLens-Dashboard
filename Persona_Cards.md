# Persona Cards & Empathy Maps
## RiskLens Technologies — ZeTheta Design Brief
**Phase:** Module 0.3 — Persona Development
**Date:** 2026-07-24
**Deliverables:** 4 Detailed Persona Cards · 4 Empathy Maps · Needs Matrix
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
```
