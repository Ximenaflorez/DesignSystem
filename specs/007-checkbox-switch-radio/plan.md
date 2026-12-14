# Implementation Plan: Checkbox, Switch y RadioGroup

**Branch**: `007-checkbox-switch-radio` | **Date**: 2026-12-14 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/007-checkbox-switch-radio/spec.md`

## Summary

Tres controles de formulario, fase 1, con la vista ya aprobada. Checkbox y
RadioGroup son nativos. Switch es un botón con rol de interruptor porque
`Enter` tiene que cambiarlo y el navegador no trae ese elemento. Ninguno se
envuelve en Field: la etiqueta de la opción va al lado. No hay tokens nuevos.

## Technical Context

**Language/Version**: TypeScript 5, React 19

**Primary Dependencies**: React, el catálogo `Icon` (`check`, `minus`, `circle-alert`), tokens de `src/foundations`

**Storage**: N/A

**Testing**: Historias de Storybook con `play` y la auditoría de accesibilidad (`npx storybook tools test run`)

**Target Platform**: Biblioteca de componentes, Storybook 11

**Project Type**: Librería de interfaz

**Performance Goals**: El cambio de marca se ve en el mismo gesto, sin espera

**Constraints**: Solo tokens existentes. Propiedades lógicas en el eje inline. Un grosor de borde. Radio de control en el cuadro y píldora en la pista, el círculo y el punto.

**Scale/Scope**: Tres componentes públicos, un tamaño cada uno

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Resultado |
| --- | --- |
| I. Spec antes de código | Pasa. Spec aprobada el 2026-12-14 |
| II. Tokens, sin hex suelto | Pasa. Cero tokens nuevos |
| III. WCAG 2.2 AA | Pasa. Nativo en casilla y radio. Switch declara el botón con rol, teclado y nombre |
| IV. API explícita, sin envolver Field | Pasa. Cada uno tiene su contrato. `optional` exige `optionalLabel` |
| V. Voz | Pasa. Sin cadenas fijas. Ejemplos en español, trato de tú |
| VI. Estados | Pasa. La spec marca hover, foco, disabled y error, y deja active y loading en no |
| VII. Carpeta por componente | Pasa. `Checkbox`, `Switch` y `RadioGroup`, cada uno con los cuatro archivos, export en `src/api.ts` |

Revisión post-diseño: igual. No hay violación.

## Project Structure

### Documentation (this feature)

```text
specs/007-checkbox-switch-radio/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/choice-controls.md
└── tasks.md
```

### Source Code (repository root)

```text
src/components/Checkbox/
src/components/Switch/
src/components/RadioGroup/
src/api.ts
```

**Structure Decision**: Tres carpetas públicas. El icono y el mensaje de error se repiten con el mismo patrón de Field, sin un cuarto componente.
