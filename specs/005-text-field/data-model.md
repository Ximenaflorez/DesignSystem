# Data model: Field y TextField

## FieldProps

Contrato explícito (componente compuesto). No extiende un único elemento.

| Campo | Tipo | Default | Regla |
| --- | --- | --- | --- |
| `label` | `string` | — | Obligatorio. Etiqueta visible y nombre accesible |
| `description` | `string` | — | Ayuda entre etiqueta y control |
| `error` | `string` | — | Si existe, el control queda inválido y se muestra el mensaje |
| `optional` | `boolean` | `false` | Marca de opcional; el control no es obligatorio |
| `optionalLabel` | `string` | — | Obligatorio si `optional` |
| `disabled` | `boolean` | `false` | Pasa al control; oculta el error |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Altura de la superficie en input, select y textarea |
| `children` | `ReactElement` | — | Un solo control |
| `className` | `string` | — | Clase del contenedor Stack |

## TextFieldProps

Extiende `ComponentPropsWithRef<'input'>`, menos `children`, `type`,
`disabled`, `readOnly`, `size` (el HTML `size` numérico se omite a favor del
eje de tamaño del sistema). Incluye las props de Field excepto `children`.

| Campo | Tipo | Default | Regla |
| --- | --- | --- | --- |
| props de Field | — | — | Sin `children` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Altura y tipografía del campo |
| `type` | `'text' \| 'email' \| 'tel' \| 'url'` | `'text'` | Tipo de dato |
| `readOnly` | `boolean` | `false` | Enfocable y copiable; no editable |
| `ref` | `Ref<HTMLInputElement>` | — | Al `<input>` |
| resto | atributos de `<input>` | — | Al `<input>`; `className` al input |

## Estados del campo (TextField)

| Estado | Selector / prop | Borde | Fondo / texto |
| --- | --- | --- | --- |
| reposo | — | `--color-border-control` | raised / text |
| hover | `:hover` | `--color-border-control-hover` | igual |
| foco | `:focus-visible` | sin cambio; anillo sistema | igual |
| error | `aria-invalid` / `error` | `--color-danger` | igual + mensaje |
| disabled | `disabled` | `--color-border` | muted / text-muted |
| solo lectura | `readOnly` | como reposo | como reposo |

## Tokens que consume

`--color-text`, `--color-text-muted`, `--color-danger-text`,
`--color-danger`, `--color-surface-raised`, `--color-surface-muted`,
`--color-border`, `--color-border-control`, `--color-border-control-hover`,
`--color-focus-ring`, `--focus-ring-width`, `--focus-ring-offset`,
`--border-width`, `--radius-control`, `--space-4`, `--space-8`,
`--space-12`, `--space-16`, `--size-32`, `--size-40`, `--size-48`,
`--font-size-body`, `--font-size-body-sm`, `--line-height-body`,
`--line-height-body-sm`, `--font-weight-semibold`, `--font-weight-regular`,
`--font-reading`, `--icon-size-sm`.
