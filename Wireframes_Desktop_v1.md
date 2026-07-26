# Wireframes — Desktop (Low-Fidelity)
## RiskLens Technologies — ZeTheta Design Brief
**Phase:** Module 0.4 — Foundation Work
**Frame Size:** 1440 × 900px (Desktop Standard)
**Grid:** 12-column, 80px gutter, 24px margin
**Fidelity:** Low — layout and hierarchy ONLY. No colour, no visual styling.
**Date:** 2026-07-24
**Status:** ✅ Complete — 4 screens + interaction annotations

---

> **3-Tier Progressive Disclosure Review:**
> - **Tier 1 (Glance, <2s):** All 4 screens expose critical KPIs above the fold without scroll.
> - **Tier 2 (Investigation, on-click):** Panels expand or sub-views load on explicit user action.
> - **Tier 3 (Deep Dive):** Full sub-pages/modals accessed via deliberate drill-down only.

---

## WIREFRAME NOTATION KEY

```
[ Button Label ]      = Clickable button
[ Label ▼ ]           = Dropdown selector
[________________]    = Text input field
[ ✓ ] Label           = Checkbox
( ● ) Label           = Radio button
████████░░ bar        = Progress / utilisation bar
~~~~~ / ∿∿∿∿∿         = Sparkline / chart placeholder
[CHART: type]         = Chart placeholder (type labelled)
│ ─ ┼ ┌ ┐ └ ┘ ├ ┤    = Layout structure lines
↕ ↔ ⟷                 = Resize handles
⊞ ⊟ ✕                 = Window controls (expand/collapse/close)
? ⓘ                   = Tooltip / info trigger
▲ ▼ ◀ ▶              = Sort / navigation arrows
```

---

