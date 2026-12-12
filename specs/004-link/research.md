# Research: Link

## R1. Tokens de subrayado y la regla de un solo grosor

- **Decision**: tres tokens Semantic en `:root` de `semantic.css`, junto a
  los de Forma:

  | Token | Sale de | Valor |
  | --- | --- | --- |
  | `--underline-width` | `--scale-1` | 1 px |
  | `--underline-width-hover` | `--scale-2` | 2 px |
  | `--underline-offset` | `--scale-2` | 2 px |

  No dependen del tema ni del producto, así que no se repiten en los
  bloques de Dark ni de B2C.
- **Rationale**: Forma dice que hay un solo grosor de borde y que el énfasis
  se marca con color. El subrayado no es un borde: es parte del texto, como
  el anillo de foco no es un borde. La guía se enmienda con un rol
  Subrayado y esa aclaración, para que el hover de 2 px no se lea como una
  excepción.
- **Alternatives considered**: reutilizar `--border-width` y
  `--focus-ring-width` (mezcla roles: cambiar el foco cambiaría el enlace);
  tokens de componente en `component.css` (otros textos subrayados, como un
  Text con enlaces en fase 2, los necesitan igual).

## R2. Estilo

- **Decision**:

  ```css
  .link {
    color: var(--color-link);
    text-decoration-line: underline;
    text-decoration-thickness: var(--underline-width);
    text-underline-offset: var(--underline-offset);
  }
  .link:hover, .link:active { text-decoration-thickness: var(--underline-width-hover); }
  .link:focus-visible {
    outline: var(--focus-ring-width) solid var(--color-focus-ring);
    outline-offset: var(--focus-ring-offset);
  }
  ```

  Sin `font-*`, `margin` ni `padding`: todo se hereda. `:visited` no se
  declara, así que conserva el color de `.link`.
- **Rationale**: el grosor del subrayado no cambia la caja del texto
  (SC-003). Es el CSS de la vista previa aprobada.

## R3. Pestaña nueva y su aviso

- **Decision**: con `external`, el `<a>` lleva `target="_blank"` y
  `rel="noopener noreferrer"`, puestos después de `{...rest}` para que no se
  pisen. El aviso es el `label` de Icon (`role="img"` con `aria-label`), que
  entra en el nombre accesible del enlace: la vista previa midió "lee la
  guía completa de accesibilidad del equipo se abre en una pestaña nueva".
- **Rationale**: un solo origen del aviso, visible como icono y audible como
  texto (FR-007). Las props son una unión, igual que la carga de Button:
  `{ external?: false; newTabLabel?: never } | { external: true; newTabLabel: string }`.
- **Alternatives considered**: texto oculto visualmente (necesita
  VisuallyHidden, que todavía no existe).

## R4. Icono pegado a la última palabra

- **Decision**: con `external`, el texto se parte en el último espacio. La
  última palabra y el icono van en un `<span>` con `white-space: nowrap`.
  El icono usa `size="sm"` y `margin-inline-start: var(--space-4)`.
- **Rationale**: FR-008. Como `children` es texto, partirlo es seguro.
- **Alternatives considered**: un carácter de unión de palabras antes del
  icono (los navegadores no lo respetan igual ante un elemento en línea).

## R5. Historias y `title`

- **Decision**: `title: 'Acciones/Link'`. Textos de la tabla de voz de la
  spec. Las historias no navegan: `href` apunta a `#` o a una sección de la
  historia, y el clic se previene donde se comprueba la activación.
