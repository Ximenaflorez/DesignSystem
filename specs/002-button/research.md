# Research: Button

## R1. Tokens nuevos y sus valores

- **Decision**: se crean estos tokens. Los valores son los de la vista previa
  que se aprobó con la spec.

  | Capa | Token | Light | Dark |
  | --- | --- | --- | --- |
  | Foundations | `--opacity-8` | `8%` | — |
  | Foundations | `--opacity-12` | `12%` | — |
  | Foundations | `--duration-800` | `800ms` | — |
  | Semantic | `--color-border-control` | `--color-neutral-600` | `--color-neutral-500` |
  | Semantic | `--color-action-subtle-hover` | `--color-text` al `--opacity-8` | igual, con el texto de Dark |
  | Semantic | `--color-action-subtle-active` | `--color-text` al `--opacity-12` | igual, con el texto de Dark |
  | Semantic | `--color-action-tertiary-text` | B2B `--color-teal-800`, B2C `--color-violet-800` | B2B `--color-teal-400`, B2C `--color-violet-300` |
  | Semantic | `--color-focus-ring-danger` | `--color-danger` | `--color-danger` |
  | Semantic | `--duration-spin` | `--duration-800` | — |

  Los fondos neutros se escriben con
  `color-mix(in srgb, var(--color-text) var(--opacity-8), transparent)`: un
  velo del color del texto que funciona sobre las tres superficies.

- **Rationale**: medidas del 2026-12-11, peor caso sobre las tres superficies
  del modo y, para el texto, también sobre los velos de hover y presionado:

  | Medida | Mínimo | Light | Dark |
  | --- | --- | --- | --- |
  | `--color-text` sobre superficie y velos | 4.5:1 | 11.97 | 9.03 |
  | `--color-border-control` contra superficies | 3:1 | 4.76 | 3.77 |
  | `--color-action-tertiary-text` B2B | 4.5:1 | 4.66 | 5.06 |
  | `--color-action-tertiary-text` B2C | 4.5:1 | 5.66 | 5.09 |
  | `--color-focus-ring-danger` contra superficies | 3:1 | 3.79 | 4.74 |

- **Alternatives considered**:
  - `--color-border` como borde de control: neutral 300 en Light no llega a
    3:1. El paso 500 tampoco (2.88 sobre neutral 200); por eso Light usa 600.
  - `--color-link` como texto del terciario, como decía la tabla de variantes
    de la spec: B2C baja a 3.64:1 en Light y 3.31:1 en Dark sobre los velos.
    Cambiar `--color-link` rompería su valor publicado (Principio X). La
    vista previa aprobada ya usaba el token propio; la spec se ajusta para
    nombrarlo.
  - Fondos neutros con pasos fijos de la escala neutral: harían falta tres
    pares por modo, uno por superficie.

## R2. Dónde se declaran los tokens que dependen de otro token

- **Decision**: `--color-action-subtle-hover`, `--color-action-subtle-active`
  y `--color-focus-ring-danger` se declaran en `:root` y otra vez en el bloque
  de Dark de `semantic.css`.
- **Rationale**: una custom property con `var()` se resuelve en el elemento
  donde se declara y su resultado se hereda ya calculado. Si solo estuviera
  en `:root`, un contenedor con `data-theme="dark"` heredaría el velo y el
  rojo de Light. `--color-action-tertiary-text` va en cada bloque de producto,
  como `--color-link`.
- **Alternatives considered**: declararlos en el CSS de Button (rompe el
  Principio VII: los tokens no viven en el componente).

## R3. Conservar el ancho al pasar a carga

- **Decision**: el `<button>` es un `inline-grid` con dos caras apiladas en la
  misma celda: la cara normal (slot de inicio, etiqueta, slot de fin) y la
  cara de carga (`loader-circle` y `loadingLabel`). La cara de carga se
  renderiza siempre que haya `loadingLabel`, aunque no esté cargando. La cara
  inactiva lleva `visibility: hidden`.
