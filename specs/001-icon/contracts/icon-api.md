# Contrato público: Icon

## Exports desde `src/index.ts`

| Export | Clase | Descripción |
| --- | --- | --- |
| `Icon` | componente | Dibuja un icono del catálogo |
| `IconProps` | tipo | Props de `Icon` |
| `IconName` | tipo | Unión de los 40 nombres del catálogo |
| `IconSize` | tipo | `'sm' \| 'md' \| 'lg'` |
| `iconNames` | `readonly IconName[]` | Los nombres en el orden del catálogo |

Hoja de estilos publicada: `designsystem/styles.css` (tokens de Foundations y
estilos de los componentes).

## Props

`IconProps` extiende los atributos de `<svg>` menos `children`, `width`,
`height`, `viewBox`, `fill`, `stroke` y `role`, que fija el componente.

| Prop | Tipo | Default | Obligatoria |
| --- | --- | --- | --- |
| `name` | `IconName` | — | Sí |
| `size` | `IconSize` | `'md'` | No |
| `label` | `string` | — | No |
| `ref` | `Ref<SVGSVGElement>` | — | No |
| `className` | `string` | — | No; se suma a las clases propias |
| resto | atributos de `<svg>` | — | No; se reenvían |

## Salida en el DOM

Decorativo (`label` ausente o vacío):

```html
<svg class="icon icon--md" viewBox="0 0 24 24" fill="none" stroke="currentColor"
     stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
     aria-hidden="true">…</svg>
```

Con significado (`label="Advertencia"`):

```html
<svg class="icon icon--md" role="img" aria-label="Advertencia" …>…</svg>
```

Direccional: añade la clase `icon--directional`.

Los nombres de clase reales salen del CSS module y no son contrato.

## Lo que no es contrato

- La geometría interna de cada icono (puede cambiar al subir la versión de
  Lucide; se anota en el changelog).
- Los nombres de clase CSS.

## Cambios

- Agregar un icono o una prop opcional: minor.
- Quitar o renombrar un icono, una prop o un export: breaking (en `0.x`, sube
  el minor y va al changelog).
