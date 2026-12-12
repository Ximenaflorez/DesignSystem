---

description: "Tareas de implementación de Button"
---

# Tasks: Button

**Input**: `specs/002-button/` (spec, plan, research, data-model, contracts, quickstart)

**Tests**: las historias de Storybook con `play` y la auditoría de accesibilidad
son las pruebas (Principio IX). No hay suite aparte.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: puede hacerse en paralelo (otro archivo, sin dependencias pendientes)
- **[Story]**: historia de usuario de la spec (US1 a US6)

---

## Phase 1: Setup

- [X] T001 [P] Agregar `{ "name": "loader-circle", "group": "Estado", "directional": false }` a `src/components/Icon/catalog.json` y ejecutar `node scripts/sync-icons.mjs` para regenerar `src/components/Icon/catalog.generated.ts` (41 iconos) (research R9, FR-017)
- [X] T002 [P] Agregar a `src/foundations/primitives.css` `--opacity-8: 8%`, `--opacity-12: 12%` y `--duration-800: 800ms`, con comentario de uso (research R1)

---

## Phase 2: Foundational

**⚠️ Bloquea todas las historias**

- [X] T003 Agregar a `src/foundations/semantic.css` los tokens de research R1 y R2: en `:root`, `--color-border-control: var(--color-neutral-600)`, `--color-action-subtle-hover` y `--color-action-subtle-active` con `color-mix(in srgb, var(--color-text) var(--opacity-8|12), transparent)`, `--color-focus-ring-danger: var(--color-danger)` y `--duration-spin: var(--duration-800)`; en los bloques B2B y B2C de Light, `--color-action-tertiary-text` (`teal-800`, `violet-800`); en el bloque Dark, `--color-border-control: var(--color-neutral-500)`, los dos velos y `--color-focus-ring-danger` otra vez, y `--color-action-tertiary-text: var(--color-teal-400)`; en Dark B2C, `--color-action-tertiary-text: var(--color-violet-300)`
- [X] T004 Crear `src/components/Button/Button.module.css` con la base: `.button` en `inline-grid` con `place-items: center`, borde `var(--border-width) solid transparent`, `border-radius: var(--radius-pill)`, `margin: 0`, `flex-shrink: 0`, `white-space: nowrap`, `font-family: var(--font-reading)`, `font-weight: var(--font-weight-semibold)`, `cursor: pointer`, sin `transition`; `.face` en `inline-flex` con `align-items: center` y `grid-area: 1 / 1`; `.hidden { visibility: hidden; }`; foco `:focus-visible` con `outline: var(--focus-ring-width) solid var(--color-focus-ring)` y `outline-offset: var(--focus-ring-offset)` (FR-007, FR-009, FR-014, FR-015)

**Checkpoint**: tokens y base de estilos listos

---

## Phase 3: User Story 1 - Ejecutar la acción principal (P1) 🎯 MVP

**Goal**: botón `primary` `md`, `type="button"` por defecto, que se activa con clic, `Enter` y `Space`.

**Independent Test**: historia Default: una ejecución por activación y no envía un formulario.

- [X] T005 [US1] Crear `src/components/Button/Button.tsx` según `contracts/button-api.md` y `data-model.md`: props `children: string` obligatoria, `variant` (`'primary'` por defecto), `size` (`'md'` por defecto), `type` (`'button'` por defecto), `ref`, `className` sumada y el resto reenviado al `<button>`; la cara normal envuelve la etiqueta en un `<span>`; JSDoc en props y componente
- [X] T006 [US1] Agregar en `src/components/Button/Button.module.css` `.primary` con `--color-action-primary*` y `--color-text-on-action*` en reposo, `:hover` y `:active`, excluyendo `:disabled` y `[aria-disabled='true']` (research R6), y `.md` con `min-block-size: var(--size-40)`, `padding-inline: var(--space-16)`, `gap: var(--space-8)` en `.face`, `font-size: var(--font-size-body-sm)`, `line-height: var(--line-height-body-sm)`
- [X] T007 [US1] Crear `src/components/Button/index.ts` que reexporte `Button`, `ButtonProps`, `ButtonVariant` y `ButtonSize`, y agregar `export * from './components/Button';` a `src/api.ts`
- [X] T008 [US1] Crear `src/components/Button/Button.stories.tsx` con CSF Factories, `title: 'Acciones/Button'` (research R10), `onClick: fn()` en `args`; historia Default con `play`: `type="button"`, clic, `Enter` y `Space` llaman a `onClick` tres veces, `Tab` le da foco, y dentro de un `<form>` con `onSubmit: fn()` no lo envía

**Checkpoint**: botón principal usable

---

## Phase 4: User Story 2 - Distinguir la jerarquía (P1)

**Goal**: variantes `secondary`, `tertiary` y `danger` con sus tokens y contraste.

**Independent Test**: historias Variants y Themes.

- [X] T009 [US2] Agregar en `src/components/Button/Button.module.css` `.secondary` (texto `--color-text`, `border-color: var(--color-border-control)`, fondo `transparent` y velos en hover y presionado), `.tertiary` (texto `--color-action-tertiary-text`, mismos velos) y `.danger` (`--color-danger*`, `--color-text-on-danger*`, `outline-color: var(--color-focus-ring-danger)` en `:focus-visible`)
- [X] T010 [US2] Agregar historias Variants (las cuatro, con `play` que compara fondo, texto y borde con sus tokens) y Themes (las cuatro variantes en Light y Dark × B2B y B2C, con `play` que mide etiqueta 4.5:1 sobre el fondo efectivo, borde de `secondary` 3:1 y anillo de foco 3:1 contra la superficie) en `src/components/Button/Button.stories.tsx`

