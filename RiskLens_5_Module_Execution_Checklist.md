# RiskLens Technologies — Complete Execution Checklist
### Organized into the 5 Deliverable Modules (Section B3) + Supporting Foundation Work

This checklist decomposes the ZeTheta brief into **5 core deliverable modules** (as defined in Section B3.1–B3.5), plus a **Foundation Work** section covering everything else in Parts A, B, D, E, and F that an agent must complete to produce those 5 deliverables. Every explicit instruction, constraint, table entry, and correction in the source document is mapped below — nothing is paraphrased away or dropped.

---

## MODULE 0: FOUNDATION WORK (prerequisite to all 5 modules)

### 0.1 Study Training Material & Log Errors (Part A, Sections A1–A8)
- [ ] Read Sections A1.1–A1.3 (dashboard UI foundations, 5 key principles, financial risk metrics primer: VaR, CVaR, Greeks, Drawdown, Stress Testing, Sharpe Ratio)
- [ ] Read Section A2.1–A2.5 (chart type selection table, color theory, spark lines, animation/transition rules, typography)
- [ ] Read Section A3.1–A3.5 (design system architecture, Atomic Design 5 levels, token specification, 40-component table, documentation standards)
- [ ] Read Section A4.1–A4.5 (breakpoint strategy table, adaptive IA per device, fluid typography, performance considerations)
- [ ] Read Section A5.1–A5.5 (WCAG 2.1 AA criteria table, accessible color strategy, screen reader/ARIA design, keyboard navigation model)
- [ ] Read Section A6.1–A6.3 (4 personas, role-based view architecture, 3-tier progressive disclosure)
- [ ] Read Section A7.1–A7.4 (WebSocket vs polling, 4-tier alert priority table, acknowledgement workflow, alert fatigue design)
- [ ] Read Section A8.1–A8.4 (5 usability testing methodologies, task design rules, metrics table, simulated session requirements)
- [ ] **Identify and log all 13 deliberate errors** with: section reference, exact quote of the error, explanation of why it's wrong, and correct information with a credible source. The 13 errors are:
  1. A1.1 — Nielsen's heuristics count is **10**, not 8
  2. A1.2 — Fitts's Law was published in **1954**, not 1964
  3. A1.3 — VaR does **not** satisfy sub-additivity (not coherent); only CVaR is a coherent risk measure
  4. A1.3 — √T annualization applies only when returns are sub-annual frequency; the standard Sharpe formula annualizes return and volatility separately, not applied "directly to the ratio" always
  5. A2.2 — Correlation heat maps need a **diverging** palette (meaningful zero centre), not categorical
  6. A2.5 — WCAG 2.1 AA minimum is **12px** for body text; 14px is a recommendation, not a universal requirement (footnotes/axis labels commonly smaller)
  7. A3.4 — Industry-standard base grid is **8px** (Material Design 3, Apple HIG), not 6px
  8. A4.3 — CSS `transform: scale()` "miniature desktop" is a **condemned anti-pattern**; W3C explicitly recommends against it
  9. A5.3 — WCAG 1.4.11 requires **3:1** contrast for adjacent non-text/data-series colors, not 4.5:1 (4.5:1 applies to text only)
  10. A6.2 — Client-side cookie role storage is **insecure** (trivially edited); role gating must be enforced server-side; use component variants with role-based visibility props instead of 4 duplicated screens
  11. A7.4 — Alert fatigue is fixed by **proper severity classification**, not defaulting everything to P1; universal audio alerts worsen fatigue
  12. A8.2 — Usability test tasks must be **open-ended/scenario-based**, never leading/directive
  13. A8.4 — SUS has **10 questions, 5-point Likert scale, 0–100 score**, developed by **John Brooke in 1986** at Digital Equipment Corporation (not 15 questions/7-point/Jeff Rubin/1996)
- [ ] Produce `Error_Identification_Log.pdf` (or .md) documenting all 13 with citations

