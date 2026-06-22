# mockup-shell-b.md

**Shell B — Mockup / Wireframe Version**
Layout con zona de icon rail representada como placeholder de texto. Sin UI real en sidebar.

---

## When to Use

- Cuando generas un mockup o wireframe del main content
- Para ahorrar tokens: el agente NO genera UI en el icon rail
- Para mantener el foco exclusivamente en `<main>`
- Ideal para primeras iteraciones, flujos, validación de layout

---

## Unbreakable Law

> **El agente genera UI SOLO dentro de `<main>`.**
> La zona del icon rail es un placeholder estático. No generes componentes, iconos ni lógica en ella.

---

## Layout Structure

```
┌──────────┬────────────────────────────────────────────┐
│          │                                            │
│ [ICON    │                                            │
│  RAIL    │           MAIN CONTENT                     │
│  — PH]   │           <main>                           │
│          │      ← GENERATE UI HERE                    │
│          │                                            │
└──────────┴────────────────────────────────────────────┘
```

No header placeholder. Solo icon rail + main content.

---

## Placeholder Zones (No UI Generated)

### Icon Rail Placeholder
- Width: `68px`
- Height: `100vh`
- Background: `#f4f4f5` (light gray)
- Border right: `1px solid #e5e7eb`
- Content: centered vertical text — `"Nav"` — `12px Regular #a1a1aa`
- No icons, no nav items, no interactivity

---

## Main Content `<main>` — Generate Here

Zona activa. Toda la UI se genera aquí.

**Background:** `#fafafa`
**Surface shadow:** `0px 6px 14px 0px rgba(46, 33, 74, 0.08)`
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

**Specs:** Same as `app-shell-b.md` — apply all tokens, components, and spacing rules from that file.

---

## Implementation Notes

- Icon rail placeholder: plain `<div>` with background color + centered "Nav" text
- No JavaScript, no event handlers on placeholder zone
- Placeholder text color: `#a1a1aa` (zinc-400)
- Main content: full interactive UI as specified

---

**Version:** v1.0.0
**Shell:** B (Single Icon Rail — Mockup/Wireframe)
**Last Updated:** 2026-06-17
