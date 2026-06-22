# app-shell-a.md

**Shell A — Double Sidebar Layout**
Full UI layout. Two sidebars visible (primary nav + secondary panel) + header + main content.

---

## When to Use

- Default app layout for most views
- When secondary navigation or context panel is needed alongside main content
- Feature views with sub-navigation (e.g., Bots, Leads, Settings)

---

## Layout Structure

```
┌─────────────────────────────────────────────────────┐
│                    HEADER (60px)                    │
├──────────┬──────────────┬───────────────────────────┤
│ PRIMARY  │  SECONDARY   │                           │
│ SIDEBAR  │  SIDEBAR     │      MAIN CONTENT         │
│  (68px)  │  (~220px)    │      <main>               │
│          │              │                           │
│          │              │                           │
└──────────┴──────────────┴───────────────────────────┘
```

---

## Zones

### Header
- Height: `60px`
- Background: See design tokens
- Contains: Logo (left), Search (center), Profile/Actions (right)
- Position: Fixed, full width, top
- z-index: above sidebars

### Primary Sidebar
- Width: `68px` (fixed)
- Height: `100vh - 60px`
- Background: `#ffffff`
- Border right: `1px solid #e5e7eb`
- Contains: Main app module icons (nav)
- Position: Fixed, left, below header
- Interactive: Yes (icon nav, active states, tooltips)

### Secondary Sidebar
- Width: `~220px` (can vary per feature)
- Height: `100vh - 60px`
- Background: `#ffffff`
- Border right: `1px solid #e5e7eb`
- Contains: Sub-navigation, filters, context panels
- Position: Fixed, left of main content, below header
- Interactive: Yes

### Main Content `<main>`
- Width: remaining viewport (`100vw - 68px - 220px`)
- Min-width: enough to render table legibly
- Background: `#fafafa`
- Padding: `px-16 pt-16 pb-8` (Page Header area)
- Contains: Page Header → Control Bar → Data Table → Pagination
- Overflow: horizontal scroll when table exceeds width
- Focus area: **All AI generation targets this zone only**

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
- Layout: vertical flex, `gap-2`, `mb-6`
- Title: `16px Bold` `#18181b`
- Description: `12px Regular` `#52525c` (optional)

### Control Bar
- Layout: horizontal flex, `justify-between`, `items-center`
- Left: Search + Filter + Sort (gap-16)
- Right: Primary Action Button

### Search Input
- `bg-white rounded-[8px] border border-[#d4d4d8] px-12 py-8`
- Placeholder: `12px Regular #52525c`
- Icon: magnifying glass right-aligned

### Filter Button
- Outline style: `bg-white border border-[#d4d4d8]`
- Badge: `bg-[#27272a] rounded-[4px] text-white text-[10px] px-4 py-1`

### Primary Button
- `bg-[#09090b] text-[#fafafa] rounded-[8px] px-12 py-8 text-[12px] font-medium`

### Secondary Button
- `bg-white border border-[#d4d4d8] text-[#52525c] rounded-[8px] px-12 py-8`

### Data Table
**Header:** `height-[40px] border-b-[0.5px] border-[#d4d4d8] px-16 py-8 text-[12px] font-medium text-[#18181b]`
**Rows:** `height-[40px] border-b-[0.5px] border-[#d4d4d8] px-16 py-8 text-[12px] text-[#18181b]` — vertically centered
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
**Shell:** A (Double Sidebar)
**Last Updated:** 2026-06-17