# SCREEN 1 — DASHBOARD HOME / PORTFOLIO OVERVIEW
**Frame:** 1440 × 900px | **Role shown:** Senior Portfolio Manager (max density)

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ MASTHEAD / PRIMARY NAVIGATION                                                 1440px wide    │
│ ┌──────────┐  [Dashboard]  [Risk Analytics ▼]  [⚡ Alerts (2)]  [Reports ▼]  [⚙ Settings]  │
│ │ RiskLens │                                                    [🔔] [Role: Sr.PM ▼] [👤 PS]│
│ └──────────┘                                                                                │
│ ─────────────────────────────────────────────────────────────────────────────────────────── │
│ BREADCRUMB:  Dashboard Home                                   ◷ Live  09:42:17  [Refresh ↺] │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                             │
│  ┌──TIER 1: GLANCE LAYER (always visible, no scroll required)──────────────────────────────┐│
│  │                                                                                         ││
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐   ││
│  │  │  TOTAL VaR (95%)│  │  P&L TODAY      │  │  ACTIVE ALERTS  │  │  RISK STATUS    │   ││
│  │  │                 │  │                 │  │                 │  │                 │   ││
│  │  │  $4.2M          │  │  +$320K  ↑      │  │  2 Active       │  │  ⚠ CAUTION      │   ││
│  │  │  1-Day, 95% CI  │  │  MTD: +$1.2M    │  │  1×P2  1×P3     │  │  EQ-01 near     │   ││
│  │  │                 │  │  YTD: +$4.8M    │  │                 │  │  VaR limit      │   ││
│  │  │  ~~~~∿∿~~∿∿~~~  │  │  ~~~∿∿∿∿~~~∿   │  │  ██░░░ 87% lim │  │                 │   ││
│  │  │  52% of limit   │  │                 │  │  [View Alerts]  │  │  [Enterprise ▼] │   ││
│  │  │  ████████░░░░   │  │  [View P&L ▶]   │  │                 │  │                 │   ││
│  │  │  [VaR Detail ▶] │  │                 │  │                 │  │                 │   ││
│  │  └─────────────────┘  └─────────────────┘  └─────────────────┘  └─────────────────┘   ││
│  │        ↕ drag                ↕ drag               ↕ drag               ↕ drag           ││
│  └─────────────────────────────────────────────────────────────────────────────────────────┘│
│                                                                                             │
│  SECONDARY WIDGET GRID (12-col, drag-and-drop rearrangeable)              [+ Add Widget]   │
│  ┌──────────────────────────────────────┐   ┌─────────────────────────────────────────────┐│
│  │  VaR BY ASSET CLASS            ⊞ ⊟ ✕│   │  TOP 5 RISK CONTRIBUTORS            ⊞ ⊟ ✕  ││
│  │                                      │   │                                             ││
│  │  [CHART: Horizontal bar chart]       │   │  Rank  Position      VaR Contrib  % Total   ││
│  │                                      │   │  ─────────────────────────────────────────  ││
│  │  Equities    ████████████    $3.1M   │   │   1    AAPL US       $1.2M        28.6%    ││
│  │  Fixed Inc   ████           $0.7M   │   │   2    MSFT US       $0.9M        21.4%    ││
│  │  FX          ███             $0.3M   │   │   3    NVDA US       $0.7M        16.7%    ││
│  │  Commodities ██              $0.1M   │   │   4    JPM US        $0.4M         9.5%    ││
│  │                                      │   │   5    TSLA US       $0.3M         7.1%    ││
│  │  [1D][1W][1M][3M]    [Export ▼]      │   │                  [Full Table ▶]             ││
│  └──────────────────────────────────────┘   └─────────────────────────────────────────────┘│
│                                                                                             │
│  ┌──────────────────────────────────────┐   ┌─────────────────────────────────────────────┐│
│  │  GREEKS SUMMARY (Portfolio)    ⊞ ⊟ ✕│   │  ALERTS FEED                        ⊞ ⊟ ✕  ││
│  │                                      │   │                                             ││
│  │  Delta   +0.84   ████░░░   NORMAL    │   │  ⬛ P2  VaR near limit: EQ-01              ││
│  │  Gamma   +0.03   ██░░░░░   NORMAL    │   │       87% utilised · 2 hrs ago   [View ▶]  ││
│  │  Theta   -0.12   ███░░░░   NORMAL    │   │                                             ││
│  │  Vega    +0.41   █████░░   CAUTION ? │   │  ⬜ P3  Duration drift: FI-02              ││
│  │  Rho     +0.09   ██░░░░░   NORMAL    │   │       Unusual shift · 4 hrs ago  [View ▶]  ││
│  │                                      │   │                                             ││
│  │  [Greeks Detail ▶]                   │   │  [View All Alerts ▶]  [Configure Alerts ▶] ││
│  └──────────────────────────────────────┘   └─────────────────────────────────────────────┘│
│                                                                                             │
│  STATUS BAR:  ◉ WebSocket Connected  │  Last data: 09:42:14  │  Data source: LIVE FEED    │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Screen 1 Interaction Annotations

| Element | Interaction | Behaviour |
|---------|-------------|-----------|
| Metric cards | Hover | Tooltip appears with extended context (e.g., "VaR calculated at 95% CI, 1-day holding period, Historical Simulation method") |
| Metric cards | Click | Expands into Tier 2 panel (VaR Analysis, P&L Detail, Alert Centre, Enterprise Risk view) |
| Widget grid | Drag header | Reorder widgets; snap to 12-column grid; save position to user profile |
| Widget ⊞ | Click | Expand widget to full-width; other widgets reflow below |
| Widget ✕ | Click | Remove widget from current layout (Add Widget to restore) |
| Widget ⊟ | Click | Collapse widget to title bar only; saves vertical space |
| VaR bar | Hover | Tooltip: "Current: $4.2M / Limit: $8.0M — 52% utilised. Updated 09:42:14" |
| Alert rows | Click [View ▶] | Opens Alert Detail panel (slide-in from right, 480px) |
| Role switcher | Click [Role: Sr.PM ▼] | Dropdown: Junior Analyst / Senior PM / CRO / Compliance — switches layout |
| Greeks ? icon | Click | Tooltip: plain-English explanation of that Greek + current exposure |
| Sparklines | Hover | Crosshair + data point tooltip appears |
| Status bar WebSocket | Click | Shows connection details modal |
| [+ Add Widget] | Click | Widget library drawer opens from right side |

**3-Tier Self-Review:**
- ✅ Tier 1: Total VaR, P&L, Alerts, Risk Status — all visible at a glance, no scroll needed
- ✅ Tier 2: Asset class breakdown, Greeks, Alert feed — visible on same screen
- ✅ Tier 3: Full drill-downs (VaR Analysis, Greeks Detail, Alert Ack) — behind [▶] clicks

