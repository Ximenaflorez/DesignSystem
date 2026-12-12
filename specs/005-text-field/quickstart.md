# Quickstart: validar Field y TextField

## 1. Tipos y lint

```sh
npx tsc -b
npx eslint .
```

Esperado: sin errores. Estos usos hacen fallar `tsc`:

- `<TextField />` sin `label`.
- `<TextField label="Correo" optional />` sin `optionalLabel`.
- `<TextField label="Clave" type="password" />` (`password` no está en la unión).
- `<Field label="X" />` sin `children`.

## 2. Historias y auditoría

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH="d:\DesignSystem\node_modules\.cache\ms-playwright"
npx vitest run --project storybook src/components/TextField src/components/Field
```

| Historia | Comprueba |
| --- | --- |
| TextField Default | etiqueta conectada, ayuda como descripción, foco con `Tab` |
| Optional | marca `(opcional)` en el nombre; no `required` |
| Error | borde peligro, icono + texto, `aria-invalid` |
| Sizes | alturas 32 / 40 / 48 junto a Button |
| Themes | contraste etiqueta, ayuda, borde, error y foco |
| Disabled / ReadOnly | disabled no recibe foco; readOnly sí |
| Field WithSelect | label/ayuda/error conectados a un `<select>` |

## 3. Prueba manual

En Storybook, Formularios / TextField: clic en la etiqueta enfoca el campo;
`Tab` muestra el anillo; un lector anuncia etiqueta, ayuda, error y
opcional.

## 4. Build

```sh
npm run build
```

Esperado: `dist/types/api.d.ts` exporta `Field`, `TextField` y sus tipos;
`dist/styles.css` contiene `--color-border-control-hover`.
