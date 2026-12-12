# Tasks: Link

**Input**: `specs/004-link/` (plan, research, data-model, contracts, quickstart)

**Tests**: las historias de Storybook con `play` son las pruebas (Principio IX).

## Phase 1: Setup

- [X] T001 Crear `src/components/Link/` con `Link.tsx`, `Link.module.css`, `Link.stories.tsx` e `index.ts`

## Phase 2: Foundational

- [X] T002 Añadir en `:root` de `src/foundations/semantic.css` `--underline-width: var(--scale-1)`, `--underline-width-hover: var(--scale-2)` y `--underline-offset: var(--scale-2)` (research R1)
- [X] T003 [P] Enmendar Forma en `docs/guidelines/brand-identity.md`: rol Subrayado con los tres tokens y la aclaración de que el subrayado no es un borde
- [X] T004 [P] Añadir las tres filas a `shapeSemantic` en `src/docs/FoundationSamples.tsx`

## Phase 3: User Story 1 - Ir a otro lugar (P1)

**Independent Test**: un Link en un párrafo es un enlace con destino, subrayado, del color de enlace, y recibe foco con `Tab`.

- [X] T005 [US1] Escribir `.link` y `:focus-visible` en `src/components/Link/Link.module.css` (research R2)
- [X] T006 [US1] Implementar `Link` en `src/components/Link/Link.tsx`: `<a>` con `href` y `children` "obligatorios", extiende `ComponentPropsWithRef<'a'>` menos `children`, `href`, `target` y `rel`
- [X] T007 [US1] Reexportar en `src/components/Link/index.ts` y en `src/api.ts`
- [X] T008 [US1] Historias Default, InParagraph y Themes en `src/components/Link/Link.stories.tsx`

## Phase 4: User Story 2 - Hover (P2)

- [X] T009 [US2] `:hover` y `:active` con `--underline-width-hover` en `Link.module.css`; historia Hover que mide grosor y caja

## Phase 5: User Story 3 - Pestaña nueva (P2)

- [X] T010 [US3] Unión de props `external` / `newTabLabel` "obligatorio si `external`", `target="_blank"` y `rel="noopener noreferrer"` después de `{...rest}`, última palabra e icono en un `<span>` sin salto (research R3, R4)
- [X] T011 [US3] Historias External, LongText y RightToLeft

## Phase 6: Polish

- [X] T012 Comprobar con un archivo temporal que fallan en `tsc` los usos inválidos del quickstart
- [X] T013 Pasar `tsc -b`, `eslint .`, las historias de Link y `npm run build`
- [X] T014 [P] Changelog 0.4.0 y versión 0.4.0 en `package.json`

## Dependencies

Setup → Foundational → US1 → US2 y US3 → Polish.
