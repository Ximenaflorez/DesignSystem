# Tasks: IconButton

**Input**: `specs/003-icon-button/` (plan, research, data-model, contracts, quickstart)

**Tests**: las historias de Storybook con `play` son las pruebas (Principio IX).

## Phase 1: Setup

- [X] T001 Crear la carpeta `src/components/IconButton/` con `IconButton.tsx`, `IconButton.module.css`, `IconButton.stories.tsx` e `index.ts`

## Phase 2: Foundational

- [X] T002 Escribir en `src/components/IconButton/IconButton.module.css` las clases `.iconButton` (`padding-inline: 0`) y `.sm`, `.md`, `.lg` con `inline-size` y `block-size` de `--size-32`, `--size-40` y `--size-48` (research R2)
- [X] T003 Declarar en `src/components/IconButton/IconButton.tsx` los tipos `IconButtonVariant = ButtonVariant`, `IconButtonSize = ButtonSize` y `IconButtonProps`: `Omit<ComponentPropsWithRef<'button'>, 'children' | 'type' | 'disabled' | 'aria-label' | 'aria-labelledby'>`, con `icon: IconName` y `label: string` obligatorios y la unión de carga que exige `loadingLabel` "si está presente `loading`" (data-model)

## Phase 3: User Story 1 y 2 - Acción con icono y nombre accesible (P1)

**Independent Test**: "Cerrar" se activa una vez con clic, `Enter` y `Space`, no envía un formulario, se encuentra por rol y nombre, y el icono está oculto.

- [X] T004 [US1] Implementar `IconButton` en `src/components/IconButton/IconButton.tsx`: `<button>` con `type="button"` por defecto, clases `button` y variante de `../Button/Button.module.css` más `iconButton` y el tamaño propio, `variant` `'tertiary'` y `size` `'md'` por defecto, `aria-label={label}`, Icon decorativo con el tamaño igual a `size` (research R1, R3, R6)
- [X] T005 [US1] Reexportar `IconButton` y sus tipos en `src/components/IconButton/index.ts` y en `src/api.ts`
- [X] T006 [US1] Historia Default en `src/components/IconButton/IconButton.stories.tsx`: `tertiary`, `type="button"`, nombre "Cerrar", icono `aria-hidden`, tres ejecuciones con clic, `Enter` y `Space`, sin envío de formulario, foco con `Tab`
- [X] T007 [US2] Historia InContext en `src/components/IconButton/IconButton.stories.tsx`: cerrar en un panel y acciones de fila; cada botón con nombre no vacío (SC-001)

## Phase 4: User Story 3 - Jerarquía y tamaño (P2)

**Independent Test**: cuatro variantes con los tokens de Button, contraste en los cuatro escenarios, cuadrados de 32, 40 y 48 con el alto de Button.

- [X] T008 [P] [US3] Historia Variants: colores de fondo, borde y icono iguales a los tokens de Button
- [X] T009 [P] [US3] Historia Themes: Light y Dark, B2B y B2C; icono 3:1 sobre fondo efectivo en reposo, hover y presionado; borde y foco 3:1 (SC-002)
- [X] T010 [P] [US3] Historia Sizes: ancho y alto iguales a `--size-32/40/48`, icono sm, md y lg, mismo alto que un Button del mismo tamaño (FR-006)
- [X] T011 [P] [US3] Historia RightToLeft: `arrow-left` reflejada con `dir="rtl"`

## Phase 5: User Story 4 - Acción que tarda (P2)

- [X] T012 [US4] Carga en `src/components/IconButton/IconButton.tsx`: `aria-disabled` y `aria-busy`, `preventDefault()` sin llamar a `onClick`, `loader-circle` con la clase `spinner` de Button, `aria-label={loadingLabel}`; `disabled` gana sobre `loading` (research R5)
- [X] T013 [US4] Historia Loading: nombre "Descargando", `aria-busy`, sin ejecución, foco conservado y tamaño igual al pasar a carga (SC-004)

## Phase 6: User Story 5 - Acción no disponible (P3)

- [X] T014 [US5] Historia Disabled: `disabled`, sin foco con `Tab`, con una nota del motivo al lado

## Phase 7: Polish

- [X] T015 Comprobar que fallan en `tsc` los usos sin `label`, sin `icon`, con `aria-label`, con `children` y con `loading` sin `loadingLabel` (quickstart 1), con un archivo temporal que se borra
- [X] T016 Pasar `tsc -b`, `eslint .`, las historias de IconButton y Button y `npm run build` (quickstart)
- [X] T017 [P] Changelog 0.3.0 en `CHANGELOG.md`, versión 0.3.0 en `package.json` y estado en la página Inventario

## Dependencies

Setup → Foundational → US1/US2 → US3, US4 y US5 en cualquier orden → Polish.
T008 a T011 tocan solo historias y pueden hacerse en paralelo.

## Implementation Strategy

MVP: fases 1 a 3 (un IconButton nombrado que funciona con teclado). Luego
variantes y tamaños, carga y deshabilitado, cada uno con su historia.
