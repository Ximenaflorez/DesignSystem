# Tasks: Field y TextField

**Input**: `specs/005-text-field/` (plan, research, data-model, contracts, quickstart)

**Tests**: las historias de Storybook con `play` son las pruebas (Principio IX).

## Phase 1: Setup

- [X] T001 Crear `src/components/Field/` con `Field.tsx`, `Field.module.css`, `Field.stories.tsx` e `index.ts`
- [X] T002 Crear `src/components/TextField/` con `TextField.tsx`, `TextField.module.css`, `TextField.stories.tsx` e `index.ts`

## Phase 2: Foundational

- [X] T003 Añadir `--color-border-control-hover` en Light y Dark de `src/foundations/semantic.css` (research R4)
- [X] T004 [P] Documentar el token en `docs/guidelines/brand-identity.md` (tabla de bordes / controles)
- [X] T005 [P] Ajustar `missingChecks` en `src/docs/InventorySamples.tsx` para reconocer `**Componentes**:` (research R5)

## Phase 3: User Story 1 - Escribir un dato (P1) + Field

- [X] T006 [US1] Implementar `Field` (Stack, etiqueta, ayuda, opcional, `useId` + `cloneElement`) en `Field.tsx` / `Field.module.css` (research R1–R3)
- [X] T007 [US1] Implementar `TextField` con `<input>`, `size`, `type` y reenvío de `ref`/rest al input
- [X] T008 [US1] Reexportar ambos en sus `index.ts` y en `src/api.ts`
- [X] T009 [US1] Historias TextField: Default, Optional, WithDescription, Themes; historia Field WithSelect

## Phase 4: User Story 2 - Error (P1)

- [X] T010 [US2] Error con `circle-alert`, borde `--color-danger`, `aria-invalid` y `aria-describedby`; historia Error

## Phase 5: User Stories 3–4 - Tamaños y disabled/readOnly

- [X] T011 [US3] Historias Sizes (junto a Button) y Hover
- [X] T012 [US4] Historias Disabled y ReadOnly

## Phase 6: Polish

- [X] T013 Historias InForm y RightToLeft
- [X] T014 Comprobar con un archivo temporal que fallan en `tsc` los usos inválidos del quickstart
- [X] T015 Pasar `tsc -b`, `eslint .`, las historias de Field y TextField y `npm run build`
- [X] T016 [P] Changelog 0.5.0 y versión 0.5.0 en `package.json` (incluye `Field` y `TextField`)

## Dependencies

Setup → Foundational → US1 → US2 → US3/US4 → Polish.
