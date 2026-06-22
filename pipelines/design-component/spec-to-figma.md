# spec-to-figma

**Pipeline:** `design-component` — Step 1 of 2
**Flow:** Component Spec → Figma Component

This pipeline takes a component specification and produces a component built in Figma with correct props, design tokens, variants, and states.

> ⚠️ **STATUS: PENDING**
> The primary agent for this pipeline (`design-figma-component`) requires the Figma connector and has not yet been implemented. This document describes the intended pipeline for when the agent is ready.
> Currently, this step must be performed manually by the designer in Figma.

---

## When to Run This Pipeline

- A new component has been identified (during feature design, audit, or system expansion)
- A component spec exists in `assets/component-specs/` or has been written during a session
- The component needs to be built in Figma with proper variants, tokens, and states
- Output of this pipeline feeds `figma-to-docs`

---

## Agents Involved

| Order | Agent | Role | Status |
|-------|-------|------|--------|
| 1 | `design-figma-component` | Build component in Figma (props, tokens, variants, states) | ⚠️ Pending |

---

## Pipeline Steps

### Step 1 — Verify Component Spec
**Orchestrator action:** `product-designer` checks whether a spec exists.

Required:
- Component name
- Anatomy (sub-elements)
- Sizes
- States
- Variants / props (with exact Figma names)
- Design tokens to apply (colors, spacing, radius, typography)

If no spec exists, direct the user to write one in `assets/component-specs/` before building in Figma. A component built without a spec is hard to maintain.

### Step 2 — Build Component in Figma (`design-figma-component`) *(PENDING)*
**Agent:** `design-figma-component` — *requires Figma connector*

What `design-figma-component` will produce:
- Figma component with Auto Layout
- All variants as defined in the spec
- Design tokens bound (not hardcoded values)
- Interactive states (default, hover, pressed, focused, disabled, error)
- Proper naming convention (matches `assets/component-specs/`)
- Ready to publish to library

**Current workaround (manual):**
Until the agent is available, the designer builds the component manually in Figma following the spec and the design tokens in `assets/design-tokens/`.

### Step 3 — Pipeline Handoff
**Orchestrator action:** `product-designer` confirms the component is built.

```
Componente construido en Figma:
✅ Variants correctas
✅ Design tokens aplicados (no valores hardcodeados)
✅ Estados completos
✅ Naming convention correcta

Próximo paso:
→ Documentar el componente con `figma-to-docs`
```

---

## Inputs → Outputs

```
INPUTS                                OUTPUTS
──────────────────────────────────────────────────────────────
Component spec (anatomy, sizes,     →  Figma component (built)
states, variants, tokens)           →  Ready for design-component/figma-to-docs
```

---

## Orchestrator Routing Rules

For `product-designer` to use when reading this pipeline:

| Signal | Action |
|--------|--------|
| User wants a new component built | Check if spec exists first |
| No spec exists | Redirect to write spec in `assets/component-specs/` |
| Spec exists, Figma connector available | Invoke `design-figma-component` |
| Spec exists, no Figma connector | Acknowledge pending status, guide user to build manually |
| Component built, user wants docs | Continue to `figma-to-docs` |

---

## Failure Modes & Recovery

| Problem | Recovery |
|---------|----------|
| No component spec | Write spec first; building without one risks inconsistency |
| Tokens not applied (hardcoded values found) | Refactor component to use token references |
| Figma connector not available | Manual build with spec as guide |
| Naming doesn't match spec | Rename before publishing to library |

---

**Version:** v1.0.0
**Pipeline:** design-component / Step 1
**Status:** PENDING (requires `design-figma-component` agent + Figma connector)
**System:** NEW (atom-product-design)
**Last Updated:** 2026-06-18
