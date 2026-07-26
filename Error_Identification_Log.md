# Error Identification Log
## RiskLens Technologies — ZeTheta Brief (Training Material Sections A1–A8)
**Prepared by:** AI Design Execution Agent  
**Phase:** Module 0.1 — Foundation Work  
**Date:** 2026-07-24  
**Status:** ✅ Complete — 13/13 errors identified

---

> This document identifies all **13 deliberate errors** embedded in the ZeTheta training material (Sections A1–A8). Each entry includes the section reference, the exact erroneous claim, why it is incorrect, and the authoritative correction with citations.

---

## Error #1 — Nielsen's Usability Heuristics Count

| Field | Detail |
|-------|--------|
| **Section** | A1.1 — Dashboard UI Foundations |
| **Erroneous Claim** | "Nielsen's **8** heuristics for interface design" |
| **Why It's Wrong** | Jakob Nielsen published his set of usability heuristics in 1994, and the complete, authoritative set contains **10 heuristics**, not 8. Citing only 8 omits two critical principles: *Error prevention* and *Help and documentation*, leading to incomplete heuristic evaluations. |
| **Correct Information** | Jakob Nielsen's **10 Usability Heuristics for User Interface Design** (1994): 1) Visibility of system status, 2) Match between system and real world, 3) User control and freedom, 4) Consistency and standards, 5) Error prevention, 6) Recognition rather than recall, 7) Flexibility and efficiency of use, 8) Aesthetic and minimalist design, 9) Help users recognize, diagnose, and recover from errors, 10) Help and documentation. |
| **Source** | Nielsen, J. (1994). *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/ |

---

## Error #2 — Fitts's Law Publication Year

| Field | Detail |
|-------|--------|
| **Section** | A1.2 — 5 Key Design Principles |
| **Erroneous Claim** | "Fitts's Law (**1964**) predicts movement time to a target" |
| **Why It's Wrong** | The publication year is incorrect by a decade. Fitts published his seminal paper in **1954** in the *Journal of Experimental Psychology*, establishing the mathematical model for human motor performance. 1964 is a commonly cited misdate. |
| **Correct Information** | Paul M. Fitts published *"The information capacity of the human motor system in controlling the amplitude of movement"* in **1954**. The law states: MT = a + b × log₂(2D/W). |
| **Source** | Fitts, P. M. (1954). The information capacity of the human motor system in controlling the amplitude of movement. *Journal of Experimental Psychology*, 47(6), 381–391. https://doi.org/10.1037/h0055392 |

---

## Error #3 — VaR and Coherent Risk Measures

| Field | Detail |
|-------|--------|
| **Section** | A1.3 — Financial Risk Metrics Primer |
| **Erroneous Claim** | "VaR satisfies sub-additivity and is therefore a coherent risk measure" |
| **Why It's Wrong** | Value at Risk (VaR) is **not** a coherent risk measure because it fails the sub-additivity axiom — a portfolio's VaR can exceed the sum of its constituents' VaRs, violating the principle that diversification reduces risk. Artzner et al. (1999) formally proved this. Only **CVaR (Conditional Value at Risk / Expected Shortfall)** satisfies all four coherence axioms. |
| **Correct Information** | VaR fails sub-additivity and is **not coherent**. CVaR (Expected Shortfall, ES) is coherent — it measures the expected loss given that loss exceeds VaR. Basel III/IV and FRTB have shifted to ES for this reason. |
| **Source** | Artzner, P., Delbaen, F., Eber, J.-M., & Heath, D. (1999). Coherent Measures of Risk. *Mathematical Finance*, 9(3), 203–228. https://doi.org/10.1111/1467-9965.00068 |

---

## Error #4 — Sharpe Ratio Annualization via √T

