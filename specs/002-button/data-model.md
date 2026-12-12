# Data model: Button

## ButtonProps

Extiende `ComponentPropsWithRef<'button'>`, menos `children`, `type` y
`disabled`, que se vuelven a declarar.

| Campo | Tipo | Default | Regla |
| --- | --- | --- | --- |
| `children` | `string` | — | Obligatorio. Texto de la etiqueta |
| `variant` | `ButtonVariant` | `'primary'` | `'primary' \| 'secondary' \| 'tertiary' \| 'danger'` |
| `size` | `ButtonSize` | `'md'` | `'sm' \| 'md' \| 'lg'` |
| `slotStart` | `IconName` | — | Icon decorativo antes de la etiqueta |
| `slotEnd` | `IconName` | — | Icon decorativo después de la etiqueta |
| `disabled` | `boolean` | `false` | Atributo nativo |
| `loading` | `boolean` | `false` | Si está presente, exige `loadingLabel` (research R5) |
| `loadingLabel` | `string` | — | Texto visible y anunciado durante la carga |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Igual que el nativo, con otro default |
| `ref` | `Ref<HTMLButtonElement>` | — | Se pasa al `<button>` |
| resto | atributos de `<button>` | — | Se reenvían; `className` se suma a las clases propias |

`children` es `string` y no `ReactNode` para que el botón no pueda quedar sin
texto ni recibir un nodo que rompa la etiqueta en una sola línea.

## Estados

| Estado | Atributos en el `<button>` | Cara visible | `onClick` de quien usa |
| --- | --- | --- | --- |
| reposo | — | normal | Se llama |
| deshabilitado | `disabled` | normal | No se llama (nativo) |
| carga | `aria-disabled="true"`, `aria-busy="true"` | carga | No se llama; `preventDefault()` |
| deshabilitado y carga | `disabled` | normal | No se llama |

Transiciones: reposo ↔ carga y reposo ↔ deshabilitado las controla quien usa
el botón con las props. Al pasar de reposo a carga, el foco y el ancho no
cambian (research R3 y R4).

## Tokens que consume

| Uso | Tokens |
| --- | --- |
| `primary` | `--color-action-primary*`, `--color-text-on-action*` |
| `danger` | `--color-danger*`, `--color-text-on-danger*`, `--color-focus-ring-danger` |
| `secondary` | `--color-text`, `--color-border-control`, `--color-action-subtle-hover`, `--color-action-subtle-active` |
| `tertiary` | `--color-action-tertiary-text`, `--color-action-subtle-hover`, `--color-action-subtle-active` |
| deshabilitado | `--color-surface-muted`, `--color-text-muted` |
| medidas | `--size-32/40/48`, `--space-4/8/12/16/20`, `--font-size-body-sm`, `--font-size-body`, `--line-height-body-sm`, `--line-height-body`, `--font-weight-semibold`, `--font-reading` |
| forma y foco | `--radius-pill`, `--border-width`, `--focus-ring-width`, `--focus-ring-offset`, `--color-focus-ring` |
| carga | `--duration-spin` |
