# blurred-shell-a.md

**Shell A — Blurred Version**
Layout con sidebars y header renderizados con UI real pero difuminada. Da contexto espacial sin distraer del main content.

---

## When to Use

- Cuando quieres mostrar contexto del shell sin generarlo funcionalmente
- Para mockups más realistas que el wireframe pero más rápidos que el full UI
- Cuando el usuario necesita ver cómo se ve la feature dentro del contexto real de la app
- Ideal para presentaciones, demos, validación visual con stakeholders

---

## Unbreakable Law

> **El agente genera UI SOLO dentro de `<main>`.**
> Las zonas de shell se renderizan con UI simulada pero con `filter: blur(12px)` aplicado. No generes lógica, sub-componentes ni interactividad en ellas.

---

## Layout Structure

```
┌─────────────────────────────────────────────────────┐
│              [ HEADER — BLURRED ]                   │
├──────────┬──────────────┬───────────────────────────┤
│          │              │                           │
│ [PRIMARY │ [SECONDARY   │                           │
│  SIDEBAR │  SIDEBAR     │      MAIN CONTENT         │
│  BLURRED]│  BLURRED]    │      <main>               │
│          │              │  ← GENERATE UI HERE       │
│          │              │                           │
└──────────┴──────────────┴───────────────────────────┘
```

---

## Blurred Zones (Simulated UI, No Logic)

### Header — Blurred
- Height: `60px`
- Background: `#2d2d2d` (dark — simulating real header)
- Filter: `blur(4px)`
- Opacity: `0.8`
- Content: rough shapes suggesting logo, search bar, avatar — no real components
- No interactivity

### Primary Sidebar — Blurred
- Width: `68px`
- Height: `100vh - 60px`
- Background: `#ffffff`
- Border right: `1px solid #e5e7eb`
- Filter: `blur(12px)`
- Content: rough vertical shapes suggesting icon nav items — no real icons
- No interactivity

### Secondary Sidebar — Blurred
- Width: `~220px`
- Height: `100vh - 60px`
- Background: `#ffffff`
- Border right: `1px solid #e5e7eb`
- Filter: `blur(12px)`
- Content: rough shapes suggesting list items or sub-nav — no real components
- No interactivity

### Overlay Mask (Optional)
- Can add a subtle white gradient overlay on blurred zones to soften the transition to main content
- `background: linear-gradient(to right, transparent, rgba(255,255,255,0.3))`

---

## Main Content `<main>` — Generate Here

Zona activa. Toda la UI se genera aquí, completamente funcional y nítida.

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

## Implementation

```css
/* Blurred zones */
.shell-blurred {
  filter: blur(12px);
  pointer-events: none;
  user-select: none;
}

/* Header blur (softer) */
.header-blurred {
  filter: blur(4px);
  pointer-events: none;
}

/* Main content — sharp */
main {
  filter: none;
  z-index: 1;
}
```

---

## Visual Contrast Goal

The blurred shell should feel **present but receded** — the user's eye goes immediately to `<main>`. The blur creates depth without eliminating context.

- Shell: blurred, lower visual weight
- Main content: sharp, full contrast, immediate attention

---

**Version:** v1.0.0
**Shell:** A (Double Sidebar — Blurred)
**Last Updated:** 2026-06-17
