# anti-hallucination-rules.md

Reglas de guardrail para todo agente de este skill. **Leer antes de generar cualquier output.**

El objetivo es simple: no inventar. Si no está documentado en este skill, no se usa.

---

## Regla General

> Si no está en `references/`, `assets/` o explícitamente definido por el usuario en la conversación — no lo uses. Pregunta antes de inventar.

---

## Colores

**Solo usar colores del sistema. Nunca inventar.**

| Rol | Token | Valor |
|-----|-------|-------|
| CTA principal | `--color-bg-primary` | `#09090b` |
| Texto primario | `--color-text-primary` | `#18181b` |
| Texto secundario | `--color-text-secondary` | `#27272a` |
| Texto muted | `--color-text-muted` | `#52525c` |
| Texto inverso | `--color-text-inverse` | `#fafafa` |
| BG página | `--color-bg-page` | `#fafafa` |
| BG superficie | `--color-bg-content` | `#ffffff` |
| Borde | `--color-border` | `#d4d4d8` |
| Borde light | — | `#e5e7eb` |
| Brand accent | `--color-brand` | `#ff6600` |
| Tag success bg | — | `#ecfef6` |
| Tag success text | — | `#006145` |
| Filter badge bg | — | `#27272a` |

**Status:**
| Estado | Color |
|--------|-------|
| Success | `#22c55e` |
| Error | `#ef4444` |
| Warning | `#f59e0b` |
| Info | `#3b82f6` |

❌ No usar: Material Design colors, iOS blues, colores de otras librerías, colores inventados, variaciones no listadas.

---

## Tipografía

**Font:** `Inter, sans-serif` únicamente. Font Awesome 7 para iconos.

| Rol | Tamaño | Peso |
|-----|--------|------|
| Page Title | `16px` | Bold |
| Table Header | `12px` | Medium |
| Table Cell | `12px` | Regular |
| Labels / Support | `12px` | Regular |
| Badge / Counter | `10px` | Regular |
| Button | `12px` | Medium |

❌ No usar: `14px`, `13px`, `11px`, `18px`, `20px` ni ningún tamaño no listado.
❌ No usar: `font-weight: 600` o `700` salvo donde está documentado.

---

## Spacing

**Grid base: 4px. Solo múltiplos.**

✅ Válidos: `4px, 8px, 12px, 16px, 20px, 24px, 32px`
❌ Inválidos: `5px, 6px, 7px, 9px, 10px, 11px, 13px, 14px, 15px, 18px, 22px, 30px`

**Paddings estándar:**
- Page Header: `px-16 pt-16 pb-8`
- Inputs / Filters: `px-12 py-8`
- Table cells: `px-16 py-8`
- Tags: `px-8 py-4`
- Buttons (text): `px-12 py-8`
- Buttons (icon): `p-8`

---

## Border Radius

✅ Válidos: `4px` (badges), `8px` (inputs, buttons, tags, content area)
❌ Inválidos: `2px, 6px, 10px, 12px, 16px, 20px, 24px, rounded-full` (salvo pills explícitos)

---

## Sombras

Solo usar las documentadas:

| Rol | Valor |
|-----|-------|
| Main content area | `0px 6px 14px 0px rgba(46, 33, 74, 0.08)` |

❌ No inventar sombras. Si necesitas una nueva, pregunta al usuario.

---

## Componentes

**Solo usar los componentes documentados en `assets/component-specs/`.**

✅ Existentes: Button, Input, Table, Badge, Modal, Drawer, Pagination, Checkbox, Radio, Toggle, Select, Card, Toast.

❌ No inventar: Stepper, Accordion, Carousel, Tree view, FAB, Bottom sheet, Breadcrumbs, Timeline, Rating.

Si el diseño lo requiere, proponer alternativa con componentes existentes o preguntar al usuario.

---

## Layouts / Shells

**Solo usar shells documentados en `references/guidelines/`.**

- ✅ Shell A: double sidebar + header
- ✅ Shell B: single icon rail, sin header
- ❌ No inventar nuevas combinaciones de layout sin documentarlas primero

**Regla de foco de mockup:**
> El agente genera UI **solo dentro de `<main>`**. Sidebars y header son placeholders o blurred. Nunca generar lógica o sub-componentes en esas zonas.

---

## Motion

✅ Válidos:

| Evento | Duración | Easing |
|--------|----------|--------|
| Hover | `150ms` | `ease-in-out` |
| Transición de estado | `200ms` | `ease` |
| Modal / Drawer | `300ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

❌ No usar: `50ms, 100ms, 250ms, 400ms`, ni easings inventados.

---

## Copy

**Reglas de tono:**
- Voz activa. "Tú" no "el sistema".
- Sin jerga técnica sin explicar.
- Errores útiles: decir qué pasó y cómo resolverlo.
- Tono: amigable, directo, no condescendiente.

**Títulos de diálogos:** Verbo infinitivo + sujeto simple. El verbo debe coincidir con el botón primario.

✅ "Eliminar lista" → botón "Eliminar"
❌ "¿Estás seguro?" → botón "Confirmar"

---

## Patrones de Diseño

**Solo usar patrones documentados en `references/patterns/`.**

- `design-philosophy.md` — principios del sistema
- `design-patterns.md` — tablas, control bar, paginación, etc.
- `dialog-patterns.md` — modals, confirmations, compound CTAs

❌ No inventar nuevos patrones de interacción sin documentarlos primero.

---

## Cuándo Preguntar

Antes de continuar, preguntar al usuario si:

- El color, componente o patrón no está en las referencias
- Hay ambigüedad entre dos opciones documentadas
- El usuario describe algo que requiere un componente nuevo
- El output anterior fue rechazado o corregido

**Nunca asumir. Nunca inventar. Siempre preguntar si hay duda.**

---

## Checklist Rápido (Antes de Entregar Output)

- [ ] Todos los colores están en la paleta documentada
- [ ] Todos los espaciados son múltiplos de 4px
- [ ] La tipografía es Inter y los tamaños son los correctos
- [ ] El border radius es 4px o 8px
- [ ] Los componentes existen en `assets/component-specs/`
- [ ] El shell usado es A o B (según contexto)
- [ ] La UI solo fue generada dentro de `<main>`
- [ ] El copy es claro, humano, sin jerga
- [ ] El motion usa duraciones y easings documentados
- [ ] No se inventó ningún patrón nuevo

---

**Version:** v1.0.0
**System:** NEW
**Last Updated:** 2026-06-17