| Field | Detail |
|-------|--------|
| **Section** | A1.3 — Financial Risk Metrics Primer |
| **Erroneous Claim** | "Multiply the Sharpe Ratio directly by √T to annualize it" |
| **Why It's Wrong** | The √T scaling rule applies to **volatility (standard deviation)**, not directly to the Sharpe Ratio as one step. Correct annualization scales the excess return by T and the volatility by √T separately. Applying √T directly to the ratio holds only under i.i.d. return assumptions (which rarely hold in finance). |
| **Correct Information** | **Annualized Sharpe = (Mean Periodic Excess Return × T) / (Periodic Std Dev × √T)**, simplifying to **(Mean Periodic Excess Return / Periodic Std Dev) × √T** only when returns are i.i.d. Numerator and denominator must be scaled independently. T = 252 (daily), 52 (weekly), 12 (monthly). |
| **Source** | Lo, A. W. (2002). The Statistics of Sharpe Ratios. *Financial Analysts Journal*, 58(4), 36–52. https://doi.org/10.2469/faj.v58.n4.2453 |

---

## Error #5 — Colour Palette for Correlation Heat Maps

| Field | Detail |
|-------|--------|
| **Section** | A2.2 — Chart Type Selection & Color Theory |
| **Erroneous Claim** | "Use a **categorical** colour palette for correlation heat maps" |
| **Why It's Wrong** | A categorical palette assigns arbitrary distinct colours to unordered categories. Correlation values range from −1 to +1 — a continuous, bidirectional, ordered scale with a meaningful zero centre. A categorical palette would imply values are discrete/unordered and destroy directional encoding. |
| **Correct Information** | Correlation heat maps require a **diverging colour gradient** (e.g., RdBu: red–white–blue) centred at zero. Viewers immediately distinguish positive from negative correlations, with saturation/lightness encoding magnitude. |
| **Source** | Brewer, C. A. (2003). A transition in improving maps: The ColorBrewer example. *Cartography and Geographic Information Science*, 30(2), 159–162. https://colorbrewer2.org/#type=diverging |

---

## Error #6 — WCAG 2.1 AA Minimum Body Text Size

| Field | Detail |
|-------|--------|
| **Section** | A2.5 — WCAG 2.1 Accessibility Guidelines |
| **Erroneous Claim** | "WCAG 2.1 AA requires a minimum body text size of **14px**" |
| **Why It's Wrong** | WCAG 2.1 does not mandate a minimum pixel size for body text. SC 1.4.4 (Resize Text) requires text be resizable to 200% without loss of functionality. The 14px reference in WCAG 1.4.3 identifies where "large text" contrast threshold (3:1) applies (14px bold or 18px regular), not a universal body text floor. |
| **Correct Information** | WCAG 2.1 AA specifies **no minimum pixel size** for body text. The practical industry minimum for dashboard body/axis text is **12px**. Footnotes/axis labels commonly use 10–12px. |
| **Source** | W3C. (2018). *WCAG 2.1 SC 1.4.3 Contrast (Minimum)*. https://www.w3.org/TR/WCAG21/#contrast-minimum |

---

## Error #7 — Base Grid Size

| Field | Detail |
|-------|--------|
| **Section** | A3.4 — Design System Architecture |
| **Erroneous Claim** | "Use a **6px** base grid for spacing consistency" |
| **Why It's Wrong** | A 6px base grid is non-standard and not adopted by any major design system. It produces awkward spacing values (6, 12, 18, 24, 30px) that don't align with common viewport dimensions or touch target requirements. |
| **Correct Information** | The industry-standard base grid is **8px**, per Material Design 3 (Google) and Apple HIG. Standard spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px (with 4px micro-unit for tight contexts). |
| **Source** | Google. (2021). *Material Design 3 — Spacing*. https://m3.material.io/foundations/layout/understanding-layout/spacing · Apple. (2023). *HIG — Layout*. https://developer.apple.com/design/human-interface-guidelines/layout |

---

## Error #8 — CSS `transform: scale()` for Mobile