### 0.2 Competitive Audit (Day 1)
- [ ] Identify 3+ existing risk platforms (Bloomberg PORT, MSCI RiskMetrics, Axioma, FactSet, Murex, Calypso, Numerix — pick 3+)
- [ ] For each: screenshot gallery, strengths, weaknesses, unique UI patterns, accessibility gaps
- [ ] Build structured competitive audit doc (Notion/Google Docs): platform name, screenshot annotations, feature comparison matrix, design pattern library, opportunity gap analysis
- [ ] Export to PDF → `Competitive_Audit_Report.pdf`, commit to GitHub with message "Day 1: Competitive audit complete – [n] platforms analysed"

### 0.3 Personas & Information Architecture (Day 2)
- [ ] Build persona cards for all 4 personas (name, stock photo, role, experience level, goals, frustrations, device preferences, accessibility needs, quote):
  - Junior Risk Analyst (novice; needs simplified views, tooltips, guided workflows, color-coded status, report templates)
  - Senior Portfolio Manager (expert; needs max density, custom layouts, keyboard shortcuts, multi-series overlay, position drill-down, OMS integration)
  - Chief Risk Officer (executive; needs summary views, trend indicators, traffic-light status, PDF/PPT export, 1-level drill-down)
  - Compliance Officer (regulatory; needs breach logs, timestamped audit trails, Basel III/IV report generation, mandatory-comment alert workflows)
- [ ] Create empathy maps for each persona
- [ ] Map full information architecture (tree diagram) + navigation hierarchy (primary/secondary/tertiary)
- [ ] Create user-flow diagrams for the 5 most critical tasks (e.g., alert acknowledgement, VaR drill-down)
- [ ] Export → `Persona_Cards.pdf`, `Information_Architecture.pdf`, commit

### 0.4 Wireframing (Day 3)
- [ ] Low-fidelity, desktop-only (1440px) wireframes for 4 core screens: Dashboard Home, VaR Analysis, Alert Centre, Settings — layout/hierarchy only, no visual styling
- [ ] Self-review against the 3-tier progressive disclosure model
- [ ] Annotate interaction notes (click/hover/scroll behavior)
- [ ] Begin error log draft
- [ ] Export → `Wireframes_Desktop_v1.pdf`, `Error_Log_Draft.md`, commit

### 0.5 Presentation & Client Review Board (Day 14)
- [ ] Build 15–20 slide deck following the mandated structure:
  1. Introduction (2 min): project brief + key challenge
  2. Research & Discovery (3 min): competitive audit + personas + IA, 2–3 key insights
  3. Design System Walkthrough (3 min): tokens, 5–6 key components, naming convention/logic
  4. Desktop Prototype Demo (4 min): (a) Portfolio Overview + VaR drill-down, (b) alert acknowledgement flow, (c) role-based view switching (Junior Analyst ↔ Senior PM)
  5. Responsive Demonstration (2 min): 2–3 tablet/mobile screens + adaptive IA rationale
  6. Usability & Accessibility (3 min): top 3 findings, fixes, WCAG summary, hardest a11y problem solved
  7. Design Handoff (1 min): spec doc structure, how a developer consumes it
  8. Q&A (2 min): prep for CEO (differentiation), CTO (feasibility/performance), Compliance (WCAG specifics), Engineer (component API clarity)
- [ ] Self-assess against the Client Review Board rubric (Section B4.1, 1000-point scale)
- [ ] Export → `Presentation_Deck.pdf`, commit

### 0.6 Sandbox Mode (Day 15, optional bonus — does not replace Modules 1–5)
- [ ] Dark mode variant of the design system
- [ ] Lottie animations for loading states/transitions
- [ ] Additional screens: What-If Scenario Builder, Monte Carlo Visualization, Regulatory Report Preview
- [ ] Design system documentation site (Zeroheight or Notion)

### 0.7 Repository & Process Compliance
- [ ] Work independently — no collaboration; all work original
- [ ] Daily GitHub commits with prescribed messages/file names
- [ ] Final repo contains: Figma exports/link, design spec doc (Notion export/PDF), usability test report, accessibility audit report, README.md per Zetheta metadata standard
- [ ] Transfer repository ownership to `ZethetaIntern` GitHub account on Day 15
- [ ] Presentation to Client Review Board must not exceed 20 minutes including Q&A

