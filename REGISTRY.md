# Registry — atom-product-design

**Master index of all agents, pipelines, references, and assets.**

---

## Agents

### Active

| Name | Type | Purpose | Status |
|------|------|---------|--------|
| `product-designer.md` | Orchestrator | Route & supervise workflows | ✅ Active |
| `plan-design.md` | Specialist | Plan design/redesign | ✅ Active |
| `define-user-flows.md` | Specialist | Structure UX flows (Breadboarding) | ✅ Active |
| `define-handoff.md` | Specialist | Generate Figma canvas plan (text output) | ✅ Active |
| `define-figma-component-docs.md` | Specialist | Generate component documentation (text output, paste manually into Figma) | ✅ Active |

### Pending (Figma Connector Required)

| Name | Type | Purpose | Status |
|------|------|---------|--------|
| `design-handoff.md` | Specialist | Execute Figma canvas directly | 🔄 Pending |
| `design-figma-component.md` | Specialist | Create Figma components directly | 🔄 Pending |
| `design-figma-component-docs.md` | Specialist | Create component documentation directly in Figma | 🔄 Pending |

---

## Pipelines

### design-feature

```
discovery-to-plan.md
  ├─ Input: Feature context (new or existing)
  ├─ Process: Gather info → analyze → create plan
  └─ Output: Plan of action

plan-to-handoff.md
  ├─ Input: Plan from discovery-to-plan
  ├─ Process: Define flows → prepare handoff
  └─ Output: Figma action plan
```

### design-component

```
spec-to-figma.md
  ├─ Input: Component spec
  ├─ Process: Define structure → prepare for Figma
  └─ Output: Figma build plan

figma-to-docs.md
  ├─ Input: Figma component
  ├─ Process: Document structure, variants, usage
  └─ Output: Component documentation
```

---

## References

### Product (`references/product/`)

- `atomchat-product.md` — Product context, vision, features, users, cases
- `feat-*.md` — Individual feature context (expandable)

### Patterns (`references/patterns/`)

- `design-philosophy.md` — NEW system principles
- `design-patterns.md` — UI patterns, behavior
- `dialog-patterns.md` — Modal, drawer, dialog specs
- `*-patterns.md` — Additional pattern libraries

### Guidelines (`references/guidelines/`)

- `app-shell-a.md` — App shell architecture
- `mockup-shell-a.md` — Mockup structure
- `blurred-shell-a.md` — Blurred sidebar layout
- `*-shell-*.md` — Layout variants

### System Rules

- `anti-hallucination-rules.md` — Guardrails (colors, spacing, components)
- `accessibility-guidelines.md` — WCAG 2.1 AA rules

---

## Assets

### Design Tokens (`assets/design-tokens/`)

- `colors.js` — Color palette (primitive + semantic)
- `typography.js` — Font sizes, weights, line heights
- `spacing.js` — Spacing scale (4px baseline)
- `motion.js` — Animation timings
- `shadows.js` — Shadow system
- `radius.js` — Border radius values
- Additional token files as needed

### Component Specs (`assets/component-specs/`)

- `button.md` — Button variants, states, accessibility
- `input.md` — Input field specs
- `table.md` — Table structure and styling
- `*.md` — Additional component specs

### Guidelines (`assets/guidelines/`)

- `*.md` — Technical implementation guides
- `app-shell.md` — Sidebar, header, content area specs
- Additional technical documentation

---

## Quick Navigation

**Starting Points:**
- New to the skill? → `README.md`
- Technical details? → `SKILL.md`
- Current version? → `VERSION.md` (this file)

**For Designers:**
- Understand the system → `references/patterns/design-philosophy.md`
- Plan a design → Use `agents/product-designer.md` (orchestrator)
- Check guardrails → `references/anti-hallucination-rules.md`

**For Developers:**
- Implementation specs → `assets/component-specs/`
- Design tokens → `assets/design-tokens/`
- Technical guidelines → `assets/guidelines/`

**For Product Managers:**
- Product context → `references/product/atomchat-product.md`
- Feature details → `references/product/feat-*.md`
- Design philosophy → `references/patterns/design-philosophy.md`

---

**Registry Version:** v1.0.1  
**Skill:** atom-product-design  
**Last Updated:** 2026-06-18
