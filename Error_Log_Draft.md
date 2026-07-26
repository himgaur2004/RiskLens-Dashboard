# Error Log Draft
## RiskLens Technologies — Wireframe & Design Review Notes
**Phase:** Module 0.4 (companion to Wireframes_Desktop_v1.md)
**Date:** 2026-07-24
**Status:** Draft — to be updated throughout Modules 1–5

---

## PURPOSE

This log captures design decisions, open issues, and self-review notes raised during the wireframing process. Items are flagged for resolution before high-fidelity prototype production (Module 2).

---

## OPEN ISSUES

| ID | Screen | Issue | Severity | Status |
|----|--------|-------|----------|--------|
| EL-01 | Dashboard Home | Widget grid drop targets need clear visual indication during drag — ghost outline or highlighted drop zone | Medium | Open |
| EL-02 | Dashboard Home | Sparkline interaction area (hover target) may be too small at 60px min width — test with mouse and touch | High | Open |
| EL-03 | VaR Analysis | Chart method dropdown triggers recalculation — need to define exact loading state behaviour (skeleton vs. overlay) | Medium | Open |
| EL-04 | VaR Analysis | P&L Distribution histogram — confirm whether VaR marker is a vertical line (preferred) or shaded area | Low | Open |
| EL-05 | Alert Centre | Split-panel layout at exactly 1440px may be cramped — right panel 40% = 576px. Test with real acknowledgement form content | High | Open |
| EL-06 | Alert Centre | P1 alert banner should appear on ALL screens (not just Alert Centre) — global overlay component required | High | Open |
| EL-07 | Settings | "Admin Only" nav items: decide between hidden (cleaner) vs. disabled+tooltip (transparent) — current spec is disabled | Medium | Open |
| EL-08 | All screens | Define exact skeleton loader frame dimensions for each panel type (metric card, chart, table row) | Medium | Open |
| EL-09 | All screens | Confirm keyboard F6 panel cycling order: [Nav] → [Main Content] → [Right Panel] → [Alert Feed] → repeat | Low | Open |
| EL-10 | Dashboard | Role switcher in nav — should it change URL? Define if role context is session-only or persisted | High | Open |

---

## DESIGN DECISIONS MADE (wireframe stage)

| ID | Decision | Rationale |
|----|----------|-----------|
| DD-01 | Split-panel layout for Alert Centre (60/40) | Allows alert context AND acknowledgement form visible simultaneously — reduces cognitive load from panel switching |
| DD-02 | Glance layer metric cards always above fold | Supports Tier 1 <2s render requirement — critical KPIs must not require scroll |
| DD-03 | Right-side alert detail panel (slide-in) rather than modal | Preserves alert feed context; user can compare other alerts while viewing detail |
| DD-04 | Settings left sidebar navigation | Predictable settings architecture mirrors enterprise app conventions (Gmail, Slack, Linear) |
| DD-05 | Notification preference grid (priority × channel) | Clearest representation of matrix relationship; avoids repetitive form fields |
| DD-06 | P1/P2 audio cannot be disabled | Alert fatigue fix — severe events must always have audio. Softcoded in Settings. |
| DD-07 | Widget collapse (⊟) vs. remove (✕) distinction | Collapse preserves layout slot; remove frees space — distinct intents require distinct actions |
| DD-08 | Backtesting panel collapsed by default on VaR screen | Reduces initial cognitive load; Tier 3 content accessible on demand only |

---

## ERROR CORRECTIONS APPLIED IN WIREFRAMES

| Checklist Error | Where Applied |
|----------------|---------------|
| Error #8 (transform:scale anti-pattern) | Desktop wireframes use genuine 12-column grid layout — no mobile simulation of desktop |
| Error #11 (alert fatigue) | P3/P4 audio disabled by default in notification preferences; P1/P2 cannot be turned off |
| Error #9 (non-text contrast 3:1) | Noted for implementation — chart bars, focus indicators, and UI controls must meet 3:1 minimum |
| Error #10 (cookie role storage) | Role switcher annotated as "server-enforced" — component renders only role-permitted content |
| Error #12 (task design) | User flows (Phase 0.3) all written as scenario-based, open-ended tasks |

---

*This log will be updated continuously through Modules 1–5. Final version submitted with Accessibility Audit Report (Phase 4.1).*