---

# SCREEN 2 — VaR ANALYSIS PANEL
**Frame:** 1440 × 900px

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ [RiskLens]  [Dashboard]  [Risk Analytics ▼]  [⚡ Alerts (2)]  [Reports ▼]  [⚙ Settings]   │
│                                                               [🔔] [Role: Sr.PM ▼] [👤 PS] │
│ ─────────────────────────────────────────────────────────────────────────────────────────── │
│ BREADCRUMB:  Dashboard > Risk Analytics > VaR Analysis           ◷ Live  [Export ▼]        │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                             │
│  CONTROL BAR                                                                                │
│  Portfolio: [GLOBAL-EQ-01 ▼]   Confidence: [(●)95%  ( )99%]   Period: [1D][1W][1M][3M][1Y]│
│  Method:    [Historical Sim ▼]   Benchmark: [MSCI World ▼]    [Apply]  [Reset Defaults]    │
│                                                                                             │
├──────────────────────────────────────────────────┬──────────────────────────────────────────┤
│  LEFT PANEL — VaR TIME SERIES (primary chart)    │  RIGHT PANEL — DECOMPOSITION            │
│                                             ⊞ ✕  │                                   ⊞ ✕  │
│                                                  │                                         │
│  [CHART: Line chart with threshold band]         │  VaR BY ASSET CLASS                     │
│                                                  │  [CHART: Horizontal grouped bar]        │
│  $10M ── ── ── ── LIMIT ($8M) ── ── ── ──        │                                         │
│   $8M │                                          │  Equities    ██████████████   $3.1M     │
│   $6M │        ╭──╮                              │  Fixed Inc   █████            $0.7M     │
│   $4M │──────╮╭╯  ╰─────────────────╮           │  FX          ███              $0.3M     │
│   $2M │      ╰╯                     ╰──          │  Commodities ██               $0.1M     │
│    $0 ┼─────────────────────────────────▶        │                                         │
│       Oct    Nov     Dec     Jan     Feb         │  TOTAL:  $4.2M                          │
│                                                  │                                         │
│  ● Current: $4.2M  ● Limit: $8.0M               │  ────────────────────────────────────   │
│  Utilisation: 52% ████████░░░░░░░░               │  VaR DECOMPOSITION TABLE                │
│                                                  │  [Sort by: Contribution ▼]  [Filter ▼] │
│  [Hover data point to see exact value]           │                                         │
│                                                  │  Asset Class  Position  Contrib  % Tot  │
│  ────────────────────────────────────────────    │  ─────────── ───────── ──────── ──────  │
│  P&L DISTRIBUTION (secondary chart)             │  Equities    $3.1M     $2.8M    73.8%   │
│  [CHART: Histogram with VaR marker]              │    └ AAPL    $1.2M     $1.1M    28.6%  │
│                                                  │    └ MSFT    $0.9M     $0.8M    21.4%  │
│   Freq│       ████                               │    └ NVDA    $0.7M     $0.6M    16.7%  │
│       │   ████████████                           │    └ [+12 more...]                     │
│       │████████████████ ▲VaR                     │  Fixed Inc   $0.7M     $0.5M    16.7%  │
│       │────────────────────────▶ P&L             │  FX          $0.3M     $0.2M     7.1%  │
│                                                  │  Commodities $0.1M     $0.1M     2.4%  │
│  [Toggle: Show CVaR overlay]                     │                                         │
│                                                  │  [Drill to Position Level ▶]           │
└──────────────────────────────────────────────────┴──────────────────────────────────────────┤
│  BACKTESTING PANEL (collapsed — click to expand)                          [Expand ▼]       │
│  Historical VaR vs Actual P&L · Breach count: 3 in last 252 days (1.19% — within 95% CI) │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Screen 2 Interaction Annotations

