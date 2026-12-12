# Research: Field y TextField

## R1. Conectar etiqueta, ayuda y error sin ids de quien lo usa

- **Decision**: Field usa `useId()` y genera `id`, `labelId`, `descriptionId`
  y `errorId`. Con `React.Children.only` + `cloneElement` inyecta en el
  control: `id`, `disabled`, `aria-invalid`, `aria-required` (si no es
  opcional), `required` (HTML) y `aria-describedby` con la ayuda y el error
  en ese orden. La etiqueta usa `htmlFor={id}`.
- **Rationale**: Principio IV (compuesto con slots) y FR-001/FR-002. Evita
  que quien lo usa escriba ids.
- **Alternatives considered**: render prop `children={(props) => …}`
  (más verboso para el caso común); contexto React (exceso para un solo
  control).

## R2. Unión `optional` / `optionalLabel`

- **Decision**: igual que `external` / `newTabLabel` en Link:

  ```ts
  type OptionalProps =
    | { optional?: false; optionalLabel?: never }
    | { optional: true; optionalLabel: string };
  ```

- **Rationale**: FR-004. Sin texto fijo en el componente.

## R3. Espacio etiqueta → campo

- **Decision**:

  | Caso | Gap |
  | --- | --- |
  | Etiqueta → campo (sin ayuda) | `--space-4` |
  | Etiqueta → ayuda | `--space-4` |
  | Ayuda → campo | `--space-8` |
  | Campo → error | `--space-8` |

  En CSS: `.control { margin-block-start: var(--space-4) }` y
  `.description + .control { margin-block-start: var(--space-8) }` (o la
  clase equivalente del módulo).
- **Rationale**: decisión de la previa aprobada; alinea con el rango
  habitual de 4 px cuando no hay ayuda.

## R4. Token `--color-border-control-hover`

- **Decision**: Semantic, junto a `--color-border-control`:

  | Modo | Valor |
  | --- | --- |
  | Light | `--color-neutral-800` |
  | Dark | `--color-neutral-300` |

  No cambia entre B2B y B2C. Se documenta en el Manual de marca (tabla de
  bordes / controles). El hover del campo usa ese token; el error usa
  `--color-danger` y gana sobre el hover.
- **Rationale**: FR de estados; reutilizable por Checkbox, Select, etc.
- **Alternatives considered**: oscurecer con `color-mix` sobre el borde
  (menos predecible en contraste 3:1).

## R5. Inventario con una spec de dos componentes

- **Decision**: `missingChecks` reconoce una spec si el kebab del nombre
  coincide con la carpeta **o** si el markdown de la spec incluye el nombre
  en `**Componentes**: …` (lista separada por comas).
- **Rationale**: assumption de la spec; evita duplicar carpetas de spec.
- **Alternatives considered**: dos carpetas de spec que apunten al mismo
  plan (ruido); exigir solo TextField en el inventario (Field quedaría
  Pendiente aunque esté construido).

## R6. Historias

- **Decision**: TextField lleva las historias de estados, tamaños, temas,
  formulario y RTL. Field tiene una historia mínima con un `<select>`
  nativo (US5). `title: 'Formularios/TextField'` y
  `'Formularios/Field'`.
- **Rationale**: TextField es el caso visible; Field se valida como
  envoltorio.
