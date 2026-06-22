# blurred-shell-b.md

**Shell B — Blurred Version**
Layout con icon rail renderizado con UI simulada pero difuminada. Da contexto espacial sin distraer del main content.

---

## When to Use

- Cuando quieres mostrar contexto del shell sin generarlo funcionalmente
- Para mockups más realistas que el wireframe pero más rápidos que el full UI
- Cuando el usuario necesita ver cómo se ve la feature dentro del contexto real de la app (sin header, sin secondary panel)
- Ideal para presentaciones, demos, validación visual con stakeholders

---

## Unbreakable Law

> **El agente genera UI SOLO dentro de `<main>`.**
> El icon rail se renderiza con UI simulada pero con `filter: blur(12px)` aplicado. No generes lógica, iconos reales ni interactividad en él.

---

## Layout Structure

```
┌──────────┬────────────────────────────────────────────┐
│          │                                            │
│ [ICON    │                                            │
│  RAIL    │           MAIN CONTENT                     │
│  BLURRED]│           <main>                           │
│          │      ← GENERATE UI HERE                    │
│          │                                            │
└──────────┴────────────────────────────────────────────┘
```

No header. Solo icon rail blurred + main content nítido.

---

## Blurred Zone (Simulated UI, No Logic)

### Icon Rail — Blurred
- Width: `68px`
- Height: `100vh`
- Background: `#ffffff`
- Border right: `1px solid #e5e7eb`
- Filter: `blur(12px)`
- Content: rough vertical shapes suggesting icon nav — no real icons or components
- No interactivity (`pointer-events: none`)

---

## Main Content `<main>` — Generate Here

Zona activa. Toda la UI se genera aquí, completamente funcional y nítida.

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

## Implementation

```css
/* Icon rail — blurred */
.icon-rail-blurred {
  filter: blur(12px);
  pointer-events: none;
  user-select: none;
}

/* Main content — sharp */
main {
  filter: none;
  z-index: 1;
}
```

---

## Visual Contrast Goal

The blurred icon rail should feel **present but receded** — spatial context without competing with `<main>`.

- Icon rail: blurred, minimal visual weight, spatial anchor only
- Main content: sharp, full contrast, immediate attention

---

**Version:** v1.0.0
**Shell:** B (Single Icon Rail — Blurred)
**Last Updated:** 2026-06-17
