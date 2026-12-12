# Implementation Plan: Link

**Branch**: `004-link` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/004-link/spec.md`

## Summary

Link renderiza un `<a>` nativo, siempre subrayado en `--color-link`, que
hereda la letra del texto que lo rodea. En hover y presionado el subrayado
pasa de 1 a 2 px. Con `external` abre una pestaña nueva con
`rel="noopener noreferrer"` y muestra `external-link` con `newTabLabel` como
texto alternativo, pegado a la última palabra para que nunca quede solo en
una línea. El plan añade tres tokens Semantic de subrayado y los documenta en
el Manual de marca y en la página de Forma.

## Technical Context

**Language/Version**: TypeScript 6 (`strict`), React 19

**Primary Dependencies**: Icon (spec 001). Ninguna dependencia nueva.

**Storage**: N/A

**Testing**: historias de Storybook con `play`, con
`npx vitest run --project storybook`. Auditoría axe en modo error.

**Target Platform**: navegadores evergreen. Usa `text-decoration-thickness`,
`text-underline-offset`, `:focus-visible` y `:dir()`.

**Project Type**: librería de componentes UI.

**Performance Goals**: N/A.

**Constraints**: Principios II, III, IV, V y VII. Sin transiciones. Sin
valores sueltos en el CSS module.

**Scale/Scope**: 1 componente, 3 tokens, 0 iconos nuevos, 7 historias.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Cómo se cumple | Estado |
| --- | --- | --- |
| I. Librería | `Link` se exporta desde `src/api.ts` | Pasa |
| II. Tokens | Los tokens nuevos son roles Semantic que apuntan a `--scale-1` y `--scale-2`; el CSS module solo usa `var()` | Pasa |
| III. Accesibilidad | `<a href>` nativo; subrayado siempre (1.4.1); aviso de pestaña nueva (3.2.5); `Space` marcado como no aplicable en la spec | Pasa |
| IV. Composición | Extiende `<a>`, acepta `ref` y reenvía el resto. `external` es un booleano de comportamiento, no de variante | Pasa |
| V. Lógicas | `margin-inline-start` del icono; el icono se refleja con `:dir(rtl)` desde Icon | Pasa |
| VI. Spec | Aprobada el 2026-12-11; `disabled`, `loading` y `error` marcados como no aplicables | Pasa |
| VII. Carpeta | `src/components/Link/` con sus cuatro archivos; los tokens en `src/foundations` | Pasa |
| VIII. Runtime | Sin dependencias | Pasa |
| IX. Storybook | Una historia por estado aplicable; auditoría en cero | Pasa |
| X. SemVer | Componente y tokens nuevos: minor, `0.4.0`, con changelog | Pasa |
| Guías | Forma dice "un solo grosor de borde". El subrayado no es un borde, como el anillo de foco; la guía se enmienda para decirlo y nombrar los roles (research R1) | Pasa con enmienda |

Re-check tras la fase 1: sin cambios.

## Project Structure

### Documentation (this feature)

```text
specs/004-link/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── link-api.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── api.ts                          # + export * from './components/Link'
├── foundations/
│   └── semantic.css                # + --underline-width, --underline-width-hover, --underline-offset
├── components/
│   └── Link/
│       ├── Link.tsx
│       ├── Link.module.css
│       ├── Link.stories.tsx
│       └── index.ts
└── docs/
    └── FoundationSamples.tsx       # + filas de subrayado en Forma

docs/guidelines/brand-identity.md   # Forma: rol Subrayado
CHANGELOG.md                        # 0.4.0
package.json                        # versión 0.4.0
```

**Structure Decision**: carpeta plana por componente (decisión 0003);
`title: 'Acciones/Link'`.

## Complexity Tracking

Sin violaciones.
