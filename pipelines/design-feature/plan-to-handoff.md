# plan-to-handoff

**Pipeline:** `design-feature` — Step 2 of 2
**Flow:** Plan → Figma Canvas

This pipeline takes a completed design plan + user flows and produces a structured Figma canvas plan ready for execution.

---

## When to Run This Pipeline

- Output of `discovery-to-plan` is ready (plan + flows)
- OR user has a written FRD (with User Stories + Acceptance Criteria) and is ready to organize Figma
- Goal is to produce the Figma canvas blueprint before opening Figma

---

## Agents Involved

| Order | Agent | Role |
|-------|-------|------|
| 1 | `define-handoff` | Translate FRD into Figma canvas plan (rows, blocks, screens) |
| Future | `design-handoff` | Execute the plan directly in Figma *(pending — Figma connector required)* |

---

## Pipeline Steps

### Step 1 — Verify Inputs
**Orchestrator action:** `product-designer` checks what's available.

Required:
- FRD with User Stories (HDU) + Acceptance Criteria

Optional but valuable:
- Output of `define-user-flows` (informs screen sequence)
- Output of `plan-design` (informs copy and layout decisions)
- Screenshots of existing UI

If FRD is missing, help the user build it from the flows output or prompt them to write it before invoking `define-handoff`.

### Step 2 — Figma Canvas Plan (`define-handoff`)
**Agent:** `define-handoff`

What `define-handoff` produces:
1. One row per User Story (HDU), stacked vertically
2. Each row follows the interleaved pattern:
   `[ HDU ] → [ Criteria A ] → [ Screens A ] → [ Criteria B ] → [ Screens B ] → [ ⚠ TBD ]`
3. Naming convention: `01_`, `01.1_`, `S1`, `⚠ TBD`
4. Visual canvas summary (text-art schema of the full canvas)

**Exit condition:** User confirms the canvas structure is good (or adjusts groupings and confirms).

### Step 3 — Pipeline Handoff
**Orchestrator action:** `product-designer` closes this step.

Confirm what's ready:
```
Tenemos el plan de canvas listo:
✅ Filas por HDU
✅ Patrón intercalado: Criterio → Screens → Criterio → Screens
✅ Casos borde como Post-its
✅ Resumen visual del canvas

Próximos pasos:
→ Copiar el plan al canvas de Figma manualmente
→ Esperar a `design-handoff` (ejecutará el canvas en Figma — próximamente)
→ Si surgieron componentes nuevos, documentarlos con `define-figma-component-docs`
```

---

## Inputs → Outputs

```
INPUTS                              OUTPUTS
───────────────────────────────────────────────────────────
FRD (HDU + Criteria) ✅ required  →  Figma canvas plan (text)
define-user-flows output (opt.)   →  Interleaved rows per HDU
plan-design output (opt.)         →  Screen descriptions + canvas visual summary
Screenshots (opt.)
```

---

## Orchestrator Routing Rules

For `product-designer` to use when reading this pipeline:

| Signal | Action |
|--------|--------|
| User has FRD ready | Invoke `define-handoff` directly |
| User has flows but no FRD | Help user extract HDU + Criteria from flows first |
| User only has plan (no flows, no FRD) | Suggest writing FRD before invoking `define-handoff` |
| User mentions "armar el canvas", "organizar pantallas", "handoff" | Start this pipeline |
| Canvas structure needs iteration | Return to `define-handoff`, adjust groupings |
| New components surfaced during handoff | Route to `design-component` pipeline after this one |

---

## Full Feature Design Pipeline (Both Steps)

```
STEP 1 — discovery-to-plan
  ┌────────────────────────────────────────────────────┐
  │ Context/Screenshots/Notes                          │
  │         ↓                                          │
  │   plan-design (layout + copy + hierarchy)          │
  │         ↓                                          │
  │   define-user-flows (Breadboarding flows)          │
  └────────────────────────────────────────────────────┘
                        ↓
              [FRD written here]
                        ↓
STEP 2 — plan-to-handoff
  ┌────────────────────────────────────────────────────┐
  │ FRD (HDU + Criteria)                               │
  │         ↓                                          │
  │   define-handoff (Figma canvas plan)               │
  │         ↓                                          │
  │   [Human executes in Figma]                        │
  │   [Future: design-handoff executes in Figma]       │
  └────────────────────────────────────────────────────┘
```

---

## Failure Modes & Recovery

| Problem | Recovery |
|---------|----------|
| FRD is missing | Help user extract HDU + Criteria from flows, or ask them to write the FRD first |
| FRD has Criteria but no User Stories | Ask user to write the HDU format before generating |
| Canvas groupings don't feel right | Restart `define-handoff` with different grouping strategy |
| User wants to skip to Figma immediately | Acknowledge, note risks (no structured plan), proceed only if user insists |
| New component needed mid-pipeline | Pause, surface the gap, resolve before continuing |

---

**Version:** v1.0.0
**Pipeline:** design-feature / Step 2
**System:** NEW (atom-product-design)
**Last Updated:** 2026-06-18
