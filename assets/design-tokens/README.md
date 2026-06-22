# Design Tokens

Design tokens for the NEW system. All values extracted from the token system and converted to JavaScript for development use.

---

## Files

| File | Purpose | Usage |
|------|---------|-------|
| `colors.js` | Primitive colors + semantic light/dark modes | `import { colors } from './colors'` |
| `spacing.js` | 4px baseline grid (2px–100px) | `import { spacing } from './spacing'` |
| `radius.js` | Border radius scale (2px–pill) | `import { radius } from './radius'` |
| `typography.js` | Font sizes, weights, line heights | `import { typography } from './typography'` |
| `breakpoints.js` | Responsive breakpoints (600px–1921px+) | `import { breakpoints } from './breakpoints'` |
| `motion.js` | Animation durations, easings | `import { motion } from './motion'` |
| `stroke.js` | Border/stroke widths (0–2px) | `import { stroke } from './stroke'` |
| `index.js` | Central export (all tokens) | `import { tokens } from './design-tokens'` |

---

## Quick Start

### Import all tokens:
```javascript
import { colors, spacing, radius, typography, breakpoints, motion, stroke } from './design-tokens'
```

### Import individual tokens:
```javascript
import { colors } from './design-tokens/colors.js'
import { spacing } from './design-tokens/spacing.js'
```

### Use in CSS-in-JS:
```javascript
const styles = {
  button: {
    backgroundColor: colors.semantic.light.primary,      // #09090b
    padding: `${spacing.m} ${spacing.l}`,                // 1rem 1.5rem
    borderRadius: radius.m,                              // 1rem
    fontSize: typography.size.label,                     // 0.75rem
    fontWeight: typography.weight.medium,                // 500
    fontFamily: typography.family.primary,               // 'Inter', sans-serif
    transition: `all ${motion.stateTransition} ${motion.ease}`, // 200ms ease
  }
}
```

### Use in Tailwind config:
```javascript
module.exports = {
  theme: {
    colors: colors.primitive,
    spacing: spacing,
    borderRadius: radius,
    fontFamily: typography.family,
    fontSize: typography.size,
    transitionDuration: motion,
  }
}
```

---

## Token Structure

### Colors
- **Primitives:** Full color palettes by hue (red, orange, yellow, ... zinc, neutral, stone)
- **Each hue:** 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950 (light → dark)
- **Semantic:** Light mode (recommended for NEW) + dark mode fallbacks

### Spacing
- Grid base: **4px**
- Aliases: `none` (0) → `17xxl` (100px)
- Use for: padding, margins, gaps, heights, widths

### Radius
- Scale: `none` (0) → `pill` (9999px)
- Common: `4px` (badges), `8px` (buttons, inputs, cards)
- Full pill: `radius.pill` for 100% rounded elements

### Typography
- **Family:** 'Inter', sans-serif
- **Weights:** 400 (regular), 500 (medium), 700 (bold)
- **Sizes:** displayXL (72px) → footnote (8px)
- **Line heights & letter spacing:** Per size for consistency

### Breakpoints
- Mobile: 600px
- Tablet portrait: 960px
- Tablet landscape: 1280px
- Desktop: 1920px
- Wide: 1921px+

### Motion
- **Standard timings:** hover (150ms), state (200ms), modal (300ms)
- **Easings:** decelerated (show), accelerated (hide), custom bounce
- Use `prefers-reduced-motion` to disable for accessibility

### Stroke
- Minimal set: 0.5px, 1px, 2px
- Used for borders, dividers, rules

---

## Semantic Color Usage (Light Mode)

```javascript
// Primary actions
colors.semantic.light.primary           // #09090b (button bg)
colors.semantic.light.primaryText       // #fafafa (text on button)

// Text hierarchy
colors.semantic.light.textPrimary       // #18181b (body, headings)
colors.semantic.light.textSecondary     // #27272a (labels, descriptions)
colors.semantic.light.textMuted         // #52525c (helper text, placeholders)

// Backgrounds
colors.semantic.light.bgPage            // #fafafa (page bg)
colors.semantic.light.bgContent         // #ffffff (card, input bg)

// Borders
colors.semantic.light.border            // #d4d4d8 (inputs, dividers)
colors.semantic.light.borderLight       // #e5e7eb (subtle borders)

// Status
colors.semantic.light.success           // #22c55e (green)
colors.semantic.light.error             // #ef4444 (red)
colors.semantic.light.warning           // #f59e0b (amber)
colors.semantic.light.info              // #3b82f6 (blue)

// Brand
colors.semantic.light.brand             // #ff6600 (accent)
```

---

## Version

**Version:** v1.0.0
**System:** NEW (Human-Centered, Progressive Disclosure)
**Source:** tokens.zip (design system master)
**Last Updated:** 2026-06-17