| Field | Detail |
|-------|--------|
| **Section** | A4.3 — Breakpoint Strategy |
| **Erroneous Claim** | "Use CSS `transform: scale()` to shrink the desktop layout into a miniature version for mobile" |
| **Why It's Wrong** | This is an **explicitly condemned anti-pattern**: (1) hit targets remain desktop-sized internally despite visual shrinkage, breaking touch usability; (2) produces illegible microscopic text; (3) breaks WCAG 1.4.4 (zoom/resize); (4) breaks fixed positioning and scrolling; (5) defeats the entire purpose of responsive design. |
| **Correct Information** | Mobile layouts must be **genuinely adaptive** — separate layout logic, fluid grids, appropriately-sized touch targets (≥44×44px per WCAG 2.5.5), reduced density, and breakpoint-specific IA using CSS `@media` queries, Grid/Flexbox, `clamp()` for fluid typography. |
| **Source** | W3C. (2019). *CSS Transforms Module Level 2*. https://www.w3.org/TR/css-transforms-2/ |

---

## Error #9 — WCAG 1.4.11 Non-Text Contrast Ratio

| Field | Detail |
|-------|--------|
| **Section** | A5.3 — Accessible Color Strategy |
| **Erroneous Claim** | "WCAG 1.4.11 requires **4.5:1** contrast for adjacent non-text and data-series colours" |
| **Why It's Wrong** | 4.5:1 is the threshold for **normal-sized text** (WCAG 1.4.3). WCAG 1.4.11 (Non-text Contrast, Level AA) — which covers UI components, graphical objects, and data visualisation elements — requires only **3:1** minimum contrast. Applying the text standard to non-text elements is factually incorrect and overly restrictive. |
| **Correct Information** | **WCAG 1.4.11 (Non-text Contrast):** Minimum **3:1** for UI components and graphical objects. **WCAG 1.4.3 (Text Contrast):** 4.5:1 for normal text; 3:1 for large text (18px+ regular / 14px+ bold). |
| **Source** | W3C. (2018). *WCAG 2.1 SC 1.4.11 Non-text Contrast (Level AA)*. https://www.w3.org/TR/WCAG21/#non-text-contrast |

---

## Error #10 — Client-Side Cookie Role Storage

| Field | Detail |
|-------|--------|
| **Section** | A6.2 — Role-Based View Architecture |
| **Erroneous Claim** | "Store user role in a client-side cookie to control which dashboard view is displayed" |
| **Why It's Wrong** | Client-side cookies are **trivially editable** via browser DevTools or JavaScript. Any user can change `role=junior_analyst` to `role=cro` and access unauthorized views. This is OWASP A01:2021 — Broken Access Control. Duplicating 4 entire screen sets per role is also architecturally wasteful. |
| **Correct Information** | Role-based access must be enforced **server-side** — the server verifies role on every request and delivers only authorized content. In UI, implement via **component variants with role-based visibility props** (conditional rendering in a single component tree), not 4 duplicated screen designs. |
| **Source** | OWASP. (2021). *A01:2021 – Broken Access Control*. https://owasp.org/Top10/A01_2021-Broken_Access_Control/ |

---

## Error #11 — Alert Fatigue Mitigation Strategy

| Field | Detail |
|-------|--------|
| **Section** | A7.4 — Alert Fatigue Design |
| **Erroneous Claim** | "Default all alerts to P1 Critical and enable audio for all alert types to ensure none are ignored" |
| **Why It's Wrong** | Defaulting everything to P1 makes P1 meaningless — users habituate to constant critical alerts and miss genuine emergencies. Enabling audio for all alerts amplifies cognitive load and distraction. This is literally the definition of alert fatigue, not the solution to it. |
| **Correct Information** | Alert fatigue is prevented by **proper severity classification** using a tiered model (P1–P4): only genuine rule-breaking events trigger P1 (full-width banner + audio alarm + mandatory ack); lower-priority events use non-disruptive indicators; audio reserved for P1/P2 only; regular threshold review to calibrate correctly. |
| **Source** | Cvach, M. (2012). Monitor alarm fatigue: An integrative review. *Biomedical Instrumentation & Technology*, 46(4), 268–277. · Google SRE. (2019). *Alerting on SLOs*. https://sre.google/workbook/alerting-on-slos/ |

