# Quickstart: validar Icon

## Requisitos

- Dependencias instaladas (`npm install`).
- Acceso a `unpkg.com` solo si se vuelve a ejecutar el script de iconos.

## 1. Regenerar el catálogo (solo al agregar un icono)

```sh
node scripts/sync-icons.mjs
```

Esperado: escribe `catalog.generated.ts` con 40 iconos y `LICENSE-lucide.txt`.
Con un nombre inexistente en `catalog.json`, termina con error y no escribe.

## 2. Tipos y lint

```sh
npx tsc -b
npx eslint .
```

Esperado: sin errores. `<Icon name="no-existe" />` en un archivo de prueba hace
fallar `tsc`.

## 3. Historias y auditoría

```sh
npx storybook tools test run src/components/Icon/Icon.stories.tsx
```

Si el comando no encuentra el navegador de Playwright, la alternativa
equivalente es `npx vitest run --project storybook src/components/Icon`.

Esperado: todas las historias pasan, con cero violaciones de accesibilidad.
Las historias cubren:

| Historia | Comprueba |
| --- | --- |
| Default | Tamaño `md` por defecto y oculto a la accesibilidad (US1, FR-005) |
| Sizes | Los tres lienzos miden sus tokens (US2, SC-001) |
| WithLabel | Se expone como imagen con el nombre dado (US3, FR-006) |
| InheritsColor | El trazo toma el color de texto, apagado, peligro y acción (US1, SC-004) |
| RightToLeft | Un direccional se refleja y uno no direccional no (US4, FR-008) |
| Catalog | Los 40 iconos con su nombre, por grupo (FR-014) |

## 4. Revisión visual

Abrir Storybook en Contenido / Icon. La historia InheritsColor muestra el
mismo grupo de iconos en Light y en Dark, y en B2B y B2C: el icono sigue el
color del texto en todos los casos.

## 5. Build de la librería

```sh
npm run build
```

Esperado: `dist/` contiene el JS de la librería, una sola hoja CSS y las
declaraciones de tipos. `react` no está incluido en el bundle.
