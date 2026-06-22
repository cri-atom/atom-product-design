# figma-to-docs

**Pipeline:** `design-component` — Step 2 of 2
**Flow:** Figma Component → Documentation

This pipeline takes a component built in Figma and produces structured documentation — either as text output for manual Figma pasting (`define-figma-component-docs`) or directly built in Figma (`design-figma-component-docs`, pending).

---

## When to Run This Pipeline

- A component exists in Figma (built manually or via `spec-to-figma`)
- The component needs documentation in the design system
- User asks: "documenta el componente X", "arma la docu de [componente]"
- A feature design surfaced a new component that now needs documenting

---

## Agents Involved

| Order | Agent | Role | Status |
|-------|-------|------|--------|
| 1 | `define-figma-component-docs` | Generate documentation structure as text (user pastes manually) | ✅ Active |
| Future | `design-figma-component-docs` | Create documentation directly in Figma | ⚠️ Pending |

---

## Pipeline Steps

### Step 1 — Intake Component Information
**Orchestrator action:** `product-designer` confirms the component is built and gathers its details.

Needed for documentation:
- Component name (exact Figma name)
- Anatomy (sub-elements)
- Sizes (names + count)
- States (all interaction states)
- Variants / props (exact Figma names)
- Special behaviors (positioning, animation, max-width, etc.)

If the component has a spec in `assets/component-specs/`, use it as the source of truth.

### Step 2 — Generate Documentation (`define-figma-component-docs`)
**Agent:** `define-figma-component-docs`

What `define-figma-component-docs` produces:
1. Correct structural pattern selected (A, B, C, or mix)
2. Section titles matching exact Figma frame names
3. Copy per section (1–2 sentences max, English, technical)
4. `{imagen: ...}` guidance per frame
5. Checklist: "Secciones a crear en Figma"

**Output:** Markdown in chat. User copies section by section into Figma frames manually.

**Exit condition:** User confirms the documentation structure is complete.

### Step 3 — Future: Execute in Figma (`design-figma-component-docs`) *(PENDING)*
**Agent:** `design-figma-component-docs` — *requires Figma connector*

What `design-figma-component-docs` will produce:
- Documentation page created directly in Figma
- All sections built as frames with correct copy
- Image placeholders inserted in the correct positions
- Linked to the component in the library

**Current state:** This step is pending. `define-figma-component-docs` (Step 2) covers the text output today. The designer pastes it into Figma manually.

### Step 4 — Pipeline Complete
**Orchestrator action:** `product-designer` confirms docs are in Figma.

```
Documentación lista:
✅ Estructura generada por define-figma-component-docs
✅ Pegada en Figma manualmente

El componente está documentado y listo para:
→ Publicar en la biblioteca de design system
→ Referenciar desde feature handoffs
→ Usarlo en pipelines de diseño de features
```

---

## Inputs → Outputs

```
INPUTS                               OUTPUTS
─────────────────────────────────────────────────────────────
Component in Figma (built)         →  Documentation text (define-figma-component-docs)
Component spec (opt.)              →  Paste-ready Markdown per section
Anatomy, sizes, states, variants   →  Image guidance per frame
                                   →  Checklist of Figma frames to create
```

---

## Full Component Design Pipeline (Both Steps)

```
STEP 1 — spec-to-figma                    STEP 2 — figma-to-docs
  ┌────────────────────────────┐             ┌────────────────────────────────────┐
  │ Component spec             │             │ Component in Figma (built)         │
  │         ↓                  │             │         ↓                          │
  │ design-figma-component     │   ──────→   │ define-figma-component-docs        │
  │ (build in Figma) ⚠️ PENDING│             │ (text output, paste to Figma) ✅   │
  │ [Manual in the meantime]   │             │ [Future: design-figma-component-   │
  └────────────────────────────┘             │  docs — builds docs in Figma ⚠️]   │
                                             └────────────────────────────────────┘
```

---

## Orchestrator Routing Rules

For `product-designer` to use when reading this pipeline:

| Signal | Action |
|--------|--------|
| User has component in Figma and wants docs | Start this pipeline |
| Component spec missing | Suggest user document the component in `assets/component-specs/` first |
| User wants text output (manual paste) | Invoke `define-figma-component-docs` |
| User wants Claude to build docs in Figma | Acknowledge pending status, use text output for now |
| Documentation done, component ready to ship | Confirm ready to publish to library |

---

## Failure Modes & Recovery

| Problem | Recovery |
|---------|----------|
| Component anatomy unclear | Ask user or reference `assets/component-specs/` |
| Variant/prop names don't match Figma | Ask user for exact Figma prop names before generating |
| Pattern chosen is wrong (A/B/C) | Review component structure, re-choose, regenerate |
| Copy too long (>2 sentences) | Cut ruthlessly — one sentence if title is self-explanatory |
| Missing image guidance | Add `{imagen: ...}` blocks before delivering — never leave frames without guidance |

---

**Version:** v1.0.0
**Pipeline:** design-component / Step 2
**System:** NEW (atom-product-design)
**Last Updated:** 2026-06-18
