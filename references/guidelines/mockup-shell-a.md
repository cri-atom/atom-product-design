# mockup-shell-a.md

**Shell A — Mockup / Wireframe Version**
Layout con zonas de shell representadas como placeholders de texto. Sin UI real en sidebars ni header.

---

## When to Use

- Cuando generas un mockup o wireframe del main content
- Para ahorrar tokens: el agente NO genera UI en las zonas de shell
- Para mantener el foco exclusivamente en `<main>`
- Ideal para primeras iteraciones, flujos, validación de layout

---

## Unbreakable Law

> **El agente genera UI SOLO dentro de `<main>`.**
> Las zonas de shell son placeholders estáticos. No generes componentes, lógica ni detalle en ellas.

---

## Layout Structure

```
┌─────────────────────────────────────────────────────┐
│              [ HEADER — Placeholder ]               │
├──────────┬──────────────┬───────────────────────────┤
│          │              │                           │
│ [PRIMARY │ [SECONDARY   │                           │
│  SIDEBAR │  SIDEBAR     │      MAIN CONTENT         │
│  — PH]   │  — PH]       │      <main>               │
│          │              │  ← GENERATE UI HERE       │
│          │              │                           │
└──────────┴──────────────┴───────────────────────────┘
```

---

## Placeholder Zones (No UI Generated)

### Header Placeholder
- Height: `60px`
- Background: `#f4f4f5` (light gray)
- Content: centered text — `"Header"` — `12px Regular #a1a1aa`
- No interactivity, no components

### Primary Sidebar Placeholder
- Width: `68px`
- Height: `100vh - 60px`
- Background: `#f4f4f5`
- Content: centered vertical text — `"Nav"` — `12px Regular #a1a1aa`
- No icons, no nav items, no interactivity

### Secondary Sidebar Placeholder
- Width: `~220px`
- Height: `100vh - 60px`
- Background: `#f9f9fb`
- Border right: `1px solid #e5e7eb`
- Content: centered text — `"Secondary panel"` — `12px Regular #a1a1aa`
- No interactivity

---

## Main Content `<main>` — Generate Here

Zona activa. Toda la UI se genera aquí.

**Background:** `#fafafa`
**Layout flow:**
```
Page Header
  ↓
Control Bar
  ↓
Main Content (Table / Cards / Form)
  ↓
Pagination Footer
```

**Specs:** Same as `app-shell-a.md` — apply all tokens, components, and spacing rules from that file.

---

## Implementation Notes

- Shell placeholders: plain `<div>` with background color + centered text
- No JavaScript, no event handlers on placeholder zones
- Placeholder text color: `#a1a1aa` (zinc-400)
- Main content: full interactive UI as specified

---

**Version:** v1.0.0
**Shell:** A (Double Sidebar — Mockup/Wireframe)
**Last Updated:** 2026-06-17
