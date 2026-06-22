# design-patterns.md

Recurring UI patterns for the NEW design system. Reference before designing any component or feature.

---

## Page Layout

**Standard flow (vertical):**
```
Page Header
  ↓
Control Bar (Search / Filters / Actions)
  ↓
Main Content (Table / Cards / Form)
  ↓
Pagination / Footer
```

**Rules:**
- No border below Page Header
- Only ONE primary button per screen
- Default sort: most recent first
- Page titles: one line, no description below (title is self-explanatory)

---

## Page Header

- Title: `16px Bold` `#09090B`
- No subtitle unless critical context is needed
- Create button contains the noun: "Crear bot", "Crear lista" (not just "Crear")

---

## Control Bar

**Left side:** Search + Filters + Sort
**Right side:** Primary action button

**Search input:**
- Width: ~240px
- Placeholder: just the verb — "Buscar" (for now)
- Icon: magnifying glass, right-aligned

**Filter button:**
- Icon + "Filtros" + badge (active filter count, dark bg white text) + chevron

**Sort button:**
- Icon + "Ordenar" + chevron

---

## Tables

**Structure:**
- Fixed first column when table overflows horizontally
- Fixed last column (actions)
- Horizontal scroll for overflow (never truncate columns)

**Column groups:**
1. Primary column: checkbox/radio | image/icon | text (~300px, ellipsis + tooltip)
2. Important data: dates, states, types, associations
3. Numeric statistics: show `0` in gray (`#52525C`)
4. Actions: fixed at end, always visible

**Column rules:**
- States as filters or tabs, not as columns
- Max 2 tag columns (prefer 1 — use filters for the rest)
- Associations (e.g. channels): show min 3 logos + count badge
- Type: icon before name
- Tabs as pre-filters when rows come from same source table
- Date columns: F. Creación and F. Actualización (last modified)
  - Show only 1 if space is tight — prioritize most recent (last modified)
- "Huge content" option for columns that need full text visible

**Row specs:**
- Height: `40px`
- Border bottom: `0.5px solid #d4d4d8`
- Hover: `#f9f9fb`
- Padding: `px-16 py-8`
- Vertical alignment: center

**Header specs:**
- Height: `40px`
- Font: `12px Medium #18181b`
- Sticky (always visible on scroll)

**Pagination:**
- Shown at top AND bottom
- Height: `48px`
- Left: "Registros por página" + dropdown
- Center: "Página X de Y"
- Right: [First] [Prev] [Next] [Last] — `32x32px`, bordered, `8px` radius

---

## Bulk / Mass Actions

- Floating action bar appears when rows are selected
- Contains relevant batch operations
- Dismisses when selection is cleared

---

## Drawers

- Width: `450px` (fixed)
- Height: `100vh`
- Position: right side
- Used for: item detail, edit forms, filters
- Table does NOT adjust width — drawer overlays with z-index
- No horizontal scroll on table behind drawer

---

## Cards & Containers

- Clean borders, subtle shadows
- Padding: `24-32px`
- Clear hierarchy inside
- Hover: subtle background shift

---

## Forms

- Labels always above inputs
- Helper text below label (small, gray)
- Inline validation as user types
- Error messages below field
- Submit button: bottom right
- Inputs: small size (height ~32px in dialogs, ~40px standalone)

---

## Empty States

- Friendly icon (not generic)
- Brief explanation: what goes here
- Clear CTA: "Crear tu primer bot"
- Reassuring tone: "Todavía no hay nada aquí. Empieza creando uno."

---

## Status & Feedback

| State | Color | Use |
|-------|-------|-----|
| Success | `#22C55E` green | Task completed |
| Error | `#EF4444` red | Something broke |
| Warning | `#F59E0B` amber | Caution needed |
| Info | `#3B82F6` blue | Neutral context |

- All shown inline — not buried in alerts
- Toast notifications: top-right, auto-dismiss 3s

---

## Loading States

- Spinner with context text: "Cargando bots..."
- Progress bar if deterministic
- Skeleton screens: show the shape of the content
- Never: blank screen with no feedback

---

## Motion

| Event | Duration | Easing |
|-------|----------|--------|
| Hover | `150ms` | `ease-in-out` |
| State transition | `200ms` | `ease` |
| Modal / Drawer entry | `300ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

- Motion is graceful. Not jarring, not stuck.
- Never animate without purpose.

---

## Accessibility Baseline

- Color contrast: 4.5:1 minimum (WCAG 2.1 AA)
- Focus ring: always visible (`2px`, good contrast)
- Keyboard: Tab, Enter, Space, Escape work everywhere
- Labels: always associated with inputs
- ARIA: `role`, `aria-label`, `aria-describedby` where needed
- Screen reader: all content accessible

---

**Version:** v1.0.0
**System:** NEW
**Last Updated:** 2026-06-17