---

## Phase 5: User Story 3 - Tamaño según el contexto (P2)

**Goal**: `sm`, `md` y `lg` según la tabla de medidas.

**Independent Test**: historia Sizes.

- [X] T011 [US3] Agregar `.sm` (`--size-32`, `--space-12`, gap `--space-4`, `--font-size-body-sm`) y `.lg` (`--size-48`, `--space-20`, gap `--space-8`, `--font-size-body`, `--line-height-body`) en `src/components/Button/Button.module.css`
- [X] T012 [US3] Agregar historia Sizes en `src/components/Button/Button.stories.tsx` con `play` que compara altura mínima y relleno con los tokens leídos con `getComputedStyle` y comprueba al menos 24 por 24

---

## Phase 6: User Story 4 - Etiqueta con icono (P2)

**Goal**: slots `slotStart` y `slotEnd` con Icon decorativo.

**Independent Test**: historias WithIcons y RightToLeft.

- [X] T013 [US4] En `src/components/Button/Button.tsx`, renderizar `<Icon name={slotStart|slotEnd} size={size === 'sm' ? 'sm' : 'md'} />` antes y después de la etiqueta en la cara normal (research R8, FR-010)
- [X] T014 [US4] Agregar historias WithIcons (las cuatro variantes con icono; `play`: el nombre accesible es solo la etiqueta, el icono tiene `aria-hidden` y su trazo es el color de la etiqueta) y RightToLeft (`dir="rtl"`; `play`: el icono de inicio queda a la derecha de la etiqueta y `arrow-right` se refleja) en `src/components/Button/Button.stories.tsx`

---

## Phase 7: User Story 5 - Acción que tarda (P2)

**Goal**: carga sin ejecución, con foco y ancho conservados.

**Independent Test**: historia Loading.

- [X] T015 [US5] En `src/components/Button/Button.tsx`: tipo de unión de research R5 para `loading` y `loadingLabel`; cara de carga con `<Icon name="loader-circle">` y `loadingLabel`, renderizada siempre que haya `loadingLabel`; en `loading` (y sin `disabled`), `aria-disabled="true"`, `aria-busy="true"`, cara normal oculta y `onClick` que hace `preventDefault()` sin llamar al de quien usa (research R3, R4)
- [X] T016 [US5] Agregar en `src/components/Button/Button.module.css` `.spinner` con `animation: spin var(--duration-spin) linear infinite`, `@keyframes spin` y `@media (prefers-reduced-motion: reduce) { .spinner { animation: none; } }`; `[aria-disabled='true']` con `cursor: progress` (research R7)
- [X] T017 [US5] Agregar historia Loading en `src/components/Button/Button.stories.tsx` con `play`: foco en el botón, pasa a carga, el foco sigue ahí, el ancho no cambia, `aria-busy="true"`, nombre accesible "Guardando", y clic y `Enter` no llaman a `onClick`

---

## Phase 8: User Story 6 - Acción no disponible (P3)

**Goal**: deshabilitado nativo.

**Independent Test**: historia Disabled.

- [X] T018 [US6] Agregar en `src/components/Button/Button.module.css` `.button:disabled` con `background: var(--color-surface-muted)`, `color: var(--color-text-muted)`, `border-color: transparent` y `cursor: not-allowed`, y en `Button.tsx` que `disabled` gane sobre `loading` (research R4)
- [X] T019 [US6] Agregar historia Disabled en `src/components/Button/Button.stories.tsx` con texto de explicación junto al botón (voz y tono) y `play`: `toBeDisabled()` y `Tab` no le da foco

---

## Phase 9: Polish & Cross-Cutting

- [X] T020 Agregar historia LongLabel ("Guardar y enviar a revisión del equipo" en una fila flexible estrecha; `play`: la altura es la mínima, sin salto de línea) en `src/components/Button/Button.stories.tsx` (FR-009)
- [X] T021 [P] Actualizar `src/components/Icon/Icon.stories.tsx` para que Catalog espere 41 iconos, y mencionar `loader-circle` en `src/docs/foundations/icons.mdx`
- [X] T022 [P] Documentar los tokens nuevos en `docs/guidelines/brand-identity.md` (tabla de color y reglas de contraste) y agregar sus filas en `src/docs/BrandSamples.tsx`
- [X] T023 [P] Agregar la entrada `0.2.0` a `CHANGELOG.md` (Button, tokens nuevos, `loader-circle`) y subir `version` a `0.2.0` en `package.json`
- [X] T024 Validar según `quickstart.md`: `npx tsc -b`, `npx eslint .`, historias de Button e Icon con la auditoría y `npm run build`
- [X] T025 Revisar en Storybook Acciones / Button e Inventario (Button pasa a "Construido")

---

## Dependencies & Execution Order

- Setup → Foundational → US1 → US2 → US3 → US4 → US5 → US6 → Polish.
- Todas las historias tocan `Button.tsx`, `Button.module.css` o `Button.stories.tsx`, así que van en orden.
- T013 depende de T001 solo para `loader-circle` en T015; T021 a T023 pueden ir en paralelo al final.

## Parallel Example

```text
T001 y T002 (archivos distintos)
T021, T022 y T023 (archivos distintos, al final)
```

## Implementation Strategy

MVP = Phase 1 a 3: botón principal usable. Luego jerarquía, tamaños, iconos,
carga y deshabilitado, cada uno con su historia.
