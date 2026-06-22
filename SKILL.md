---
name: atom-product-design
description: >
  AI agent framework for conversational, structured design workflows in AtomChat. It guides users through design thinking, user flow definition, and handoff preparation using Breadboarding and design system references.
metadata:
  author: cri.from.atomchat
  version: "3.0.0"
  tags: [ux, figma, handoff, design-system, FRD, HDU]
---

# atom-product-design — [SKILL.md](http://SKILL.md)

**Skill Name:** atom-product-design  
**Version:** v1.0.0  
**System:** NEW (Human-Centered, Progressive Disclosure)  
**Status:** Production Ready  
**License:** Proprietary (AtomChat)

---

## Overview

`atom-product-design` is an AI agent framework for conversational, structured design workflows in AtomChat. It guides users through design thinking, user flow definition, and handoff preparation using Breadboarding and design system references.

**Target User:** Product designers, PMs, stakeholders at AtomChat  
**Use Case:** Design new features, redesign existing features, define user flows, prepare Figma handoffs  
**Format:** Conversational agent framework with specialized sub-agents

---

## Architecture

### Agents (Orchestration Layer)

**Orchestrator:**

- `agents/product-designer.md` — Entrypoint. Routes to specialists. Monitors context.

**Specialists:**

- `agents/plan-design.md` — Plan design/redesign. Accepts new or existing features.
- `agents/define-user-flows.md` — Structure inputs into UX flows (Breadboarding).
- `agents/define-handoff.md` — Translate FRD to Figma action plan.
- `agents/define-figma-component-docs.md` — Generate component documentation as text output (paste manually into Figma).
- `agents/design-handoff.md` — Execute Figma handoff. *(Pending Figma connector)*
- `agents/design-figma-component.md` — Create Figma components. *(Pending Figma connector)*
- `agents/design-figma-component-docs.md` — Create component documentation directly in Figma. *(Pending Figma connector)*

### Pipelines (Workflow Layer)

**design-feature pipeline:**

- `pipelines/design-feature/discovery-to-plan.md` — Gather context → define plan
- `pipelines/design-feature/plan-to-handoff.md` — Plan → user flows → handoff

**design-component pipeline:**

- `pipelines/design-component/spec-to-figma.md` — Spec → Figma component
- `pipelines/design-component/figma-to-docs.md` — Figma component → documentation

### References (Knowledge Layer)

**Product Context:**

- `references/product/atomchat-product.md` — AtomChat product, vision, features, users
- `references/product/feat-*.md` — Individual feature context (expandable)

**Design Patterns:**

- `references/patterns/design-philosophy.md` — NEW system principles
- `references/patterns/design-patterns.md` — UI patterns, component behavior
- `references/patterns/dialog-patterns.md` — Modal/drawer/dialog specs
- `references/patterns/*-patterns.md` — Extensible pattern library

**Guidelines:**

- `references/guidelines/app-shell-a.md` — Shell architecture
- `references/guidelines/mockup-shell-a.md` — Mockup structure
- `references/guidelines/blurred-shell-a.md` — Blurred sidebar layout
- `references/guidelines/*-shell-*.md` — Layout variants

**System Rules:**

- `references/anti-hallucination-rules.md` — Guardrails (colors, spacing, components)
- `references/accessibility-guidelines.md` — WCAG 2.1 AA compliance

### Assets (Deliverables Layer)

**Design Tokens:**

- `assets/design-tokens/*.js` — Colors, typography, spacing, motion

**Component Specs:**

- `assets/component-specs/*.md` — Button, Input, Table, etc. specifications

**Guidelines:**

- `assets/guidelines/*.md` — Technical specs (app shell, measurements)

---

## System Principles (NEW)

✅ **Human-Centered**

- Non-technical users can understand
- Progressive disclosure (complexity on demand)
- Copy is clear, simple, friendly

✅ **Conversational**

- Agents ask questions, don't dictate
- Understand user context before acting
- Proactive, anticipatory guidance

✅ **Structured Workflows**

- Pipelines guide from concept → execution
- Clear inputs/outputs at each stage
- Accumulating context through pipeline

