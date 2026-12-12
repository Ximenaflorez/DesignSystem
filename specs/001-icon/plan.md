# Implementation Plan: Icon

**Branch**: `001-icon` | **Date**: 2026-12-10 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-icon/spec.md`

## Summary

Icon dibuja uno de los 40 iconos de Lucide del catálogo, en línea, con
`--icon-size-sm/md/lg` y `currentColor`. Los SVG se copian de `lucide-static`
1.89.0 con un script de desarrollo sin dependencias, que escribe un módulo
TypeScript con la geometría de cada icono. Icon renderiza un `<svg>` en línea
con esa geometría; no usa `innerHTML`. Al ser el primer componente, este plan
también crea el entry de la librería (`src/index.ts`), el build en modo
librería y activa la auditoría de accesibilidad como bloqueante.

## Technical Context

**Language/Version**: TypeScript 6 (`strict`), React 19

**Primary Dependencies**: ninguna nueva de runtime. Storybook 11 (CSF
Factories, addon-a11y, addon-vitest) ya instalado como devDependency.

**Storage**: N/A. El catálogo es un módulo TypeScript generado.

**Testing**: historias de Storybook con `play`, ejecutadas con
`npx storybook tools test run` (Vitest en navegador con Playwright), y
auditoría axe del addon-a11y en modo error.

**Target Platform**: navegadores evergreen (Chrome, Edge, Firefox, Safari de
los últimos dos años). Usa `:dir()`.

**Project Type**: librería de componentes UI.

**Performance Goals**: cada icono pesa solo su geometría (unos cientos de
bytes). El catálogo completo de 40 iconos queda por debajo de 10 KB sin
comprimir.

**Constraints**: Principios II, IV, V y VIII. Sin dependencias de runtime;
sin `innerHTML`; sin valores CSS sueltos.

**Scale/Scope**: 1 componente, 40 iconos, 6 historias.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Cómo se cumple | Estado |
| --- | --- | --- |
| I. Librería | Se crea `src/index.ts` y el build de Vite en modo librería; Icon es el primer export | Pasa |
| II. Tokens | El CSS module solo usa `var(--icon-size-*)` y palabras clave. La geometría del SVG (coordenadas en su lienzo de 24) es dibujo, no una medida de layout; ver research R4 | Pasa, con nota |
| III. Accesibilidad | Decorativo con `aria-hidden`; con `label`, `role="img"` y `aria-label`. Auditoría en modo error | Pasa |
| IV. Composición | `size` es unión de strings; extiende atributos de `<svg>`, acepta `ref`, reenvía el resto | Pasa |
| V. Lógicas | No hay propiedades del eje inline físicas. El reflejo RTL usa `:dir(rtl)` | Pasa |
| VI. Spec | Spec aprobada el 2026-12-10, con estados aplicables y no aplicables | Pasa |
| VII. Carpeta | `src/components/Icon/` con `Icon.tsx`, `Icon.module.css`, `Icon.stories.tsx`, `index.ts`, más el catálogo generado | Pasa |
| VIII. Runtime | Sin dependencias nuevas. El script de copia usa solo Node | Pasa |
| IX. Storybook | Historias por variante y caso; auditoría en cero | Pasa |
| X. SemVer | Primer export: versión `0.1.0` y changelog inicial | Pasa |
| Guías | Conformidad declarada en la spec. La regla de iconos de `brand-identity.md` se enmendó al aprobar la spec | Pasa |

Re-check tras la fase 1: sin cambios. No hay violaciones que justificar.

## Project Structure

### Documentation (this feature)

```text
specs/001-icon/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── icon-api.md
└── tasks.md             # lo crea /speckit-tasks
```

### Source Code (repository root)

```text
scripts/
└── sync-icons.mjs                 # copia los SVG de lucide-static y genera el catálogo

src/
├── index.ts                       # entry público: tokens + Icon
├── components/
│   └── Icon/
│       ├── Icon.tsx
│       ├── Icon.module.css
│       ├── Icon.stories.tsx
│       ├── index.ts
│       ├── catalog.json           # lista revisada: nombre, direccional, versión de Lucide
│       ├── catalog.generated.ts   # geometría generada; no se edita a mano
│       └── LICENSE-lucide.txt     # aviso ISC de Lucide
└── foundations/                   # sin cambios

tsconfig.lib.json                  # declaraciones de tipos para el paquete
vite.config.ts                     # se añade build.lib
package.json                       # exports, types, sideEffects, versión 0.1.0
CHANGELOG.md                       # nuevo
.storybook/preview.tsx             # a11y en modo error
```

**Structure Decision**: un solo proyecto de librería. Cada componente en su
carpeta plana (Principio VII, decisión 0003); la categoría "Contenido" va en
el `title` de la historia.

## Complexity Tracking

Sin violaciones.
