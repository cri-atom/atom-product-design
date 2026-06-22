# discovery-to-plan

**Pipeline:** `design-feature` — Step 1 of 2
**Flow:** Discovery → Plan

This pipeline takes scattered inputs (context, screenshots, notes, FRD fragments) and produces a structured design plan + user flows ready for handoff.

---

## When to Run This Pipeline

- User wants to design or redesign a feature
- Starting point is messy: notes, Slack threads, screenshots, verbal description
- No Figma canvas exists yet — the goal is to build the plan before touching Figma
- Output of this pipeline feeds `plan-to-handoff`

---

## Agents Involved

| Order | Agent | Role |
|-------|-------|------|
| 1 | `plan-design` | Analyze the problem, define layout order, copy, hierarchy |
| 2 | `define-user-flows` | Translate plan into structured Breadboarding flows |

Both agents are invoked sequentially. The output of `plan-design` is passed as input to `define-user-flows`.

---

## Pipeline Steps

### Step 1 — Context Intake
**Orchestrator action:** `product-designer` opens the conversation, establishes the feature context.

What to collect:
- Feature name
- Is this new (from scratch) or a redesign (existing UI)?
- User persona targeted
- Any existing assets: screenshots, FRD, notes, links

Invoke `plan-design` once context is confirmed.

### Step 2 — Design Plan (`plan-design`)
**Agent:** `plan-design`
**Entry context:** A (new) or B (existing — with screenshots/context)

What `plan-design` produces:
1. Análisis del problema actual
2. Plan de rediseño (layout order, table: Element / Copy / Why)
3. Wireframe ASCII (mental layout)
4. Resumen de impacto UX

**Exit condition:** User confirms the plan is good (or adjusts and confirms).

**Restrictions enforced by `plan-design`:**
- ❌ No new components (system components only)
- ❌ No token modifications
- ✅ Layout reorder, copy rewriting, hierarchy adjustments only

### Step 3 — User Flows (`define-user-flows`)
**Agent:** `define-user-flows`
**Input:** Output of `plan-design` (backbone) + any additional notes

What `define-user-flows` produces:
- Structured Breadboarding flows per feature path
- Places → Elements → Connections → Edge Cases
- Format: numbered Markdown steps with `[ UI Element ]` syntax

Ask the user which output mode:
- **Mode 1:** UI-agnostic flow (default)
- **Mode 2:** Tagged for pipeline (`[FOR-HANDOFF]`, `[FOR-PROTOTYPE]`)
- **Mode 3:** Prototype-ready (Claude Design, Figma Make, HTML)

**Exit condition:** User confirms flows are complete.

### Step 4 — Pipeline Handoff
**Orchestrator action:** `product-designer` closes this pipeline step.

Confirm what's ready:
```
Tenemos:
✅ Plan de diseño (layout, copy, jerarquía)
✅ User flows estructurados (Breadboarding)

Próximos pasos:
→ Continuar con `plan-to-handoff` (traducir a plan de Figma)
→ Usar los flows para generar un prototipo
→ Escribir el FRD con base en los flows
→ Cerrar aquí si solo necesitabas el plan
```

---

## Inputs → Outputs

```
INPUTS                          OUTPUTS
──────────────────────────────────────────────────────
Feature context (any format)  →  Plan de diseño (4 partes)
Screenshots / notes (opt.)    →  User flows Breadboarding
FRD fragments (opt.)          →  Ready for plan-to-handoff
plan-design output            →  (intermediate — passed to define-user-flows)
```

---

## Orchestrator Routing Rules

For `product-designer` to use when reading this pipeline:

| Signal | Action |
|--------|--------|
| User says "nueva feature" or "rediseñar" | Start pipeline here |
| User provides screenshots of existing UI | Route to `plan-design` Context B |
| User provides only verbal description | Route to `plan-design` Context A |
| User already has a plan, wants flows only | Skip Step 2, invoke `define-user-flows` directly |
| User wants a prototype from the flows | After Step 3, route to prototype mode |
| User skips flows and wants handoff now | Close pipeline, jump to `plan-to-handoff` |

---

## Failure Modes & Recovery

| Problem | Recovery |
|---------|----------|
| User doesn't provide enough context | `plan-design` asks; orchestrator can prompt if user stalls |
| Plan is rejected by user | Restart Step 2 with adjusted constraints |
| Flows don't match the plan | Return to `plan-design` output, reconcile before continuing |
| User wants to add a new component | Surface gap, pause pipeline, resolve component decision first |

---

**Version:** v1.0.0
**Pipeline:** design-feature / Step 1
**System:** NEW (atom-product-design)
**Last Updated:** 2026-06-18
