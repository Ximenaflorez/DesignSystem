# Implementation Plan: Button

**Branch**: `002-button` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-button/spec.md`

## Summary

Button renderiza un `<button>` nativo con cuatro variantes, tres tamaños,
slots de icono de inicio y fin, deshabilitado y carga. Las dos caras del botón
(normal y carga) se apilan en una celda de grid para que el ancho no cambie al
cargar. La carga usa `aria-disabled` y `aria-busy` para conservar el foco.
El plan añade nueve tokens, con los valores medidos en la vista previa
aprobada, y agrega `loader-circle` al catálogo de Icon.

## Technical Context

**Language/Version**: TypeScript 6 (`strict`), React 19

**Primary Dependencies**: Icon (spec 001). Ninguna dependencia nueva.

**Storage**: N/A

**Testing**: historias de Storybook con `play`, con
`npx storybook tools test run` o, si no encuentra el navegador, con
`npx vitest run --project storybook`. Auditoría axe en modo error.

**Target Platform**: navegadores evergreen. Usa `color-mix()`, `:dir()` y
`:focus-visible`.

**Project Type**: librería de componentes UI.

**Performance Goals**: sin JavaScript de medición; el ancho estable sale del
CSS.

**Constraints**: Principios II, III, IV, V y VIII. Sin transiciones de color.
Sin valores sueltos en el CSS module.

**Scale/Scope**: 1 componente, 9 tokens, 1 icono nuevo, 9 historias.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Cómo se cumple | Estado |
| --- | --- | --- |
| I. Librería | `Button` se exporta desde `src/api.ts`, que reexporta `src/index.ts` | Pasa |
| II. Tokens | Los valores crudos nuevos (`8%`, `12%`, `800ms`) van en `primitives.css`; el resto son roles Semantic. El CSS module solo usa `var()` y palabras clave | Pasa |
| III. Accesibilidad | `<button>` nativo; carga con `aria-busy` y foco conservado; contraste medido en research R1; prueba manual de teclado en quickstart | Pasa |
| IV. Composición | `variant` y `size` son uniones; `disabled` y `loading` son booleanos de estado; slots por nombre; extiende `<button>`, acepta `ref` y reenvía el resto | Pasa |
| V. Lógicas | `padding-inline`, `min-block-size`; el orden de los slots sigue la dirección | Pasa |
| VI. Spec | Aprobada el 2026-12-11 con sus estados; `error` marcado como no aplicable | Pasa |
| VII. Carpeta | `src/components/Button/` con sus cuatro archivos; los tokens quedan en `src/foundations` | Pasa |
| VIII. Runtime | Sin dependencias. Usa `color-mix()`, que el principio nombra | Pasa |
| IX. Storybook | Una historia por variante, tamaño y estado aplicable; auditoría en cero | Pasa |
| X. SemVer | Componente, tokens e icono nuevos: minor, `0.2.0`, con changelog | Pasa |
| Guías | Foco de peligro y Movimiento ya enmendados en las guías; los tokens nuevos se documentan en el Manual de marca | Pasa |

Re-check tras la fase 1: sin cambios. La tabla de variantes de la spec decía
`--color-link` para el terciario; research R1 muestra que no cumple en B2C y
la spec se ajustó para nombrar `--color-action-tertiary-text`, que es el token
que usaba la vista previa aprobada.

## Project Structure

### Documentation (this feature)

```text
specs/002-button/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── button-api.md
├── checklists/
│   └── requirements.md
└── tasks.md             # lo crea /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── api.ts                          # + export * from './components/Button'
├── foundations/
│   ├── primitives.css              # + --opacity-8, --opacity-12, --duration-800
│   └── semantic.css                # + 6 tokens Semantic, en Light, Dark, B2B y B2C
├── components/
│   ├── Icon/
│   │   ├── catalog.json            # + loader-circle
│   │   ├── catalog.generated.ts    # regenerado (41 iconos)
│   │   └── Icon.stories.tsx        # Catalog espera 41
│   └── Button/
│       ├── Button.tsx
│       ├── Button.module.css
│       ├── Button.stories.tsx
│       └── index.ts
└── docs/
    ├── BrandSamples.tsx            # + filas de los tokens nuevos
    └── foundations/icons.mdx       # menciona loader-circle

docs/guidelines/brand-identity.md   # + tokens nuevos en la tabla de color
CHANGELOG.md                        # 0.2.0
package.json                        # versión 0.2.0
```

**Structure Decision**: un solo proyecto de librería, con carpeta plana por
componente (decisión 0003). La categoría "Acciones" va en el `title` de la
historia.

## Complexity Tracking

Sin violaciones.