| Element | Interaction | Behaviour |
|---------|-------------|-----------|
| Line chart | Hover on line | Crosshair snaps to nearest date; tooltip shows: Date, VaR value, Limit, Utilisation % |
| Threshold band | Always visible | Shaded zone between 80% and 100% of limit (warning zone) — renders on initial load |
| Histogram ▲VaR marker | Hover | Tooltip: "VaR at 95% CI = $4.2M — 5% of trading days, P&L is expected to exceed this loss" |
| Table rows with [+N more] | Click | Expands inline to show all child positions without page reload |
| [Drill to Position Level ▶] | Click | Navigates to position-level detail; breadcrumb updates; back-navigation preserved |
| [Toggle: Show CVaR overlay] | Click | Adds CVaR line ($6.8M) to the time series chart with dashed style; legend updates |
| Method dropdown | Change | Triggers recalculation badge "Recalculating…" on chart + skeleton overlay; results replace within 1.5s |
| [Export ▼] | Click | Dropdown: PDF / Excel / CSV — exports current view including all chart selections |
| Backtesting panel | Click [Expand ▼] | Panel slides open (300ms ease-out); full backtesting chart revealed below fold |
| Left panel ⊞ | Click | Left panel expands to full 1440px width; right panel slides below it |

**3-Tier Self-Review:**
- ✅ Tier 1: VaR current value, limit, utilisation — visible immediately top of right panel
- ✅ Tier 2: Time series trend, asset class decomposition, table — all on this screen
- ✅ Tier 3: Position-level drill-down via [Drill to Position Level ▶], backtesting via expand

---

# SCREEN 3 — ALERT CENTRE
**Frame:** 1440 × 900px

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ [RiskLens]  [Dashboard]  [Risk Analytics ▼]  [⚡ Alerts (2)]  [Reports ▼]  [⚙ Settings]   │
│                                                               [🔔] [Role: Sr.PM ▼] [👤 PS] │
│ ─────────────────────────────────────────────────────────────────────────────────────────── │
│ BREADCRUMB:  Dashboard > Alert Centre                                [Configure Alerts ▶]   │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                             │
│  FILTER & CONTROL BAR                                                                       │
│  View:  [(●) Active]  [( ) History]  [( ) Audit Log]                                       │
│  Fund:  [All Portfolios ▼]   Priority: [All ▼]   Date: [Today ▼]   [🔍 Search alerts...]   │
│                                                                                             │
├─────────────────────────────────────────────────────────────────────────────────────────────┤
│  ALERT SUMMARY BAR                                                                          │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐   │
│  │  P1 CRITICAL     │  │  P2 HIGH         │  │  P3 MEDIUM       │  │  P4 LOW          │   │
│  │      0           │  │      1           │  │      1           │  │      0           │   │
│  │  No active P1s   │  │  Action req'd    │  │  Review when able│  │  Informational   │   │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘  └──────────────────┘   │
├──────────────────────────────────────────────────────────┬──────────────────────────────────┤
│  ALERT FEED (left panel — 60% width)                     │  ALERT DETAIL (right panel — 40%)│
│                                                          │                                 │
│  ── P2 HIGH ──────────────────────────────────────────── │  ┌──────────────────────────┐  │
│  ┌──────────────────────────────────────────────────┐    │  │  ALERT DETAIL            │  │
│  │ ⬛ VaR Near Limit                          NEW   │    │  │  ── ── ── ── ── ── ── ─  │  │
│  │   Portfolio: GLOBAL-EQ-01                        │    │  │                          │  │
│  │   Current VaR $6.9M vs Limit $8.0M (87%)         │    │  │  VaR Near Limit — P2     │  │
│  │   Triggered: 09:41 AM today                       │    │  │  GLOBAL-EQ-01            │  │
│  │                                          [Ack ▶] │    │  │                          │  │
│  └──────────────────────────────────────────────────┘    │  │  Trigger Conditions      │  │
│                                                          │  │  VaR: $6.9M              │  │
│  ── P3 MEDIUM ────────────────────────────────────────── │  │  Limit: $8.0M            │  │
│  ┌──────────────────────────────────────────────────┐    │  │  Utilisation: 87%        │  │
│  │ ⬜ Duration Drift Detected             READ      │    │  │  Threshold trigger: 80%  │  │
│  │   Portfolio: FIXED-INC-02                        │    │  │                          │  │
│  │   Unusual duration shift +0.8 years               │    │  │  [CHART: VaR Trend 30D]  │  │
│  │   Triggered: 07:13 AM today                       │    │  │   showing approach to    │  │
│  │                                          [Ack ▶] │    │  │   limit over past week   │  │
│  └──────────────────────────────────────────────────┘    │  │                          │  │
│                                                          │  │  ──────────────────────  │  │
│                                                          │  │  ACKNOWLEDGE             │  │
│                                                          │  │                          │  │
│                                                          │  │  Action:                 │  │
│                                                          │  │  ( ) Investigating       │  │
│                                                          │  │  (●) Hedging             │  │
│                                                          │  │  ( ) Escalating          │  │
│                                                          │  │  ( ) Accepting Risk      │  │
│                                                          │  │                          │  │
│                                                          │  │  Comment (min 20 chars): │  │
│                                                          │  │  [_______________________│  │
│                                                          │  │   _______________________│  │
│                                                          │  │   ____________________] │  │
│                                                          │  │  Character count: 0/20   │  │
│                                                          │  │                          │  │
│                                                          │  │  Escalate to supervisor: │  │
│                                                          │  │  [ ] Notify Priya Sharma  │  │
│                                                          │  │                          │  │
│                                                          │  │  [Cancel]  [Submit Ack ▶]│  │
│                                                          │  └──────────────────────────┘  │
│                                                          │                                 │
│  [Load older alerts ▼]                                   │  Alert History: [View Log ▶]   │
└──────────────────────────────────────────────────────────┴──────────────────────────────────┤
│  STATUS: 2 alerts require attention · Last system check: 09:42:17                          │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Screen 3 Interaction Annotations

