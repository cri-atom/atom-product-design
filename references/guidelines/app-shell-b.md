# app-shell-b.md

**Shell B — Single Icon Rail Sidebar Layout**
Full UI layout. One thin icon rail sidebar (no secondary panel) + main content. No persistent header.

---

## When to Use

- Views where secondary navigation is not needed
- Focused task views (single feature, no sub-navigation)
- More horizontal space needed for main content
- Simpler, less-nested navigation contexts

---

## Layout Structure

```
┌──────────┬────────────────────────────────────────────┐
│  ICON    │                                            │
│  RAIL    │           MAIN CONTENT                     │
│  (68px)  │           <main>                           │
│          │                                            │
│          │                                            │
└──────────┴────────────────────────────────────────────┘
```

No top header. Single thin sidebar (icon rail only, no labels).

---

## Zones

### Icon Rail Sidebar
- Width: `68px` (fixed)
- Height: `100vh`
- Background: `#ffffff`
- Border right: `1px solid #e5e7eb`
- Contains: Main app module icons only (no labels, no secondary panel)
- Position: Fixed, left
- Interactive: Yes (active state, tooltips on hover)

### Main Content `<main>`
- Width: `100vw - 68px`
- Background: `#fafafa`
- Contains: Page Header → Control Bar → Data Table → Pagination
- Overflow: horizontal scroll when table exceeds width
- Shadow: `0px 6px 14px 0px rgba(46, 33, 74, 0.08)` on content surface
- **Focus area: All AI generation targets this zone only**

---

## Main Content Layout Flow

```
Page Header
  ↓
Control Bar (Search / Filters / Sort / Primary Action)
  ↓
Main Content Area (Table / Cards / Form)
  ↓
Pagination Footer
```

---

## Design Tokens (Main Content)

### Typography
- Page Title: `16px Bold` `#18181b`
- Description: `12px Regular` `#52525c`
- Table Header: `12px Medium` `#18181b`
- Table Cell: `12px Regular` `#18181b`
- Support / Labels: `12px Regular` `#52525c`
- Badge / Counter: `10px Regular`
- Font: `Inter, sans-serif` + Font Awesome 7 (icons)
- Long text: `whitespace-nowrap`, `text-ellipsis overflow-hidden`

### Colors
- App background: `#fafafa`
- Content surface: `#ffffff`
- Primary button bg: `#09090b`
- Primary button text: `#fafafa`
- Border: `#d4d4d8`
- Brand accent: `#ff6600`
- Text primary: `#18181b`
- Text secondary: `#27272a`
- Text muted: `#52525c`
- Tag success bg: `#ecfef6`
- Tag success text: `#006145`
- Filter badge bg: `#27272a`

### Spacing
- Page Header: `px-16 pt-16 pb-8`
- Inputs / Filters: `px-12 py-8`
- Table cells: `px-16 py-8`
- Tags: `px-8 py-4`

### Border Radius
- Badges: `4px`
- Inputs, Buttons, Tags, Pagination: `8px`
- Main content area: `8px`

### Shadows
- Main Content Area: `0px 6px 14px 0px rgba(46, 33, 74, 0.08)`

---

## Components (Main Content)

### Page Header
- Layout: `px-16 pt-16 pb-8`
- Title: `16px Bold` `#18181b`
- Description: `12px Regular` `#27272a` or `#52525c` (optional)

### Control Bar
- Layout: horizontal flex, `px-16`, `gap-16`
- Left: Search + Filter + Sort
- Right: Primary Action Button

### Search Input
- `bg-white rounded-[8px] border border-[#d4d4d8] px-12 py-8 gap-12`
- Placeholder: `12px Regular #52525c`

### Filter Button
- Outline: `bg-white border border-[#d4d4d8]`
- Badge: `bg-[#27272a] rounded-[4px] text-white text-[10px] px-4 py-1`

### Primary Button
- `bg-[#09090b] text-[#fafafa] rounded-[8px] px-12 py-8 text-[12px] font-medium`

### Secondary Button
- `bg-white border border-[#d4d4d8] text-[#52525c] rounded-[8px] px-12 py-8`
- Icon-only variant: `p-[8px]`

### Data Table
**Header:** `height-[40px] bg-transparent border-b-[0.5px] border-[#d4d4d8] px-16 py-8 text-[12px] font-medium text-[#18181b]`
**Rows:** `height-[40px] bg-transparent border-b-[0.5px] border-[#d4d4d8] px-16 py-8 text-[12px] text-[#18181b]` — vertically centered
**Status Tag:** `rounded-[8px] px-8 py-4 text-[12px]` (e.g., `bg-[#ecfef6] text-[#006145]`)
**Icons:** Font Awesome `17.92px`

### Pagination Footer
- Height: `48px`
- `bg-white border-t-[0.5px] border-[#d4d4d8] px-16 py-8`
- Left: "Registros por página" + dropdown
- Center: "Página X de Y" `12px Regular #18181b`
- Right: [First][Prev][Next][Last] — `bg-white rounded-[8px] border border-[#d4d4d8] p-[8px]`

---

## Quick Reference CSS Variables

```css
--color-text-primary: #18181b;
--color-text-secondary: #27272a;
--color-text-muted: #52525c;
--color-bg-page: #fafafa;
--color-bg-content: #ffffff;
--color-bg-primary: #09090b;
--color-border: #d4d4d8;
--color-brand: #ff6600;
--radius-sm: 4px;
--radius-md: 8px;
--height-table-row: 40px;
--height-paginator: 48px;
--shadow-card: 0px 6px 14px 0px rgba(46, 33, 74, 0.08);
```

---

**Version:** v1.0.0
**Shell:** B (Single Icon Rail)
**Last Updated:** 2026-06-17