---

## MODULE 1: Complete Design System With Component Library (B3.1)

**Format:** Figma file (or Adobe XD) with pages: Cover, Tokens, Atoms, Molecules, Organisms, Templates, Documentation.

### 1.1 Design Tokens (Section A3.3) — define as Figma Styles + Variables
- [ ] Colour – Primitive (e.g., `color.primitive.navy.900`)
- [ ] Colour – Semantic (e.g., `color.semantic.alert.critical`, `color.semantic.pnl.positive`) — must be **locale-aware** (red=loss/green=gain in Western markets; reversed in China/Japan/South Korea); avoid pure red (#FF0000)/pure green (#00FF00); use accessible alternatives (e.g., Teal #0B8457 / Crimson #DC143C)
- [ ] Typography – Scale: 12/14/16/18/24/32px (`type.scale.{size-label}`)
- [ ] Typography – Weight: Regular 400 / Medium 500 / Bold 700
- [ ] Spacing: 4/8/12/16/24/32/48px, base = 4px, on an **8px base grid** (corrected — not 6px)
- [ ] Border Radius: 2/4/8/16/9999px
- [ ] Elevation/Shadow: None/Low/Medium/High/Overlay
- [ ] Breakpoints: Mobile 375px / Tablet 768px / Desktop 1440px
- [ ] Z-Index: Base 0 / Dropdown 100 / Modal 200 / Toast 300
- [ ] Animation Duration: Fast 150ms / Normal 300ms / Slow 500ms

### 1.2 Component Library — minimum 40 components, all variants + states (Section A3.4 table)
- [ ] Button — Primary/Secondary/Ghost/Danger — Default/Hover/Active/Disabled/Loading
- [ ] Input Field — Text/Number/Search/Date Picker — Empty/Filled/Error/Disabled/Focused
- [ ] Dropdown/Select — Single/Multi-select/Searchable — Open/Closed/Filtered/Disabled
- [ ] Toggle Switch — Default/With Label — On/Off/Disabled
- [ ] Checkbox — Single/Indeterminate — Checked/Unchecked/Disabled
- [ ] Radio Button — Default — Selected/Unselected/Disabled
- [ ] Badge/Tag — Status (5 colours)/Removable — Active/Inactive
- [ ] Tooltip — Top/Bottom/Left/Right — Visible/Hidden
- [ ] Modal/Dialog — Confirmation/Form/Alert — Open/Closing Animation
- [ ] Toast/Notification — Info/Success/Warning/Error — Entering/Visible/Exiting
- [ ] Data Table — Sortable/Filterable/Paginated — Loading/Empty/Populated/Error
- [ ] Metric Card — Compact/Expanded/With Spark Line — Normal/Alert/Loading
- [ ] Chart Container — Line/Bar/Area/Scatter/Heat Map — Loading/No Data/Interactive/Static
- [ ] Spark Line — Positive Trend/Negative Trend/Flat — Normal/Highlighted
- [ ] Risk Status Badge — Safe/Caution/Warning/Critical/Breach — Active/Acknowledged
- [ ] Greek Display Cell — Delta/Gamma/Theta/Vega/Rho — Normal/Limit Breach/N/A
- [ ] VaR Indicator — Within Limit/Near Limit/Breached — Current/Historical
- [ ] Drawdown Meter — Bar/Gauge/Trend Line — Normal/Warning/Critical
- [ ] Alert Card — Risk Breach/Threshold/System — New/Read/Acknowledged/Escalated
- [ ] Navigation Item — Top Nav/Side Nav/Breadcrumb — Active/Inactive/Expanded/Collapsed
- [ ] Tab Bar — Horizontal/Vertical — Active Tab/Inactive/Disabled
- [ ] Accordion — Single Expand/Multi Expand — Open/Closed/Disabled
- [ ] Avatar — User Photo/Initials/Role Icon — Online/Offline/Away
- [ ] Progress Bar — Linear/Circular — Determinate/Indeterminate/Complete
- [ ] Time Period Selector — Preset Ranges/Custom Date — Selected/Default
- [ ] Skeleton Loader — Card/Table Row/Chart — Loading State
- [ ] Empty State — No Data/Error/First Use — With CTA/Without CTA
- [ ] Pagination — Numbered/Load More/Infinite Scroll — Active/Disabled
- [ ] Breadcrumb — Text/With Dropdown — Current/Ancestor/Truncated
- [ ] Divider — Horizontal/Vertical/With Label — Solid/Dashed
- [ ] **+ 11 additional components** to reach the 40 minimum (project-defined, e.g., additional financial widgets: correlation heat-map cell, stress-test result card, sector exposure bar, asset-allocation treemap, alert priority selector, KPI summary tile, filter chip, search bar, role switcher, dark-mode toggle, export button group)

### 1.3 Atomic Design Hierarchy (Brad Frost, 2013) — organize library into:
- [ ] Atoms (buttons, inputs, labels, icons, badges, swatches, type styles)
- [ ] Molecules (e.g., "metric card" = label + value + sparkline + status badge)
- [ ] Organisms (e.g., "risk summary panel" = metric cards + VaR chart + alert indicator)
- [ ] Templates (e.g., "portfolio dashboard template" = header + left nav + configurable grid + right alert panel)
- [ ] Pages (templates populated with real content)

### 1.4 Documentation Standards (Section A3.5) — for every component:
- [ ] Name and description
- [ ] All variants/states shown visually
- [ ] Anatomy diagram labelling sub-elements
- [ ] Design token references for every visual property
- [ ] Spacing/sizing specs (pixels + tokens)
- [ ] Interaction behaviour description
- [ ] Keyboard navigation support
- [ ] Screen reader announcements
- [ ] Do/Don't guidelines with visual examples — **minimum 10 key components**
- [ ] Code-ready redlines for developer handoff
- [ ] Consistent naming convention: `Category/Component/Variant/State`
- [ ] Auto Layout applied to every component (responsive behaviour)

**Deliverable file(s):** `Component_Library_v2.fig` (40+ components, full documentation)

---

## MODULE 2: High-Fidelity Prototypes For 3 Device Breakpoints (B3.2)

### 2.1 Screens — minimum 12, built at all 3 breakpoints (36 total screens)
1. [ ] Login / Authentication Screen
2. [ ] Dashboard Home / Portfolio Overview
3. [ ] VaR Analysis Panel (with drill-down)
4. [ ] Greeks Display (position-level detail)
5. [ ] Stress Testing Results
6. [ ] Drawdown Analysis
7. [ ] Alert Centre / Notification Panel
8. [ ] Alert Detail and Acknowledgement Flow
9. [ ] Settings / User Preferences / Role Configuration
10. [ ] Report Generation / Export
11. [ ] Historical Risk Analytics
12. [ ] Onboarding / First-Time User Flow

### 2.2 Breakpoints & Frames
- [ ] Desktop: 1440 × 900px frame — 12-column grid, multi-panel, max density (all widgets visible), 8–12 simultaneous widgets, drag-and-drop rearrangement, resizable/split-view panels, keyboard shortcuts (e.g., Ctrl+Shift+V = VaR panel, Ctrl+Shift+G = Greeks panel), multi-monitor undocking awareness
- [ ] Tablet: 768 × 1024px frame — 8-column grid, tabbed navigation, medium density, touch targets ≥44px, swipeable widget carousels, hamburger/bottom tab nav, meeting-context optimised rendering
- [ ] Mobile: 375 × 812px frame — 4-column grid, single-column stack, minimal density (critical alerts + top-level metrics only). **Do NOT use CSS `transform: scale()` to shrink desktop** (corrected anti-pattern) — design a genuinely adaptive mobile IA instead; include lock-screen notification design, thumb-zone optimisation, dark-mode default, offline alert caching, biometric auth for action confirmation

### 2.3 Adaptive Information Architecture (not merely responsive reflow)
- [ ] Apply distinct IA per breakpoint per the strategy table (Desktop Large 1440px+/Desktop Standard 1024–1439px/Tablet Landscape 768–1023px/Tablet Portrait 600–767px/Mobile 375–599px)
- [ ] Fluid typography via `clamp()` (e.g., `font-size: clamp(14px, 1.5vw, 18px)`) and fluid spacing (`gap: clamp(8px, 1vw, 16px)`)

### 2.4 Role-Based View Customisation (corrected architecture)
- [ ] Implement via **component variants with role-based visibility props**, NOT client-side cookies (insecure/editable) — enforce actual access server-side conceptually
- [ ] At minimum, show Dashboard Home in both Junior Analyst and Senior PM configurations; ideally represent all 4 personas
- [ ] Apply 3-tier progressive disclosure:
  - Tier 1 – Glance Layer (renders <2s): total portfolio VaR, aggregate P&L (daily/MTD/YTD), top 5 risk contributors, active alert count, traffic-light status
  - Tier 2 – Investigation Layer (on click/hover, loads on demand): asset-class VaR breakdown, position-level Greeks, stress test results, correlation matrices
  - Tier 3 – Deep Dive Layer (dedicated sub-pages/modals, explicit loading indicators): historical VaR backtesting, Monte Carlo visualisations, what-if scenario builder, regulatory report previews

### 2.5 Data Visualisation — apply correct chart type per metric (Section A2.1 table)
| Metric | Chart Type |
|---|---|
| VaR over time | Line chart with threshold band |
| VaR by asset class | Horizontal bar chart |
| P&L distribution | Histogram with VaR marker |
| Stress test results | Grouped bar or heat map |
| Drawdown history | Inverted area chart |
| Greeks (portfolio) | Spark lines / small multiples |
| Correlation matrix | Heat map with **diverging** colour gradient (corrected — not categorical) |
| Asset allocation | Treemap or sunburst |
| Alert frequency | Calendar heat map |
| Sector exposure | Stacked bar chart |

- [ ] Spark line specs: min width 60px, height 16–24px, no axes/labels, subtle highlight on latest point, optional faint dotted threshold lines

### 2.6 Real-Time Rendering & Alert System
- [ ] Prefer WebSockets over polling; show connection status (connected/disconnected/reconnecting); stale-data badge if no update in 30s; graceful degradation to polling
- [ ] Value transitions: 300–500ms ease-out (avoid linear)
- [ ] Chart redraw: animate points to new positions (D3 enter/update/exit pattern)
- [ ] Alert pulse: opacity 1.0↔0.6 at 1Hz for first 10s, then steady state (prevents banner blindness)
- [ ] Skeleton loading screens instead of spinners
- [ ] 4-tier alert priority model (correct severity classification — do NOT default all alerts to P1):

| Priority | Trigger | Visual | Sound | Action |
|---|---|---|---|---|
| P1 Critical | VaR breach >10% of limit | Full-width red banner + pulse | Alarm tone | Immediate ack + mandatory comment |
| P2 High | VaR within 5% of limit | Orange card in alert panel | Chime | Ack within 30 min |
| P3 Medium | Unusual correlation shift | Yellow badge on widget | None | Review within 4 hrs |
| P4 Low | Data quality flag | Grey info icon | None | Informational only |

- [ ] Acknowledgement workflow: banner → Acknowledge button → modal (action category: Investigating/Hedging/Escalating/Accepting Risk + free-text comment min 20 chars + optional supervisor escalation) → state transitions Active→Acknowledged → audit log entry (timestamp, user ID, action, comment)
- [ ] Do NOT make all alerts audio-by-default (worsens fatigue) — reserve audio for appropriately prioritised alerts only

### 2.7 Interactivity Requirements
- [ ] All prototypes: clickable interactive navigation between screens
- [ ] At least 3 screens with micro-interactions (hover states, transitions, loading animations)
- [ ] VaR drill-down flow fully interactive, portfolio level → position level

### 2.8 Typography & Colour Application
- [ ] Monospace fonts (Roboto Mono/JetBrains Mono/Fira Code) for numerical data; proportional sans (Inter/Roboto/Source Sans Pro) for labels/headers
- [ ] Font hierarchy: Page Title 24px / Section Header 18px / Widget Title 16px / Primary Data Value 28px / Secondary Data Value 14px / Labels & Axis Text 12px / Footnotes 10px — note WCAG minimum for body text is **12px**, not a universal 14px floor
- [ ] Tabular figures for numeric columns (`font-variant-numeric: tabular-nums`)
- [ ] Text contrast: 4.5:1 normal text, 3:1 large text (18px bold / 24px regular); dark-theme body text use #E0E0E0+ (not pure white)

**Deliverables:** `Desktop_Prototype_v1.fig`, `Tablet_Prototype_v1.fig`, `Mobile_Prototype_v1.fig` (12 screens each, interactive)

---

## MODULE 3: Usability Test Report (B3.3)

### 3.1 Five Simulated User Session Protocols (Section A8.4)
1. [ ] Junior Analyst performing morning risk check
2. [ ] Senior PM investigating a VaR breach alert
3. [ ] CRO preparing for a board presentation
4. [ ] Compliance Officer reviewing breach history
5. [ ] Junior Analyst using the dashboard for the first time (onboarding flow)

For **each** session, include:
- [ ] Participant profile (persona details, assumed device, experience level)
- [ ] 5–8 tasks per session
- [ ] Expected completion path for each task
- [ ] Tasks written **open-ended/scenario-based** (e.g., "Find the current VaR for the equity portfolio") — never leading/directive (corrected error #12); do not dictate device choice or replicate exact workplace conditions artificially
- [ ] Metrics to capture (see 3.2)
- [ ] Post-session questionnaire (5 questions on satisfaction/perceived difficulty)

### 3.2 Metrics to Capture (Section A8.3 table)
| Metric | Target Benchmark |
|---|---|
| Task Completion Rate | >90% primary tasks, >75% secondary |
| Time on Task | Critical alert ack <15 sec |
| Error Rate | <2 errors/task avg |
| Satisfaction (SUS) | >68 above average, >80 excellent |
| Learnability | >30% improvement by 3rd attempt |
| Click Path Length | Within 2 clicks of optimal path |
| First Click Accuracy | >70% |

- [ ] SUS scoring implemented **correctly**: 10 questions, 5-point Likert scale, score range 0–100, John Brooke (1986), Digital Equipment Corporation

### 3.3 Testing Methodology Coverage (Section A8.1) — apply/reference as appropriate
- [ ] Moderated think-aloud testing (min 5 participants ~ identifies 85% of issues)
- [ ] Unmoderated remote testing (tool-recorded click paths/completion/time)
- [ ] A/B testing framing where relevant (chart type, colour scheme, alert placement)
- [ ] Heuristic evaluation against Nielsen's **10** heuristics (corrected error #1)
- [ ] Accessibility audit cross-reference (ties to Module 4)

### 3.4 Report Contents
- [ ] Completed test scripts (persona details, tasks, expected paths)
- [ ] Findings matrix: issue description, severity (critical/major/minor/cosmetic), affected screen, recommendation
- [ ] Heatmap annotations of click concentration (manually created in Figma is acceptable)
- [ ] SUS score calculation per simulated session
- [ ] Executive summary: top 5 findings + recommended design changes

**Deliverable:** `Usability_Test_Report.pdf`

---

## MODULE 4: Accessibility Audit Report (B3.4)

### 4.1 WCAG 2.1 AA Criteria to Verify (Section A5.2 table)
| Criterion | ID | Dashboard Implication |
|---|---|---|
| Non-text Content | 1.1.1 | Charts need text alternatives (alt text/data tables/ARIA) |
| Info and Relationships | 1.3.1 | Data tables use proper header markup, not just visual styling |
| Use of Colour | 1.4.1 | Colour never the sole means of conveying info (add icons/text/patterns) |
| Contrast (Minimum) | 1.4.3 | 4.5:1 normal text, 3:1 large text |
| Resize Text | 1.4.4 | Functional at 200% text resize |
| Non-text Contrast | 1.4.11 | UI components/graphical objects need **3:1** against adjacent colours (corrected — not 4.5:1; 4.5:1 is text-only) |
| Reflow | 1.4.10 | Usable at 320px width, no horizontal scroll |
| Keyboard | 2.1.1 | All functionality operable via keyboard alone |
| Focus Order | 2.4.3 | Logical, predictable tab order |
| Focus Visible | 2.4.7 | Keyboard focus indicator always visible |
| Name, Role, Value | 4.1.2 | Custom components expose correct ARIA roles/states/properties |
| Status Messages | 4.1.3 | Dynamic updates announced to screen readers |

### 4.2 Audit Deliverable Requirements
- [ ] Stark plugin (or equivalent) scan results for **every screen** — all 36 (12 screens × 3 breakpoints)
- [ ] Manual colour-contrast verification for all text/background combinations
- [ ] Keyboard navigation flow diagram implementing the model:
  - F6 — cycle major dashboard panels (nav, main content, side panel, alerts)
  - Tab/Shift+Tab — move between interactive elements in current panel
  - Arrow keys — navigate within composite widgets (table cells, chart data points)
  - Enter/Space — activate focused element
  - Escape — close modal/dismiss tooltip/collapse panel
  - Home/End — jump to first/last item
  - Ctrl+/ — open keyboard shortcut reference overlay
- [ ] Screen reader announcement script for the top 3 critical flows: login, VaR drill-down, alert acknowledgement
  - ARIA live regions: `aria-live="polite"` for routine updates, `aria-live="assertive"` for critical alerts
  - ARIA roles: `role="grid"` for tables, `role="img"` + `aria-label` for charts, `role="alert"` for breaches
  - `aria-describedby` linking data points to contextual explanations
  - Throttle routine announcements to max 1 per 30 seconds; critical alerts override throttle
- [ ] Pattern fills (hatching/dots/dashes) in addition to colour for distinguishing chart data series (supports 1.4.1/1.4.11)
- [ ] Compliance matrix mapping every criterion above to pass/fail status
- [ ] Remediation plan for any identified failures

**Deliverable:** `Accessibility_Audit_Report.pdf`

---

## MODULE 5: Design Handoff Specification Document (B3.5)

### 5.1 Required Contents
- [ ] Exported design specifications via Figma Dev Mode (or equivalent)
- [ ] Component API specification — for **every** component: props, types, default values, event callbacks
- [ ] Spacing and sizing redlines for every unique layout
- [ ] Colour and typography token mapping to CSS variables
- [ ] Animation specification — for every animated element: property, duration, easing, delay, trigger
- [ ] Responsive behaviour rules — for every component, how it adapts across the 3 breakpoints
- [ ] Asset export manifest — every icon/illustration/image with export format(s) and sizes
- [ ] Design tokens exported as JSON for developer consumption

### 5.2 Documentation Platform & Process
- [ ] All design decisions documented with rationale in a Notion-based (or equivalent) design specification document
- [ ] Optionally publish as a living reference via Zeroheight

**Deliverable:** `Design_Specification.pdf` (or Notion export)

---

## CROSS-MODULE SCORING AWARENESS (Section B4.1 — 1000 points total)
| Dimension | Points |
|---|---|
| Design System Quality (Module 1) | 200 |
| Prototype Fidelity & Interaction (Module 2) | 200 |
| Information Hierarchy & Data Viz (Module 2) | 150 |
| Accessibility Compliance (Module 4) | 100 |
| Usability Testing Rigour (Module 3) | 100 |
| Design Handoff Quality (Module 5) | 100 |
| Deliberate Error Identification (Module 0) | 50 |
| Innovation & Beyond-Brief (Sandbox) | 50 |
| Daily Compliance & Process | 50 |

**Constraints governing all 5 modules:** Figma (preferred) or Adobe XD only · ≥40 components with all states/variants · ≥12 screens × 3 breakpoints · WCAG 2.1 AA pass on every screen · rationale documented in Notion · ≤20-minute Review Board presentation · independent work only · GitHub repo with all 5 deliverables + README.md.
