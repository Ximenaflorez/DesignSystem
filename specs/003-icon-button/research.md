# Research: IconButton

## R1. Compartir código con Button

- **Decision**: `IconButton.tsx` importa el CSS module de Button y aplica sus
  clases `button`, la de la variante y `spinner`. Su propio CSS module
  añade `iconButton` y una clase por tamaño que fija el cuadrado y quita el
  relleno. La lógica de carga (unas cinco líneas) se repite en IconButton.
  Button no cambia.
- **Rationale**: variantes, estados, foco rojo en `danger`, deshabilitado y
  el giro del indicador quedan definidos en un solo sitio, así que un cambio
  en Button llega a IconButton sin copiar CSS. Es lo mismo que mostró la
  vista previa aprobada, que cargaba el CSS real de Button.
- **Alternatives considered**:
  - Copiar el CSS de Button: dos fuentes que se separan con el tiempo.
  - Extraer una base común en un tercer módulo: cambia Button sin necesidad
    y abre una carpeta que no es un componente.
  - Hacer de IconButton un modo de Button (`children` opcional): rompe el
    tipo de Button, que exige etiqueta visible.

## R2. Cuadrado y especificidad

- **Decision**: IconButton no aplica las clases de tamaño de Button (`sm`,
  `md`, `lg`), que dan relleno, alto mínimo y tamaño de letra. Usa las suyas:

  ```css
  .iconButton { padding-inline: 0; }
  .sm { inline-size: var(--size-32); block-size: var(--size-32); }
  .md { inline-size: var(--size-40); block-size: var(--size-40); }
  .lg { inline-size: var(--size-48); block-size: var(--size-48); }
  ```

- **Rationale**: sin las clases de tamaño de Button no hay dos reglas del
  mismo peso compitiendo, así que el orden en que se cargan las hojas no
  importa. El alto coincide con Button porque ambos usan `--size-32/40/48`
  (FR-006). `--radius-pill` de `.button` lo vuelve círculo.

## R3. Nombre accesible

- **Decision**: el `<button>` lleva `aria-label={label}`; en carga,
  `aria-label={loadingLabel}`. El Icon es decorativo, como ya hace Icon sin
  `label`. El tipo omite `children`, `aria-label` y `aria-labelledby` de los
  atributos de `<button>`.
- **Rationale**: no hay texto visible que pueda dar el nombre. Un texto
  oculto visualmente exigiría medidas de 1 px sueltas en el CSS
  (Principio II). Con un solo origen del nombre, el futuro Tooltip mostrará
  el mismo `label` (FR-013).
- **Alternatives considered**: `<span>` oculto visualmente con el texto
  (mejor para el traductor del navegador, pero necesita valores sueltos o una
  utilidad de Foundations que todavía no existe). Queda como posible mejora
  sin cambio de API.

TypeScript no comprueba en JSX los atributos con guion, así que omitir
`aria-label` del tipo no impide escribirlo. Por eso el `aria-label` propio va
después de `{...rest}` y siempre gana.

`label` vacío no lo puede impedir el tipo `string`; las historias comprueban
que el nombre no está vacío (SC-001).

## R4. Contraste

- **Decision**: no se mide de nuevo. El icono usa el mismo color que la
  etiqueta de Button sobre el mismo fondo.
- **Rationale**: research R1 de la spec 002 mide esos colores contra 4.5:1,
  que cubre el 3:1 que pide un icono (FR-005). La historia Themes repite la
  medida con los colores calculados, como en Button.

## R5. Carga

- **Decision**: igual que research R4 y R5 de la spec 002: `aria-disabled` y
  `aria-busy`, `preventDefault()` en el clic, y la unión de tipos que exige
  `loadingLabel` cuando aparece `loading`. Si llegan `disabled` y `loading`,
  gana `disabled`. En carga se renderiza `loader-circle` con la clase
  `spinner` de Button en lugar del icono.
- **Rationale**: el botón es cuadrado y de tamaño fijo, así que no hace falta
  apilar caras como en Button: cambiar el icono no cambia el tamaño (SC-004).

## R6. Tamaño del icono

- **Decision**: `sm`, `md` y `lg` pasan `size="sm"`, `"md"` y `"lg"` a Icon.
- **Rationale**: tabla de medidas de la spec. A diferencia de Button, `lg`
  usa el icono grande porque el icono es todo el contenido.

## R7. Historias y `title`

- **Decision**: `title: 'Acciones/IconButton'`. Textos de la tabla de voz de
  la spec.
