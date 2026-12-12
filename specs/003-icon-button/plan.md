# Implementation Plan: IconButton

**Branch**: `003-icon-button` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/003-icon-button/spec.md`

## Summary

IconButton renderiza un `<button>` nativo cuadrado y redondo con un solo Icon
centrado. Reutiliza las clases del CSS module de Button para variantes,
estados, foco, deshabilitado e indicador de carga, y su propio CSS module solo
lo vuelve cuadrado y sin relleno. El nombre accesible llega por `aria-label`
desde `label` o, en carga, desde `loadingLabel`. No hay tokens ni iconos
nuevos.

## Technical Context

**Language/Version**: TypeScript 6 (`strict`), React 19

**Primary Dependencies**: Icon (spec 001) y el CSS module de Button
(spec 002). Ninguna dependencia nueva.

**Storage**: N/A

**Testing**: historias de Storybook con `play`, con
`npx storybook tools test run` o, si no encuentra el navegador, con
`npx vitest run --project storybook`. Auditoría axe en modo error.

**Target Platform**: navegadores evergreen. Usa `color-mix()` y
`:focus-visible`, igual que Button.

**Project Type**: librería de componentes UI.

**Performance Goals**: N/A. El tamaño es fijo por CSS.

**Constraints**: Principios II, III, IV, V y VII. Sin transiciones de color.
Sin valores sueltos en el CSS module.

**Scale/Scope**: 1 componente, 0 tokens, 0 iconos nuevos, 8 historias.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Cómo se cumple | Estado |
| --- | --- | --- |
| I. Librería | `IconButton` se exporta desde `src/api.ts` | Pasa |
| II. Tokens | Sin tokens nuevos. El CSS module solo usa `var()` de tamaños existentes y `0` | Pasa |
| III. Accesibilidad | `<button>` nativo; nombre obligatorio por tipos; icono oculto; carga con `aria-busy` y foco conservado; contraste heredado de Button (research R4); prueba manual en quickstart | Pasa |
| IV. Composición | `variant` y `size` son uniones; `disabled` y `loading` booleanos de estado; extiende `<button>`, acepta `ref` y reenvía el resto. Sin `children`: el contenido es un icono por nombre | Pasa |
| V. Lógicas | `padding-inline`, `inline-size`, `block-size` | Pasa |
| VI. Spec | Aprobada el 2026-12-11 con sus estados; `error` marcado como no aplicable | Pasa |
| VII. Carpeta | `src/components/IconButton/` con sus cuatro archivos. Importa el CSS module de Button desde su propio módulo (research R1) | Pasa |
| VIII. Runtime | Sin dependencias | Pasa |
| IX. Storybook | Una historia por variante, tamaño y estado aplicable; auditoría en cero | Pasa |
| X. SemVer | Componente nuevo: minor, `0.3.0`, con changelog | Pasa |
| Guías | Usa los roles y el Movimiento de Button; no cierra decisiones abiertas | Pasa |

Re-check tras la fase 1: sin cambios.

## Project Structure

### Documentation (this feature)

```text
specs/003-icon-button/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── icon-button-api.md
├── checklists/
│   └── requirements.md
└── tasks.md             # lo crea /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── api.ts                          # + export * from './components/IconButton'
└── components/
    └── IconButton/
        ├── IconButton.tsx          # importa también ../Button/Button.module.css
        ├── IconButton.module.css   # cuadrado, sin relleno
        ├── IconButton.stories.tsx
        └── index.ts

CHANGELOG.md                        # 0.3.0
package.json                        # versión 0.3.0
```

**Structure Decision**: un solo proyecto de librería, con carpeta plana por
componente (decisión 0003). La categoría "Acciones" va en el `title` de la
historia. Button no cambia.

## Complexity Tracking

Sin violaciones.
