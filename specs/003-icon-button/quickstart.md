# Quickstart: validar IconButton

## Requisitos

- Dependencias instaladas (`npm install`).

## 1. Tipos y lint

```sh
npx tsc -b
npx eslint .
```

Esperado: sin errores. Estos usos hacen fallar `tsc`:

- `<IconButton icon="x" />`, sin `label`.
- `<IconButton label="Cerrar" />`, sin `icon`.
- `<IconButton icon="x" label="Cerrar">Cerrar</IconButton>`.
- `<IconButton icon="download" label="Descargar" loading />`, sin
  `loadingLabel`.

TypeScript no revisa en JSX los atributos con guion, así que
`aria-label="Otro"` compila. IconButton escribe su `aria-label` después de
reenviar el resto, así que el nombre sigue siendo `label`.

## 2. Historias y auditoría

```sh
npx storybook tools test run src/components/IconButton/IconButton.stories.tsx
```

Si el comando no encuentra el navegador de Playwright:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH="d:\DesignSystem\node_modules\.cache\ms-playwright"
npx vitest run --project storybook src/components/IconButton src/components/Button
```

Esperado: todas pasan, con cero violaciones de accesibilidad. Las historias de
IconButton comprueban:

| Historia | Comprueba |
| --- | --- |
| Default | `tertiary`, `type="button"`, nombre "Cerrar", icono oculto, una ejecución por clic, `Enter` y `Space`; no envía un formulario (US1, US2, FR-001 a FR-003) |
| Variants | Las cuatro variantes con los tokens de Button (US3, FR-004) |
| Themes | Variantes en Light y Dark, B2B y B2C; contraste del icono, borde y foco (US3, SC-002) |
| Sizes | Cuadrados de 32, 40 y 48 con icono sm, md y lg; mismo alto que Button (US3, FR-006) |
| RightToLeft | La flecha se refleja y el botón no cambia (edge case) |
| Loading | Sin ejecución, foco conservado, tamaño igual, `aria-busy` y nombre "Descargando" (US4, FR-009, SC-004) |
| Disabled | Sin ejecución, sin foco con `Tab`, se anuncia deshabilitado (US5, FR-008) |
| InContext | Cerrar en un panel y acciones de fila, cada una con su nombre (SC-001) |

## 3. Prueba manual de teclado

En Storybook, Acciones / IconButton: `Tab` llega al botón y muestra el anillo
(rojo en `danger`), `Enter` y `Space` lo activan, al pasar a carga el foco
sigue en el botón, y un lector de pantalla anuncia el nombre y no el icono.

## 4. Build de la librería

```sh
npm run build
```

Esperado: `dist/types/api.d.ts` exporta `IconButton`, `IconButtonProps`,
`IconButtonVariant` e `IconButtonSize`.
