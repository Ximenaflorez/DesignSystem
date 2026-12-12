# Quickstart: validar Link

## 1. Tipos y lint

```sh
npx tsc -b
npx eslint .
```

Esperado: sin errores. Estos usos hacen fallar `tsc`:

- `<Link>Ver la factura</Link>`, sin `href`.
- `<Link href="/f" />`, sin texto.
- `<Link href="https://…" external>Leer la guía</Link>`, sin `newTabLabel`.
- `<Link href="/f" target="_blank">Ver</Link>`.

## 2. Historias y auditoría

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH="d:\DesignSystem\node_modules\.cache\ms-playwright"
npx vitest run --project storybook src/components/Link
```

| Historia | Comprueba |
| --- | --- |
| Default | `<a>` con `href`, subrayado de `--underline-width`, color `--color-link`, foco con `Tab` (US1, FR-001 a FR-003) |
| InParagraph | Hereda tamaño, peso y familia del párrafo; sin margen ni relleno (FR-006) |
| Themes | `--color-link` 4.5:1 sobre las tres superficies y el foco 3:1, en los cuatro escenarios (SC-002) |
| Hover | El subrayado de `--underline-width-hover` en hover no mueve ni cambia el tamaño del texto (US2, SC-003) |
| External | `target="_blank"`, `rel="noopener noreferrer"`, icono del color del enlace y nombre con el aviso (US3, FR-007) |
| LongText | En una columna estrecha, el icono queda en la misma línea que la última palabra (FR-008) |
| RightToLeft | El icono queda a la izquierda del texto y se refleja (US3) |

## 3. Prueba manual

En Storybook, Acciones / Link: `Tab` llega al enlace y muestra el anillo,
`Enter` lo sigue, y un lector de pantalla anuncia el aviso de pestaña nueva.

## 4. Build

```sh
npm run build
```

Esperado: `dist/types/api.d.ts` exporta `Link` y `LinkProps`;
`dist/styles.css` contiene `--underline-width`.