✅ **Guardrails**

- Anti-hallucination rules prevent invention
- Design system compliance enforced
- Accessibility built-in (WCAG 2.1 AA)

---

## Usage

### For Claude Desktop

1. Copy `atom-product-design/` to your Claude projects folder
2. In Claude, reference: `@atom-product-design`
3. Start a conversation: `"Help me design a feature to..."`

### For claude.ai

1. Use Claude Projects feature
2. Upload `atom-product-design/` folder
3. Reference agents as needed

### For Custom Integrations

Load agents via:

```
references/patterns/design-philosophy.md (context)
agents/product-designer.md (entrypoint)
agents/plan-design.md (planning)
agents/define-user-flows.md (flows)
agents/define-handoff.md (handoff)
```

---

## Key Workflows

### New Feature Design

```
user query 
  → product-designer (routes)
  → plan-design (plan)
  → define-user-flows (flows)
  → define-handoff (Figma prep)
  → (user creates in Figma)
```

### Component Documentation

```
user provides component (built in Figma)
  → product-designer (routes)
  → define-figma-component-docs (generates text output)
  → (user pastes documentation into Figma manually)
  → (future: design-figma-component-docs — builds docs in Figma directly)
```

---

## Data Format

**User Input:** Conversational, flexible

- "Design a modal to connect HubSpot"
- Screenshots, links, Slack threads
- FRD, notes, wireframes

**Agent Output:** Structured, markdown

- UX flows (Breadboarding: Places → Elements → Connections → Edge Cases)
- Figma action plans (HU → Criteria → Screens)
- Handoff guides (numbered, actionable steps)

---

## Limitations & Pending

**Current (v1.0.0):**

- ✅ Conversational planning and guidance
- ✅ User flow definition (Breadboarding)
- ✅ Figma handoff preparation
- ✅ Component documentation text output (paste manually into Figma)
- ✅ Design system references

**Pending (v1.1+ — Figma connector required):**

- 🔄 Direct Figma mockup execution (`design-handoff`)
- 🔄 Direct Figma component creation (`design-figma-component`)
- 🔄 Direct Figma component documentation (`design-figma-component-docs`)
- 🔄 Real-time design validation against tokens
- 🔄 Claude Code integration for interactive prototypes

---

## Integration Points

**References (Used by all agents):**

- `atomchat-product.md` — Context for decisions
- `design-philosophy.md` — Principles for validation
- `anti-hallucination-rules.md` — Guardrails for output

**External (Future):**

- Figma API — Component creation, variable binding
- Claude Code — Interactive HTML prototypes
- Atlassian — Feature context (Jira, Confluence)

---

## Maintenance & Extensions

### Adding a New Feature Context

```
references/product/feat-new-feature.md
├── Overview
├── User personas
├── Success criteria
├── Constraints
└── Links (Figma, Jira, etc.)
```

### Adding a New Pattern

```
references/patterns/new-pattern-pattern.md
├── Definition
├── When to use
├── Examples
├── Do's & don'ts
└── Accessibility notes
```

### Adding a New Layout Guideline

```
references/guidelines/new-shell-a.md
├── Architecture diagram
├── Measurements
├── Spacing rules
├── Component placement
└── Responsive behavior
```

---

## Support & Feedback

**Questions?**

- See `README.md` for quick start
- See individual agent files for workflow details
- Check `references/patterns/design-philosophy.md` for system principles

**Feedback:**

- File issues in AtomChat design system tracking
- Suggest new patterns or guidelines
- Report anti-hallucination rule violations

---

## Version History


| Version | Date       | Changes                                                                                                                                                                     |
| ------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| v1.0.1  | 2026-06-18 | Added `define-figma-component-docs` (active, text output). Clarified distinction from pending `design-figma-component-docs` (Figma connector). Updated agent status labels. |
| v1.0.0  | 2026-06-17 | Initial release. Agents, pipelines, references. Pending Figma connector.                                                                                                    |


---

## License

Proprietary — AtomChat Inc.  
Internal use only. Do not distribute.

---

**Skill:** atom-product-design  
**System:** NEW  
**Last Updated:** 2026-06-17