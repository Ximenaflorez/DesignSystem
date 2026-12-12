# Data model: Link

## LinkProps

Extiende `ComponentPropsWithRef<'a'>`, menos `children`, `href`, `target` y
`rel`.

| Campo | Tipo | Default | Regla |
| --- | --- | --- | --- |
| `href` | `string` | — | Obligatorio. Destino |
| `children` | `string` | — | Obligatorio. Texto que nombra el destino |
| `external` | `boolean` | `false` | Pestaña nueva, `rel="noopener noreferrer"` e icono |
| `newTabLabel` | `string` | — | Obligatorio si `external`; aviso para el lector de pantalla |
| `ref` | `Ref<HTMLAnchorElement>` | — | Se pasa al `<a>` |
| resto | atributos de `<a>` | — | Se reenvían; `className` se suma a la clase propia |

`target` y `rel` no se aceptan: los pone `external`.

## Estados

| Estado | Selector | Subrayado | Color |
| --- | --- | --- | --- |
| reposo | — | `--underline-width` | `--color-link` |
| hover | `:hover` | `--underline-width-hover` | `--color-link` |
| presionado | `:active` | `--underline-width-hover` | `--color-link` |
| foco | `:focus-visible` | `--underline-width` | `--color-link`, anillo `--color-focus-ring` |
| visitado | `:visited` | igual que reposo | `--color-link` |

## Tokens que consume

`--color-link`, `--color-focus-ring`, `--focus-ring-width`,
`--focus-ring-offset`, `--underline-width`, `--underline-width-hover`,
`--underline-offset`, `--space-4`.
