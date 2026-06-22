# dialog-patterns.md

Patterns for modals, dialogs, confirmations, and drawers in the NEW system.

---

## Globals (Apply to ALL Dialogs)

- **Buttons:** Small size (`12px Medium`, padding `8px 12px`)
- **Vertical gap (body sections):** `16px` (Spacing SM)
- **Horizontal gap:** `16px`
- **Inputs:** Small size
- **Destructive actions:** Button disabled by default until user confirms intent

---

## Confirmation Dialog

**When to use:** Destructive or irreversible actions (delete, deactivate, disconnect).

**Container:**
- Max-width: `400px`
- Centered on screen
- Overlay: `40%` opacity

**Structure:**
```
┌─────────────────────────────┐
│ [Title]               [✕]  │
├─────────────────────────────┤
│ [Body message]              │
├─────────────────────────────┤
│ [Cancel]       [Action]     │
└─────────────────────────────┘
```

---

### Title Rules

**Syntax:** Verb infinitive + simple subject

✅ Correct:
- "Eliminar lista"
- "Desactivar campo"
- "Conectar HubSpot"

❌ Incorrect:
- "¿Estás seguro que deseas eliminar esta lista?" (interrogative, too long)
- "Confirmación de eliminación" (noun, not verb-led)

**Subject naming:**
- If the subject has a long name, abbreviate to the key representative noun
- Must be unique in the product's conceptual model (no ambiguity)
- If ambiguous, add a differentiator: "Desactivar campo: 'Teléfono'"

---

### Verb Consistency Rule

**The verb in the title MUST match the verb in the primary button.**

✅ Correct:
- Title: "Eliminar lista" → Button: "Eliminar"
- Title: "Desactivar campo" → Button: "Desactivar"

❌ Incorrect:
- Title: "Eliminar lista" → Button: "Confirmar" (generic)
- Title: "Activar bot" → Button: "Sí, seguro" (verb doesn't match)

---

## Complex Dialog (Multi-step / Internal Navigation)

**When to use:** Workflows with 2+ steps inside a single dialog. The dialog stays open between steps.

**Navigation:**
- Back arrow `←` in header to return to previous step (not close)
- Dialog does NOT close between steps
- Footer buttons change per step

**Example:**
```
Step 1: Crear negocio
  Header: "Crear negocio"
  Body: [form fields]
  Footer: [Cancelar] [Siguiente →]

Step 2: Agregar a lista
  Header: [←] "Agregar a lista"
  Body: [list selector]
  Footer: [Cancelar] [Crear y agregar]
```

**Data persistence:** Going back keeps previously entered data.

---

## Compound CTA

**When to use:** Two inseparable actions triggered by a single button.

**Syntax:** Verb + "y" + Verb

**Rules:**
- Maximum 2 verbs. Never 3+.
- Both actions are chained and inseparable (one triggers the other)

✅ Correct:
- "Crear y agregar"
- "Guardar y continuar"
- "Publicar y notificar"

❌ Incorrect:
- "Crear, guardar y agregar" (3 verbs)
- "Crear y" (incomplete)
- "Guardar" when there's a second hidden action (must be explicit)

---

## Dialog States

| State | Behavior |
|-------|----------|
| **Default** | All inputs enabled, buttons active |
| **Loading** | Primary button shows spinner + "Guardando...", inputs disabled |
| **Error** | Inline error message, inputs re-enabled, user can retry |
| **Success** | Brief confirmation message, auto-dismiss or close |
| **Destructive** | Primary button disabled until user confirms (e.g. types name) |

---

## Copy Rules

**Title:** Verb + subject (short, specific)
**Body:** Explain consequences clearly. Be direct, not scary.
**Primary button:** Same verb as title
**Secondary button:** "Cancelar" or "Volver"

✅ Good examples:
```
Title: "Eliminar bot"
Body: "Este bot será eliminado permanentemente.
       No podrás recuperarlo."
Buttons: [Cancelar] [Eliminar]
```

```
Title: "Desactivar campo"
Body: "El campo 'Teléfono' dejará de aparecer en los
       formularios. Los datos existentes no se perderán."
Buttons: [Volver] [Desactivar]
```

❌ Avoid:
- "¿Estás seguro?" (vague)
- "Esta acción no se puede deshacer." (generic, use specific consequences)
- "OK" / "Sí" / "Confirmar" as button labels

---

## Accessibility

- [ ] Focus moves into dialog on open
- [ ] Focus returns to trigger on close
- [ ] Tab cycles within dialog (focus trap)
- [ ] Escape closes dialog (unless destructive)
- [ ] `role="dialog"` or `role="alertdialog"` set correctly
- [ ] Title linked via `aria-labelledby`
- [ ] Body linked via `aria-describedby`
- [ ] Contrast 4.5:1 minimum
- [ ] Button labels are specific (never "OK" or "Yes")

---

## Anti-Patterns

❌ Stacking dialogs (dialog inside dialog)
❌ Long titles (use title + body for context)
❌ Generic buttons ("OK", "Yes", "Confirm")
❌ Verb mismatch between title and button
❌ Three verbs in a compound CTA
❌ No escape / cancel option
❌ Unclear consequences in destructive dialogs

---

**Version:** v1.0.0
**System:** NEW
**Last Updated:** 2026-06-17
