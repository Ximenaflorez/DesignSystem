# Data model: IconButton

## IconButtonProps

Extiende `ComponentPropsWithRef<'button'>`, menos `children`, `type`,
`disabled`, `aria-label` y `aria-labelledby`.

| Campo | Tipo | Default | Regla |
| --- | --- | --- | --- |
| `icon` | `IconName` | — | Obligatorio. Icono del catálogo |
| `label` | `string` | — | Obligatorio. Nombre accesible; futuro texto del tooltip |
| `variant` | `IconButtonVariant` | `'tertiary'` | `'primary' \| 'secondary' \| 'tertiary' \| 'danger'` |
| `size` | `IconButtonSize` | `'md'` | `'sm' \| 'md' \| 'lg'` |
| `disabled` | `boolean` | `false` | Atributo nativo |
| `loading` | `boolean` | `false` | Si está presente, exige `loadingLabel` |
| `loadingLabel` | `string` | — | Nombre durante la carga |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Igual que el nativo, con otro default |
| `ref` | `Ref<HTMLButtonElement>` | — | Se pasa al `<button>` |
| resto | atributos de `<button>` | — | Se reenvían; `className` se suma a las clases propias |

`IconButtonVariant` y `IconButtonSize` son alias de `ButtonVariant` y
`ButtonSize`, para que las dos uniones no se separen.

## Estados

| Estado | Atributos en el `<button>` | Icono | Nombre | `onClick` de quien usa |
| --- | --- | --- | --- | --- |
| reposo | `aria-label` | `icon` | `label` | Se llama |
| deshabilitado | `disabled`, `aria-label` | `icon` | `label` | No se llama (nativo) |
| carga | `aria-disabled="true"`, `aria-busy="true"`, `aria-label` | `loader-circle` girando | `loadingLabel` | No se llama; `preventDefault()` |
| deshabilitado y carga | `disabled`, `aria-label` | `icon` | `label` | No se llama |

## Tokens que consume

Los mismos de Button para variantes, deshabilitado, foco y carga
([data-model de la spec 002](../002-button/data-model.md)), más
`--size-32/40/48` para el cuadrado. No usa los tokens de letra ni de espacio.