- **Rationale**: la celda mide lo que mide la cara más ancha, así que el botón
  no cambia de ancho al alternar (FR-012, SC-003). `visibility: hidden` saca
  la cara del árbol de accesibilidad, de modo que el nombre accesible es solo
  el texto visible.
- **Alternatives considered**: medir el ancho con JS y fijarlo en `style`
  (valor suelto en línea y un render extra); superponer el indicador sobre la
  etiqueta (no muestra `loadingLabel`, que la spec pide visible).

## R4. Carga: bloquear la acción sin perder el foco

- **Decision**: en `loading`, el botón lleva `aria-disabled="true"` y
  `aria-busy="true"`, no el atributo `disabled`. Un manejador propio de
  `onClick` llama a `event.preventDefault()` y no invoca el `onClick` de quien
  usa el botón. `Enter` y `Space` disparan `click` en un `<button>`, así que
  quedan cubiertos.
- **Rationale**: `disabled` saca el foco del botón (US5, escenario 2).
  `preventDefault` evita además que un `type="submit"` envíe el formulario.
  `aria-busy` es un atributo global válido en un botón.
- **Alternatives considered**: `pointer-events: none` (no bloquea el teclado).

Si llegan `disabled` y `loading` a la vez, gana `disabled`: atributo nativo,
sin `aria-busy` y con el aspecto de deshabilitado.

## R5. Tipo de `loadingLabel`

- **Decision**: las props de carga son una unión:

  ```ts
  | { loading?: false; loadingLabel?: string }
  | { loading: boolean; loadingLabel: string }
  ```

- **Rationale**: `loading={isSaving}` (un `boolean`) solo encaja en la segunda
  rama, así que TypeScript exige `loadingLabel` en cuanto aparece `loading`.
  Cumple "obligatoria si `loading`" sin un error en tiempo de ejecución.
- **Alternatives considered**: `loadingLabel` siempre opcional, con
  `children` como respaldo (anunciaría "Guardar cambios" mientras guarda).

## R6. Estados de color e interacción

- **Decision**: hover y presionado usan `:hover` y `:active` excluyendo
  `:disabled` y `[aria-disabled='true']`. Foco con `:focus-visible`. Sin
  `transition` de color (FR-015). Todas las variantes llevan un borde
  `transparent` de `--border-width`, y solo `secondary` lo colorea.
- **Rationale**: en carga el botón se queda con su color de reposo. El borde
  transparente mantiene el mismo tamaño en las cuatro variantes y en el modo
  de alto contraste de Windows se pinta, así que el contorno sigue visible.

## R7. Indicador de carga

- **Decision**: Button usa Icon con `name="loader-circle"` y le pasa una
  clase de su CSS module con
  `animation: <nombre> var(--duration-spin) linear infinite`. Con
  `prefers-reduced-motion: reduce`, la animación es `none`.
- **Rationale**: es la regla de Movimiento del Manual de marca. Spinner
  (fase 2) podrá reemplazarlo sin cambiar la API de Button.
- **Alternatives considered**: un SVG propio dentro de Button (duplica Icon).

## R8. Tamaño del icono en los slots

- **Decision**: `sm` pasa `size="sm"` a Icon; `md` y `lg`, `size="md"`.
- **Rationale**: es la tabla de medidas de la spec. El color sale de
  `currentColor`, que es el de la etiqueta (FR-010).

## R9. `loader-circle` en el catálogo de Icon

- **Decision**: se agrega a `catalog.json` en el grupo de estado, sin
  `directional`, y se regenera con `node scripts/sync-icons.mjs`. La historia
  Catalog de Icon pasa a esperar 41 iconos, y la página de Iconos lo
  menciona.
- **Rationale**: FR-017. Cuenta como un cambio minor del paquete.

## R10. Historias y `title`

- **Decision**: `title: 'Acciones/Button'`, igual que en la R8 de la spec 001.
