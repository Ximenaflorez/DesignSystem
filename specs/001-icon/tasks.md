---

description: "Tareas de implementación de Icon"
---

# Tasks: Icon

**Input**: `specs/001-icon/` (spec, plan, research, data-model, contracts, quickstart)

**Tests**: las historias de Storybook con `play` y la auditoría de accesibilidad
son las pruebas (Principio IX). No hay suite aparte.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: puede hacerse en paralelo (otro archivo, sin dependencias pendientes)
- **[Story]**: historia de usuario de la spec (US1 a US4)

---

## Phase 1: Setup

- [X]  Declarar `"strict": true` de forma explícita en `tsconfig.app.json` (Principio I)
- [X]  [P] Activar la auditoría bloqueante: `parameters.a11y.test = 'error'` en `.storybook/preview.tsx` (research R9)

---

## Phase 2: Foundational

**⚠️ Bloquea todas las historias**

- [X]  Crear `src/components/Icon/catalog.json` con `source: "lucide-static"`, `version: "1.89.0"` y los 40 iconos de FR-011, cada uno con `name`, `group` (uno de: Acción, Dirección, Navegación y menú, Persona y comunicación, Tiempo y archivo, Visibilidad y seguridad, Estado) y `directional` (`true` solo para `chevron-left`, `chevron-right`, `arrow-left`, `arrow-right`, `external-link`, `log-out`)
- [X]  Crear `scripts/sync-icons.mjs` (solo Node, sin dependencias): lee `catalog.json`, rechaza nombres repetidos, grupos fuera de la lista y nombres que Lucide no tenga; descarga cada SVG de unpkg; convierte sus hijos a nodos `[etiqueta, atributos]` con nombres de atributo de React (solo `path`, `circle`, `line`, `rect`, `polyline`, `polygon`, `ellipse`); escribe `src/components/Icon/catalog.generated.ts` con encabezado "generado, no editar" y `src/components/Icon/LICENSE-lucide.txt`. Si algo falla no escribe nada (data-model)
- [X]  Ejecutar `node scripts/sync-icons.mjs` y revisar que `catalog.generated.ts` tenga 40 entradas

**Checkpoint**: catálogo listo

---

## Phase 3: User Story 1 - Icono decorativo junto a un texto (P1) 🎯 MVP

**Goal**: dibujar un icono del catálogo, tamaño `md` por defecto, color del texto, oculto a la accesibilidad.

**Independent Test**: historia Default: mide `--icon-size-md`, `aria-hidden="true"`, trazo en `currentColor`.

- [X]  [US1] Crear `src/components/Icon/Icon.module.css`: `.icon` con `display: inline-block`, `vertical-align: middle`, `flex-shrink: 0`, sin relleno ni margen (FR-015); `.md` con `inline-size`/`block-size: var(--icon-size-md)`
- [X]  [US1] Crear `src/components/Icon/Icon.tsx` según `contracts/icon-api.md`: props `name`, `size`, `label`, `ref`, `className` y resto de atributos de `<svg>` (sin `children`, `width`, `height`, `viewBox`, `fill`, `stroke`, `role`); atributos fijos de Lucide; nodos del catálogo con `createElement`; sin `label` o vacío → `aria-hidden="true"`
- [X]  [US1] Crear `src/components/Icon/index.ts` que reexporte `Icon`, `iconNames`, `IconProps`, `IconName` e `IconSize`
- [X]  [US1] Crear `src/components/Icon/Icon.stories.tsx` con CSF Factories y `title: 'Contenido/Icon'` (research R8); historias Default (con `play`: tamaño = `--icon-size-md` y `aria-hidden`) e InheritsColor (Light/Dark × B2B/B2C con texto, texto apagado, acción, peligro y éxito; `play`: el color del trazo es el color del texto del contenedor)

**Checkpoint**: Icon usable como decorativo

---

## Phase 4: User Story 2 - Tamaño según el texto (P1)

**Goal**: `sm`, `md`, `lg` con sus tokens; tamaños fuera de la tabla rechazados por tipos.

