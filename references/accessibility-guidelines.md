# accessibility-guidelines.md

Reglas de accesibilidad para el sistema NEW. Estándar mínimo: **WCAG 2.1 AA.**

Todo diseño, componente o feature debe cumplir estas reglas antes de entregarse.

---

## Principios Base (WCAG)

| Principio | Qué significa |
|-----------|---------------|
| **Perceptible** | La información es visible o audible para todos los usuarios |
| **Operable** | La UI es navegable con teclado y no requiere gestos complejos |
| **Comprensible** | El contenido y comportamiento son predecibles y claros |
| **Robusto** | Funciona con tecnologías de asistencia (screen readers, etc.) |

---

## Color & Contraste

**Contraste mínimo:**
- Texto normal (< 18px): **4.5:1**
- Texto grande (≥ 18px Bold o ≥ 24px Regular): **3:1**
- Componentes UI (bordes de inputs, iconos): **3:1**

**Nunca usar color como único indicador de estado.**
- ✅ Error: borde rojo + ícono + texto de error
- ❌ Error: solo borde rojo

**Paleta validada (contraste sobre `#ffffff`):**
- `#09090b` — 19.6:1 ✅
- `#18181b` — 16.7:1 ✅
- `#27272a` — 13.5:1 ✅
- `#52525c` — 7.0:1 ✅
- `#71717b` — 4.6:1 ✅ (mínimo para texto secundario)

---

## Teclado

Todo componente interactivo debe ser operable solo con teclado.

| Tecla | Comportamiento esperado |
|-------|------------------------|
| `Tab` | Avanza al siguiente elemento interactivo |
| `Shift+Tab` | Retrocede al elemento anterior |
| `Enter` | Activa botones, links, selects |
| `Space` | Activa checkboxes, toggles, botones |
| `Escape` | Cierra modals, drawers, dropdowns |
| `Arrow keys` | Navega dentro de grupos (radio buttons, tabs, dropdowns) |

**El orden de foco debe ser lógico:** de arriba a abajo, de izquierda a derecha. Nunca saltar elementos.

---

## Focus Ring

- Siempre visible. Nunca `outline: none` sin reemplazo.
- Mínimo: `2px solid` con color de contraste suficiente (3:1 sobre fondo).
- Estilo recomendado: `2px solid #09090b` con `box-shadow: 0 0 0 4px rgba(9,9,11,0.1)`

---

## Formularios

- **Labels siempre visibles.** Nunca usar solo placeholder como label.
- Label asociado via `<label for="id">` o `aria-labelledby`.
- Helper text: `aria-describedby` apuntando al input.
- Error messages: `aria-describedby` + `aria-invalid="true"` en el input.
- Campos requeridos: `aria-required="true"` + indicador visual (asterisco * con leyenda).

```html
<!-- Correcto -->
<label for="email">Email</label>
<input id="email" type="email" aria-describedby="email-error" aria-invalid="true">
<span id="email-error" role="alert">That email is already in use. Try another?</span>
```

---

## Botones

- Usar `<button>` nativo siempre que sea posible.
- Si usas `<div>` o `<span>`: agregar `role="button"`, `tabindex="0"`, y manejar `Enter`/`Space`.
- Botones de solo ícono: **siempre** con `aria-label` descriptivo.

```html
<!-- Correcto -->
<button aria-label="Delete contact">
  <svg><!-- icon --></svg>
</button>

<!-- Incorrecto -->
<button>
  <svg><!-- icon --></svg>
</button>
```

---

## Modals y Drawers

- Al abrir: el foco se mueve al primer elemento interactivo dentro del modal.
- **Focus trap activo:** Tab cicla solo dentro del modal mientras está abierto.
- Al cerrar: el foco regresa al elemento que lo abrió (trigger).
- `role="dialog"` + `aria-labelledby` (apuntando al título) + `aria-modal="true"`.
- Destructive dialogs: `role="alertdialog"`.
- `Escape` cierra el modal (salvo flujos destructivos donde requiere confirmación explícita).

---

## Tablas

- Usar `<table>`, `<thead>`, `<tbody>`, `<th>`, `<td>` semánticos.
- Headers de columna: `<th scope="col">`.
- Headers de fila (si aplica): `<th scope="row">`.
- Tabla con caption: `<caption>` o `aria-label` en `<table>`.
- Ordenamiento de columnas: `aria-sort="ascending"` / `"descending"` / `"none"` en `<th>`.

---

## Estados Dinámicos

- **Loading:** `aria-live="polite"` en la zona que cambia. Texto descriptivo: "Cargando bots...".
- **Success / Error toast:** `role="status"` (success) o `role="alert"` (error) + `aria-live`.
- **Contadores / badges dinámicos:** `aria-live="polite"` si cambian en respuesta a acción del usuario.

```html
<!-- Toast de error -->
<div role="alert" aria-live="assertive">
  That key didn't work. Check it and try again.
</div>

<!-- Loading state -->
<div aria-live="polite" aria-busy="true">
  Cargando bots...
</div>
```

---

## Imágenes e Íconos

- Íconos decorativos: `aria-hidden="true"`.
- Íconos informativos: `aria-label` o texto visible adyacente.
- Imágenes: `alt` descriptivo siempre. Si es decorativa: `alt=""`.

---

## Textos y Links

- Links descriptivos: "Ver detalle del bot" no "Click aquí" ni "Ver más".
- Si el link abre en nueva pestaña: indicarlo en el label (`aria-label="Abrir documentación (nueva pestaña)"`).
- Longitud de línea: máximo ~80 caracteres para legibilidad.
- No justificar texto (`text-align: justify`) — dificulta lectura para usuarios con dislexia.

---

## Movimiento y Animación

- Respetar `prefers-reduced-motion`. Si el usuario lo activa, desactivar animaciones no esenciales.
- Nunca usar animaciones que parpadeen más de 3 veces por segundo (puede causar convulsiones).

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Checklist por Componente

Antes de entregar cualquier componente o feature:

**Visual:**
- [ ] Contraste de texto ≥ 4.5:1
- [ ] Contraste de UI (bordes, íconos) ≥ 3:1
- [ ] Color no es el único indicador de estado
- [ ] Focus ring visible en todos los elementos interactivos

**Teclado:**
- [ ] Navegable con Tab / Shift+Tab
- [ ] Enter y Space activan acciones
- [ ] Escape cierra overlays
- [ ] Orden de foco lógico

**Semántica:**
- [ ] HTML semántico (`button`, `input`, `label`, `table`, etc.)
- [ ] ARIA solo donde el HTML semántico no alcanza
- [ ] Labels asociados a inputs
- [ ] Errores enlazados via `aria-describedby`

**Dinámico:**
- [ ] Loading states anunciados (`aria-live`)
- [ ] Alerts/toasts con `role="alert"`
- [ ] Focus management en modals (entrada y salida)

**Contenido:**
- [ ] Links descriptivos (no "click aquí")
- [ ] Imágenes con alt text
- [ ] Íconos decorativos con `aria-hidden="true"`
- [ ] Reduce motion respetado

---

**Version:** v1.0.0
**Standard:** WCAG 2.1 AA
**System:** NEW
**Last Updated:** 2026-06-17
