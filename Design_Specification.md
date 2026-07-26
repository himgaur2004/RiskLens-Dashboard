# Design Handoff Specification
## RiskLens Technologies — Real-Time Risk Monitoring Dashboard
**Phase:** Module 5 Deliverable (Section B3.5)  
**Date:** 2026-07-25  
**Version:** 2.0  
**Status:** ✅ Complete  

---

## 1. Overview & Handoff Architecture

This specification document provides developer-ready design guidelines, design token mapping, component API contracts, responsive behavior rules, animation specs, and asset export manifests for the **RiskLens Design System**.

---

## 2. Design Token to CSS Variable Mapping

Design tokens are exported as JSON and directly consumed via CSS Custom Properties (`src/styles/tokens.css`):

### Color Tokens (Primitive → Semantic Mapping)
```json
{
  "color": {
    "primitive": {
      "navy": { "900": "#0A0E1A", "800": "#0F1629", "700": "#151E3A" },
      "teal": { "500": "#0FA968", "400": "#18C97E" },
      "crimson": { "500": "#DC143C", "400": "#EF4563" },
      "amber": { "400": "#F0B92E" },
      "blue": { "500": "#3B82F6", "400": "#60A5FA" }
    },
    "semantic": {
      "surface": {
        "base": "var(--color-primitive-navy-900)",
        "raised": "var(--color-primitive-navy-800)",
        "card": "rgba(21, 30, 58, 0.65)"
      },
      "pnl": {
        "positive": "var(--color-primitive-teal-400)",
        "negative": "var(--color-primitive-crimson-400)"
      },
      "alert": {
        "critical": "#EF4444",
        "high": "#F97316",
        "medium": "#EAB308",
        "low": "#6B7894"
      }
    }
  }
}
```

### Spacing Grid (8px Base System)
- `--space-1`: `4px` (0.25rem)
- `--space-2`: `8px` (0.50rem)
- `--space-3`: `12px` (0.75rem)
- `--space-4`: `16px` (1.00rem)
- `--space-6`: `24px` (1.50rem)
- `--space-8`: `32px` (2.00rem)

---

## 3. Component API Specifications (Selected Key Components)

### Component 1: `MetricCard` (Molecule)
- **Props:**
  - `title` (*string*, required): Metric title label.
  - `value` (*number | string*, required): Numerical metric value.
  - `format` (*'currency' | 'currency-m' | 'pct' | 'number'*, default `'number'`): Format type.
  - `status` (*'safe' | 'caution' | 'warning' | 'critical' | 'breach'*, default `'safe'`): Card risk status tint.
  - `sparklineData` (*number[]*, optional): Array of numbers for canvas sparkline rendering.
  - `liveValueKey` (*string*, optional): Data attribute key for real-time WebSocket data binding.
- **States:** Default, Hover (`translateY(-2px)` + glow border), Breach (`borderPulse` animation).
- **CSS Class:** `.metric-card.card-{status}`

### Component 2: `AlertCard` (Molecule)
- **Props:**
  - `id` (*string*, required): Unique alert identifier (e.g. `ALT-001`).
  - `priority` (*1 | 2 | 3 | 4*, required): Severity priority level.
  - `title` (*string*, required): Alert header text.
  - `desc` (*string*, required): Detailed trigger context.
  - `timestamp` (*ISO string*, required): Trigger timestamp.
  - `status` (*'active' | 'acknowledged'*, default `'active'`): Current lifecycle state.
- **Events:** `onClick(alertId)` → Opens alert detail panel or acknowledgement modal.
- **CSS Class:** `.alert-card.alert-p{priority}`

### Component 3: `DataTable` (Organism)
- **Props:**
  - `columns` (*ColumnDef[]*, required): Array of column header configs `{ key, label, numeric, sortable }`.
  - `data` (*object[]*, required): Rows data array.
  - `pagination` (*boolean*, default `true`): Enable pagination footer.
  - `pageSize` (*number*, default `10`): Rows per page.
- **Accessibility Attributes:** `role="grid"`, `aria-label`, `<th scope="col">`.

---

## 4. Animation & Transition Specifications

| Animation Name | CSS Property | Duration | Easing Curve | Trigger / Context |
|----------------|--------------|----------|--------------|-------------------|
| `fadeIn` | `opacity`, `transform` | `300ms` | `cubic-bezier(0, 0, 0.2, 1)` | Screen page transitions, modal enter |
| `slideInRight` | `transform`, `opacity` | `300ms` | `cubic-bezier(0, 0, 0.2, 1)` | Toast notification enter |
| `pulse` | `opacity` (1.0 ↔ 0.6) | `1000ms` | `ease-in-out infinite` | P1 alert badge / banner (stops after 10s) |
| `borderPulse` | `border-color`, `box-shadow` | `1000ms` | `ease-in-out infinite` | VaR limit breach metric card |
| `shimmer` | `background-position` | `1500ms` | `ease-in-out infinite` | Skeleton loading placeholder states |
| `gridDrift` | `background-position` | `20000ms` | `linear infinite` | Login screen background grid movement |

---

## 5. Responsive Breakpoint Rules (Adaptive IA)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      BREAKPOINT ADAPTATION STRATEGY                     │
├─────────────────────────────────────────────────────────────────────────┤
│  Desktop (≥1440px)                                                      │
│  • 12-column grid, persistent 240px sidebar, 56px topbar.               │
│  • Maximum data density: 8–12 simultaneous active widgets visible.      │
│  • Full multi-panel side-by-side analytics layout.                      │
├─────────────────────────────────────────────────────────────────────────┤
│  Tablet (768px – 1023px)                                                │
│  • 8-column grid, collapsible drawer sidebar (hamburger menu trigger).  │
│  • Medium density: 2-column KPI grid, tabbed view navigation.           │
│  • Touch target sizes enforced ≥44 × 44px.                              │
├─────────────────────────────────────────────────────────────────────────┤
│  Mobile (375px – 767px)                                                 │
│  • 4-column fluid grid, single-column stack layout.                     │
│  • Critical-only density: Tier 1 glance layer KPIs + top priority alerts│
│  • Genuine adaptive IA (NO transform: scale condemned anti-pattern).    │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Developer Asset Manifest

All UI icons are formatted as vector SVG and styled dynamically using CSS `currentColor`:
- `logo-mark.svg` (RiskLens icon)
- `icon-var-breach.svg` (P1 Critical alarm indicator)
- `icon-warning.svg` (P2 High warning triangle)
- `icon-info.svg` (P4 Information circle)
- `icon-trend-up.svg` / `icon-trend-down.svg` (P&L delta indicators)