**Independent Test**: historia Sizes mide los tres lienzos.

- [X]  [US2] Añadir `.sm` y `.lg` en `src/components/Icon/Icon.module.css` con `var(--icon-size-sm)` y `var(--icon-size-lg)`
- [X]  [US2] Añadir historia Sizes en `src/components/Icon/Icon.stories.tsx` con `play` que compara cada lienzo con su token leído con `getComputedStyle`

---

## Phase 5: User Story 3 - Icono con significado (P2)

**Goal**: con `label`, se expone como imagen con ese nombre.

**Independent Test**: historia WithLabel: `getByRole('img', { name: 'Advertencia' })`.

- [X]  [US3] En `src/components/Icon/Icon.tsx`, con `label` no vacío: `role="img"` y `aria-label={label}`, sin `aria-hidden`
- [X]  [US3] Añadir historia WithLabel en `src/components/Icon/Icon.stories.tsx` (`triangle-alert`, `label: 'Advertencia'`) con `play` que la encuentra por rol y nombre

---

## Phase 6: User Story 4 - Direccionales en derecha a izquierda (P3)

**Goal**: los direccionales se reflejan en `:dir(rtl)`; los demás no.

**Independent Test**: historia RightToLeft compara `transform` de `arrow-right` y `check` dentro de `dir="rtl"`.

- [X]  [US4] Añadir `.directional:dir(rtl) { transform: scaleX(-1); }` en `src/components/Icon/Icon.module.css` y aplicar la clase en `src/components/Icon/Icon.tsx` cuando la entrada del catálogo es direccional
- [X]  [US4] Añadir historia RightToLeft en `src/components/Icon/Icon.stories.tsx` con `play`: `arrow-right` reflejado y `check` sin `transform`

---

## Phase 7: Polish & Cross-Cutting

- [X]  Añadir historia Catalog en `src/components/Icon/Icon.stories.tsx`: los 40 iconos por grupo, tamaño `lg`, con nombre y marca "Direccional" (FR-014); `play` cuenta 40 iconos
- [X]  Crear `src/index.ts`: importa `./foundations/index.css` y reexporta la API de `src/components/Icon` (research R7)
- [X]  Crear `tsconfig.lib.json` que emita solo declaraciones de `src/index.ts` a `dist/types`, excluyendo historias y `src/docs`
- [X]  Añadir `build.lib` en `vite.config.ts` (entry `src/index.ts`, formato `es`, externos `react`, `react-dom`, `react/jsx-runtime`, hoja CSS única `styles.css`)
- [X]  Actualizar `package.json`: `version` `0.1.0`, `exports` (`.` y `./styles.css`), `types`, `files: ["dist"]`, `sideEffects: ["**/*.css"]` y el script `build` con `tsc -b && vite build && tsc -p tsconfig.lib.json`
- [X]  [P] Crear `CHANGELOG.md` con la entrada `0.1.0`: Icon, catálogo de 40 iconos de Lucide 1.89.0, entry de la librería
- [X]  [P] Enlazar el catálogo desde `src/docs/foundations/icons.mdx` a Contenido / Icon
- [X]  Validar según `quickstart.md`: `npx tsc -b`, `npx eslint .`, `npx storybook tools test run src/components/Icon/Icon.stories.tsx` y `npm run build`
- [X] T024 Revisar en Storybook Contenido / Icon e Inventario (Icon pasa a "Construido")

---

## Dependencies & Execution Order

- Setup → Foundational → US1 → US2, US3, US4 (los tres tocan `Icon.tsx`, `Icon.module.css` o la historia, así que van en orden) → Polish.
- T017 a T020 dependen de T008. T023 depende de todo lo anterior.

## Parallel Example

```text
T001 y T002 (archivos distintos)
T021 y T022 (archivos distintos, al final)
```

## Implementation Strategy

MVP = Phase 1 a 3: Icon decorativo con tamaño por defecto, ya usable por Button.
Luego tamaños, etiqueta, RTL y el paquete.
