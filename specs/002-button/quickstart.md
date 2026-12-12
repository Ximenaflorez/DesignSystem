# Quickstart: validar Button

## Requisitos

- Dependencias instaladas (`npm install`).
- Acceso a `unpkg.com` solo para regenerar el catálogo de iconos.

## 1. Catálogo de iconos

```sh
node scripts/sync-icons.mjs
```

Esperado: `catalog.generated.ts` con 41 iconos, entre ellos `loader-circle`.

## 2. Tipos y lint

```sh
npx tsc -b
npx eslint .
```

Esperado: sin errores. Estos usos hacen fallar `tsc`:

- `<Button />`, sin `children`.
- `<Button loading>Guardar</Button>`, sin `loadingLabel`.
- `<Button variant="ghost">…</Button>`.

## 3. Historias y auditoría

```sh
npx storybook tools test run src/components/Button/Button.stories.tsx src/components/Icon/Icon.stories.tsx
```

Si el comando no encuentra el navegador de Playwright:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH="d:\DesignSystem\node_modules\.cache\ms-playwright"
npx vitest run --project storybook src/components/Button src/components/Icon
```

Esperado: todas pasan, con cero violaciones de accesibilidad. Las historias de
Button comprueban:

| Historia | Comprueba |
| --- | --- |
| Default | `type="button"`, una ejecución por clic, `Enter` y `Space`; no envía un formulario (US1, FR-001) |
| Variants | Las cuatro variantes con sus tokens de reposo (US2, FR-003, FR-004) |
| Themes | Variantes en Light y Dark, B2B y B2C; contraste de etiqueta, borde y foco (US2, SC-001) |
| Sizes | Altura mínima, relleno y tamaño de icono de `sm`, `md` y `lg` (US3, FR-008) |
| WithIcons | Orden de los slots, icono oculto y nombre accesible igual a la etiqueta (US4, FR-010) |
| RightToLeft | El slot de inicio queda a la derecha y la flecha se refleja (US4) |
| Loading | Sin ejecución, foco conservado, ancho igual, `aria-busy` y nombre "Guardando" (US5, FR-012, SC-003) |
| Disabled | Sin ejecución, sin foco con `Tab`, se anuncia deshabilitado (US6, FR-011) |
| LongLabel | Una sola línea dentro de una fila flexible estrecha (FR-009) |

Los contrastes de la tabla de research R1 se miden con los colores
calculados de cada historia de Themes.

## 4. Prueba manual de teclado

En Storybook, Acciones / Button: `Tab` llega al botón y muestra el anillo
(rojo en `danger`), `Enter` y `Space` lo activan, y al pasar a carga el foco
sigue en el botón.

## 5. Build de la librería

```sh
npm run build
```

Esperado: `dist/types/api.d.ts` exporta `Button`, `ButtonProps`,
`ButtonVariant` y `ButtonSize`; `dist/styles.css` contiene
`--color-border-control`.