| Element | Interaction | Behaviour |
|---------|-------------|-----------|
| Alert card | Click anywhere | Right panel loads Alert Detail for clicked alert; card gets active highlight border |
| [Ack ▶] button | Click | Right panel jumps to Acknowledgement section and focuses first radio button |
| Priority summary boxes | Click (e.g., P2) | Feed filters to show only P2 alerts; filter bar updates to reflect selection |
| Action radio buttons | Select | Updates form state; "Escalate to supervisor" field shows/hides based on "Escalating" selection |
| Comment field | Type | Character counter updates live; [Submit Ack ▶] button enables at ≥20 chars |
| [Submit Ack ▶] | Click (enabled) | Confirmation animation; alert card status badge changes: NEW → ACKNOWLEDGED; alert moves to History tab |
| [Submit Ack ▶] | Click (disabled) | Shake animation + inline error: "Comment must be at least 20 characters" |
| [( ) History] tab | Click | Feed switches to past 30 days of all alerts; Audit Log tab shows compliance view |
| P1 alert (if active) | Auto-render | Full-width red banner across top of screen with pulse animation 1Hz for 10s; alarm audio plays once |
| [Configure Alerts ▶] | Click | Navigates to Settings > Alert Threshold Configuration |
| Alert feed | Scroll | Infinite scroll; skeleton rows appear during load |
| Alert card NEW badge | Time-based | Disappears after alert is viewed (card opened in right panel) |

**3-Tier Self-Review:**
- ✅ Tier 1: Alert summary count by priority — immediate status at top of screen
- ✅ Tier 2: Alert feed with context — visible on screen; right panel for detail
- ✅ Tier 3: Full audit log and breach history — behind History / Audit Log tabs

---