---

## Error #12 — Usability Test Task Design

| Field | Detail |
|-------|--------|
| **Section** | A8.2 — Usability Testing Methodologies |
| **Erroneous Claim** | "Write usability test tasks as direct, specific instructions (e.g., 'Click the VaR button in the top-left corner')" |
| **Why It's Wrong** | Directive/leading tasks introduce **facilitator bias** — they tell the participant exactly where to look and what to click, eliminating the diagnostic value of the test. You learn nothing about whether users can independently discover features, understand nomenclature, or complete tasks autonomously. |
| **Correct Information** | Tasks must be **open-ended and scenario-based**, framed as realistic user goals without revealing interaction paths. Example: *"You've received a market alert. Find the current VaR for the equity portfolio."* This tests wayfinding, label comprehension, and mental model alignment. |
| **Source** | Nielsen, J. (2014). *Turn User Goals into Task Scenarios for Usability Testing*. NNGroup. https://www.nngroup.com/articles/task-scenarios-usability-testing/ |

---

## Error #13 — System Usability Scale (SUS) Specification

| Field | Detail |
|-------|--------|
| **Section** | A8.4 — Simulated Session Requirements |
| **Erroneous Claim** | "Use SUS: 15 questions on a 7-point Likert scale, score 0–100, developed by Jeff Rubin in 1996" |
| **Why It's Wrong** | Every factual detail is incorrect: (a) SUS has **10 questions**, not 15; (b) uses a **5-point Likert scale**, not 7-point; (c) was created by **John Brooke**, not Jeff Rubin; (d) developed in **1986** at **Digital Equipment Corporation (DEC)**, not 1996. Jeff Rubin authored *Handbook of Usability Testing* (1994) — an entirely different work. |
| **Correct Information** | **SUS:** 10 questions · 5-point Likert (1–5) · Score 0–100 · Created by **John Brooke** in **1986** at **DEC**. Scoring: odd items score−1; even items 5−score; sum × 2.5. Benchmarks: <51 = Poor, 68 = Industry Average, >80 = Excellent. |
| **Source** | Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In *Usability Evaluation in Industry* (pp. 189–194). Taylor and Francis. · Bangor, A. et al. (2009). Determining what individual SUS scores mean. *Journal of Usability Studies*, 4(3), 114–123. |

---

## Summary Table — All 13 Errors

| # | Section | Error Type | Key Correction |
|---|---------|------------|----------------|
| 1 | A1.1 | Factual count | Heuristics = **10**, not 8 |
| 2 | A1.2 | Factual date | Fitts's Law = **1954**, not 1964 |
| 3 | A1.3 | Risk theory | VaR is **not** coherent; CVaR is |
| 4 | A1.3 | Statistics | √T scales **volatility**, not the full ratio |
| 5 | A2.2 | Data viz | Correlation heatmaps need **diverging** palette |
| 6 | A2.5 | WCAG | Body text minimum = **12px** (no AA pixel floor) |
| 7 | A3.4 | Design system | Base grid = **8px**, not 6px |
| 8 | A4.3 | CSS | `transform: scale()` is a **condemned anti-pattern** |
| 9 | A5.3 | WCAG | Non-text contrast = **3:1**, not 4.5:1 |
| 10 | A6.2 | Security | Role storage must be **server-side**, not client cookies |
| 11 | A7.4 | UX ops | Fatigue fixed by **severity classification**, not P1 defaults |
| 12 | A8.2 | Research methods | Tasks must be **scenario-based**, not directive |
| 13 | A8.4 | Factual (all 4 wrong) | SUS = 10Q / 5-pt Likert / **John Brooke** / **1986** / DEC |

---

**Phase 0.1 Complete ✅**  
*Upload `Error_Identification_Log.md` before proceeding to Phase 0.2 — Competitive Audit Report.*
