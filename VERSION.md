# Version History — atom-product-design

## v1.0.1

**Release Date:** 2026-06-18
**Status:** Production Ready

### Changes
- Added `define-figma-component-docs` agent (active) — generates component documentation as text output for manual paste into Figma
- Clarified distinction from `design-figma-component-docs` (pending Figma connector — creates documentation directly in Figma)
- Updated agent count from 7 to 8
- Updated agent status labels from "Pending Figma API" to "Pending Figma connector"

---

## v1.0.0 (Previous)

**Release Date:** 2026-06-17  
**Status:** Production Ready  
**System:** NEW (Human-Centered, Progressive Disclosure)

### Included

✅ **Agents (8 total)**

*Active (5):*
- product-designer (orchestrator)
- plan-design (planning)
- define-user-flows (Breadboarding)
- define-handoff (Figma canvas plan — text output)
- define-figma-component-docs (component docs — text output, paste manually into Figma)

*Pending Figma connector (3):*
- design-handoff (Figma execution — pending)
- design-figma-component (component creation — pending)
- design-figma-component-docs (component docs in Figma — pending)

✅ **Pipelines (2 total)**
- design-feature (discovery-to-plan, plan-to-handoff)
- design-component (spec-to-figma, figma-to-docs)

✅ **References (4 categories)**
- Product context (atomchat-product.md, feat-*.md)
- Design patterns (philosophy, patterns, dialog-patterns, etc.)
- Guidelines (shell variants, layouts)
- System rules (anti-hallucination, accessibility)

✅ **Assets (3 types)**
- Design tokens (colors, typography, spacing)
- Component specs (buttons, inputs, tables, etc.)
- Guidelines (technical specs)

### Known Limitations

- Figma connector agents pending (`design-handoff`, `design-figma-component`, `design-figma-component-docs`)
- Component documentation requires manual paste into Figma (`define-figma-component-docs` outputs text)
- No real-time design validation against tokens
- No Claude Code integration yet
- No Atlassian integration yet

### What's Next (v1.1+)

- 🔄 Figma API integration for component creation
- 🔄 Automatic component documentation
- 🔄 Real-time design system validation
- 🔄 Claude Code integration
- 🔄 Atlassian context integration

---

## Roadmap

| Version | Phase | Timeline | Focus |
|---------|-------|----------|-------|
| v1.0.0 | Initial | 2026-06 | Conversational planning, user flows, handoff prep |
| v1.1.0 | Figma | 2026-Q3 | Direct Figma component creation |
| v1.2.0 | Integration | 2026-Q4 | Atlassian, Claude Code, full automation |
| v2.0.0 | Scale | 2026-Q1 | Multi-feature management, analytics |

---

**Current Version:** v1.0.1  
**Skill:** atom-product-design  
**System:** NEW