# SCREEN 4 — SETTINGS / USER PREFERENCES
**Frame:** 1440 × 900px

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ [RiskLens]  [Dashboard]  [Risk Analytics ▼]  [⚡ Alerts (2)]  [Reports ▼]  [⚙ Settings]   │
│                                                               [🔔] [Role: Sr.PM ▼] [👤 PS] │
│ ─────────────────────────────────────────────────────────────────────────────────────────── │
│ BREADCRUMB:  Dashboard > Settings                                                           │
├────────────────────────┬────────────────────────────────────────────────────────────────────┤
│  SETTINGS NAV          │  SETTINGS CONTENT PANEL                                           │
│  (left sidebar)        │                                                                    │
│                        │  ═══ USER PREFERENCES ════════════════════════════════════════════│
│  [●] User Preferences  │                                                                    │
│  [ ] Dashboard Layout  │  DISPLAY                                                          │
│  [ ] Alert Thresholds  │  ┌───────────────────────────────────────────────────────────┐   │
│  [ ] Notifications     │  │  Default Time Period    [1 Month ▼]                        │   │
│  [ ] Role & Access     │  │  Locale / Region        [India (₹, INR) ▼]                 │   │
│  [ ] Data Sources      │  │  P&L Colour Convention  (●) West (Green=gain, Red=loss)    │   │
│  ─────────────────────  │  │                         ( ) East (Red=gain, Green=loss)    │   │
│  [Admin Only]          │  │  Number Format          (●) 1,234,567  ( ) 12,34,567       │   │
│  [ ] User Management   │  │  Dark Mode              [OFF ●────────── ON ]              │   │
│  [ ] System Config     │  └───────────────────────────────────────────────────────────┘   │
│  [ ] Audit Settings    │                                                                    │
│                        │  DASHBOARD LAYOUT                                                 │
│  ─────────────────────  │  ┌───────────────────────────────────────────────────────────┐   │
│  [Save All Changes]    │  │  Default View           [Senior PM — Max Density ▼]        │   │
│  [Reset to Defaults]   │  │  Default Widget Set     [Custom Layout ▼]                  │   │
│                        │  │  Auto-save Layout       [ON ●────────── OFF]               │   │
│                        │  │  Startup Screen         (●) Dashboard  ( ) Alerts  ( ) VaR │   │
│                        │  └───────────────────────────────────────────────────────────┘   │
│                        │                                                                    │
│                        │  ALERT THRESHOLD PREFERENCES                                      │
│                        │  ┌───────────────────────────────────────────────────────────┐   │
│                        │  │  P2 Alert: VaR near limit                                 │   │
│                        │  │  Trigger at  [80% ▼]  of limit   (currently: 80%)         │   │
│                        │  │                                                             │   │
│                        │  │  P3 Alert: Correlation shift                               │   │
│                        │  │  Trigger at  [______] σ shift from 30-day rolling avg     │   │
│                        │  │                                                             │   │
│                        │  │  Note: P1 thresholds set by Risk Manager only             │   │
│                        │  └───────────────────────────────────────────────────────────┘   │
│                        │                                                                    │
│                        │  NOTIFICATION PREFERENCES                                        │
│                        │  ┌───────────────────────────────────────────────────────────┐   │
│                        │  │        │ In-App │ Email │ Mobile Push │ Audio            │   │
│                        │  │  ───── │ ────── │ ───── │ ─────────── │ ─────            │   │
│                        │  │  P1    │  [✓]   │  [✓]  │    [✓]      │  [✓] Alarm      │   │
│                        │  │  P2    │  [✓]   │  [✓]  │    [✓]      │  [✓] Chime      │   │
│                        │  │  P3    │  [✓]   │  [ ]  │    [ ]      │  [ ] None       │   │
│                        │  │  P4    │  [✓]   │  [ ]  │    [ ]      │  [ ] None       │   │
│                        │  │                                                             │   │
│                        │  │  ⓘ Audio alerts for P3/P4 are disabled by default to     │   │
│                        │  │    prevent alert fatigue. P1/P2 audio cannot be disabled. │   │
│                        │  └───────────────────────────────────────────────────────────┘   │
│                        │                                                                    │
│                        │  KEYBOARD SHORTCUTS REFERENCE                                    │
│                        │  ┌───────────────────────────────────────────────────────────┐   │
│                        │  │  Ctrl+Shift+V  →  VaR Analysis Panel                      │   │
│                        │  │  Ctrl+Shift+G  →  Greeks Panel                            │   │
│                        │  │  Ctrl+Shift+A  →  Alert Centre                            │   │
│                        │  │  Ctrl+Shift+R  →  Reports                                 │   │
│                        │  │  Ctrl+/        →  Keyboard Shortcut Reference Overlay     │   │
│                        │  │  F6            →  Cycle major dashboard panels            │   │
│                        │  │  Escape        →  Close modal / dismiss tooltip           │   │
│                        │  └───────────────────────────────────────────────────────────┘   │
│                        │                                                                    │
│                        │                        [Cancel]  [Save Changes ▶]               │
└────────────────────────┴────────────────────────────────────────────────────────────────────┘
```

### Screen 4 Interaction Annotations

| Element | Interaction | Behaviour |
|---------|-------------|-----------|
| Left nav items | Click | Content panel updates to show selected settings section; URL updates (e.g., /settings/alerts); active nav item highlighted |
| Dark Mode toggle | Toggle | Immediate theme switch with 300ms ease transition; preference saved to server |
| P&L Colour Convention | Radio change | Toast notification: "Colour convention updated — red now indicates [gains/losses]" |
| Locale dropdown | Change | Number format preview updates live in the panel (e.g., "$1,234,567 → ₹1,23,45,678") |
| Alert threshold input | Blur | Inline validation — if value outside allowed range (50%–95%), inline error appears |
| Notification toggles | Click | P1/P2 audio cannot be unchecked — if attempted, tooltip: "P1/P2 audio alerts cannot be disabled" |
| [Save Changes ▶] | Click | Spinner on button → success toast "Settings saved" → button returns to default state |
| [Reset to Defaults] | Click | Confirmation modal: "This will reset all preferences. Are you sure?" [Cancel] [Confirm Reset] |
| Admin-only nav items | Hover (non-admin) | Tooltip: "Admin access required. Contact your Risk Manager." — item is disabled, not hidden |
| [Save All Changes] (sidebar) | Click | Saves all sections at once; same save flow as above |

**3-Tier Self-Review:**
- ✅ Tier 1: Left nav makes all settings categories immediately visible
- ✅ Tier 2: All key preferences visible in content panel without scroll (for most sections)
- ✅ Tier 3: Admin-only system config gated behind role permission

---

# CROSS-SCREEN PATTERNS & INTERACTION NOTES

## Global Interaction Behaviours

| Pattern | Specification |
|---------|---------------|
| **Loading state** | Skeleton screens (not spinners) for all panel content loads; skeleton matches exact layout of loaded content |
| **Error state** | Inline error cards with icon + message + retry action; never blank panels |
| **Data staleness** | Badge "⚠ Stale — last updated Xm ago" on any card if no update in 30s |
| **Scroll behaviour** | Primary nav is sticky; content area scrolls independently; no horizontal scroll |
| **Transitions** | Panel open/close: 300ms ease-out. Value changes: 300–500ms ease-out. No linear transitions. |
| **Toast notifications** | Bottom-right corner; max 3 visible simultaneously; auto-dismiss after 5s; can be manually dismissed |
| **Modal behaviour** | Overlay dims background to 60% opacity; focus trapped inside modal; Escape closes; scroll lock on body |
| **Focus indicators** | 2px solid outline + 2px offset on all focusable elements; never hidden; visible in both light and dark mode |
| **Keyboard tab order** | Top nav → Breadcrumb → Control bar → Primary content → Secondary content → Status bar |
| **Responsive resize** | Panels can be resized horizontally via drag handle (⟷); minimum width enforced per panel |

## Navigation Flow Map

```
  Login
    │
    ▼
  Dashboard Home ──────────────────────────────────────────┐
    │                                                       │
    ├──── [Risk Analytics ▼] ──── VaR Analysis Panel       │
    │           │                      │                   │
    │           │               [Drill to Positions]       │
    │           │                      ▼                   │
    │           │               Position Detail (Tier 3)   │
    │           │                                          │
    │           ├──── Greeks Display                       │
    │           ├──── Drawdown Analysis                    │
    │           └──── Correlation Matrix                   │
    │                                                      │
    ├──── [⚡ Alerts] ──── Alert Centre ──── Alert Detail   │
    │                           │                          │
    │                    [History/Audit Log]               │
    │                                                      │
    ├──── [Reports ▼] ──── Report Templates ──── Export   │
    │          │                                           │
    │          └──── Historical Analytics                  │
    │                                                      │
    └──── [⚙ Settings] ──── User Prefs / Admin  ──────────┘
```

---

## Commit Note
> **Day 3: Desktop wireframes complete — 4 screens (Dashboard Home, VaR Analysis, Alert Centre, Settings) at 1440px with interaction annotations. Error log draft updated.**

---

**Phase 0.4 Complete ✅**
*Upload `Wireframes_Desktop_v1.md` before proceeding to Phase 0.5 — Presentation Deck.*
