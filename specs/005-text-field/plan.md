# Implementation Plan: Field y TextField

**Branch**: `005-text-field` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/005-text-field/spec.md`

## Summary

Field envuelve un control con etiqueta, ayuda y error, y los conecta con
`useId` y `cloneElement` sin que quien lo usa escriba ids. TextField es Field
con un `<input>` de una línea (`text` | `email` | `tel` | `url`), tres
tamaños alineados con Button y estados hover, focus, disabled, error y solo
lectura. El plan añade `--color-border-control-hover`, documenta el token en
el Manual de marca, y ajusta el Inventario para que una spec con
`**Componentes**: Field, TextField` cuente para los dos.

## Technical Context

**Language/Version**: TypeScript 6 (`strict`), React 19

**Primary Dependencies**: Icon (`circle-alert`). Ninguna dependencia nueva.

**Storage**: N/A

**Testing**: historias de Storybook con `play`, con
`npx vitest run --project storybook`. Auditoría axe en modo error.

**Target Platform**: navegadores evergreen. Usa `:focus-visible`,
`:hover`, propiedades lógicas y `useId`.

**Project Type**: librería de componentes UI.

**Performance Goals**: N/A.

**Constraints**: Principios II, III, IV, V y VII. Sin transiciones. Sin
valores sueltos en el CSS module. Field es compuesto (slots/`children`),
TextField extiende el `<input>`.

**Scale/Scope**: 2 componentes, 1 token nuevo, 0 iconos nuevos, historias
de TextField (Field se cubre vía TextField y una historia con control
propio).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Cómo se cumple | Estado |
| --- | --- | --- |
| I. Librería | `Field` y `TextField` se exportan desde `src/api.ts` | Pasa |
| II. Tokens | `--color-border-control-hover` es Semantic; el CSS module solo usa `var()` | Pasa |
| III. Accesibilidad | `<label>` + `<input>` nativos; error con icono y texto; teclado documentado | Pasa |
| IV. Composición | Field es compuesto con `children`; TextField extiende el input, `ref` y rest al input | Pasa |
| V. Lógicas | `padding-inline`, `margin-inline`, `text-align: start` | Pasa |
| VI. Spec | Aprobada el 2026-12-11; `active` y `loading` marcados como no aplicables | Pasa |
| VII. Carpeta | `src/components/Field/` y `src/components/TextField/` con sus cuatro archivos | Pasa |
| VIII. Runtime | Sin dependencias nuevas | Pasa |
| IX. Storybook | Historias por estado aplicable; auditoría en cero | Pasa |
| X. SemVer | Componentes y token nuevos: minor `0.5.0`, con changelog | Pasa |
| Guías | Forma: el error cambia el color del borde, no el grosor. Color: documentar el hover del borde de control | Pasa |

Re-check tras la fase 1: sin cambios.

## Project Structure

### Documentation (this feature)

```text
specs/005-text-field/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── field-text-field-api.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── api.ts
├── foundations/
│   └── semantic.css              # + --color-border-control-hover (light/dark)
├── components/
│   ├── Field/
│   │   ├── Field.tsx
│   │   ├── Field.module.css
│   │   ├── Field.stories.tsx
│   │   └── index.ts
│   └── TextField/
│       ├── TextField.tsx
│       ├── TextField.module.css
│       ├── TextField.stories.tsx
│       └── index.ts
└── docs/
    ├── FoundationSamples.tsx     # + borde hover si aplica
    └── InventorySamples.tsx      # match por **Componentes**

docs/guidelines/brand-identity.md # Color: --color-border-control-hover
CHANGELOG.md                      # 0.5.0
package.json                      # 0.5.0
```

**Structure Decision**: dos carpetas (Principio VII). Storybook:
`title: 'Formularios/Field'` y `title: 'Formularios/TextField'`.

## Complexity Tracking

Sin violaciones.
