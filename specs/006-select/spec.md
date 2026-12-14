# Feature Specification: Select

**Feature Branch**: `006-select`

**Created**: 2026-12-13

**Status**: Aprobada el 2026-12-13

**Componentes**: Select

**Input**: User description: "El select nativo dentro de Field se ve cortado. Select es el componente de la lista; Field es la envoltura y se arma primero."

**Categoría en Storybook**: Formularios (decisión 0003). Fase 3, adelantada porque la lista del navegador no puede cumplir la forma aprobada.

## Propósito

**Select** elige una opción de una lista: país, estado, tipo de documento.
La lista sale del campo, con el mismo ancho, y se lee como una sola pieza.
La flecha gira al abrir y al cerrar.

**Field** no es un Select. Field pone la etiqueta, la ayuda y el error
alrededor del control. Select lo usa por fuera; adentro va el campo con la
flecha y la lista. Quien llena el formulario usa Select, no un Field con un
select del navegador.

Se adelantó la vista porque la lista del navegador queda con bordes
cuadrados, más ancha que el campo y con un anillo suelto. Esta spec fija esa
vista ya aprobada.

## Anatomía

1. **Etiqueta, ayuda y error**: los de Field, en el mismo orden y con los
   mismos espacios.
2. **Campo**: caja con el valor elegido, o un texto de espera si todavía no
   hay valor. El relleno de los dos lados es el mismo.
3. **Icono de inicio** (opcional): decorativo, antes del valor. Si no se
   pasa, no se muestra.
4. **Flecha**: al final del campo, con el mismo espacio que el lado de
   inicio. Apunta abajo cerrado y arriba abierto.
5. **Lista**: continúa el borde del campo. El campo pierde el radio de
   abajo; la lista lo cierra abajo. Mide exactamente el ancho del campo.
   La opción elegida usa el color de acción de la marca.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Elegir una opción de la lista (Priority: P1)

Quien llena un formulario abre el campo, ve las opciones pegadas al campo y
elige una. La lista no se siente cortada ni más ancha que el campo.

**Why this priority**: es la razón del componente. El select del navegador
no puede hacerlo.

**Independent Test**: se renderiza un Select "País" con Colombia elegida,
se abre, se comprueba que la lista mide lo mismo que el campo, que no hay
anillo exterior, que la flecha apunta arriba, y se elige México.

**Acceptance Scenarios**:

1. **Given** un Select cerrado, **When** se mira, **Then** se ve el valor,
   la flecha apunta abajo y el relleno de los dos lados es el mismo
   (`--space-12` en `sm` y `md`, `--space-16` en `lg`).
2. **Given** un Select, **When** se abre, **Then** el campo pierde el radio
   inferior, la lista sigue el mismo borde y cierra con radio abajo, y mide
   el mismo ancho y el mismo inicio horizontal que el campo.
3. **Given** un Select abierto, **When** se mira, **Then** no hay anillo de
   foco alrededor de solo el campo, y la flecha apunta arriba.
4. **Given** un Select abierto, **When** se elige una opción, **Then** el
   campo muestra esa opción, la lista se cierra y la flecha apunta abajo.
5. **Given** un Select abierto, **When** se mira la opción elegida, **Then**
   su fondo es `--color-action-primary` y su texto `--color-text-on-action`.
6. **Given** un Select sin valor y con texto de espera, **When** se mira,
   **Then** el texto de espera se ve en color secundario y no reemplaza la
   etiqueta.

---

### User Story 2 - Saber qué se pide y corregir un error (Priority: P1)

Quien elige ve la etiqueta y la ayuda antes de abrir, y si falta la opción
ve el error debajo, con icono y texto.

**Why this priority**: Select hereda el contrato de Field. Sin eso, la lista
bonita no se puede usar en un formulario.

**Independent Test**: un Select "País" con ayuda y error anuncia la etiqueta
como nombre y la ayuda y el error como descripción; el borde del campo y de
la lista es `--color-danger`.

**Acceptance Scenarios**:

1. **Given** un Select con etiqueta, **When** se hace clic en la etiqueta,
   **Then** el foco pasa al campo.
2. **Given** un Select con ayuda y error, **When** el lector llega al campo,
   **Then** anuncia la etiqueta como nombre y la ayuda y el error como
   descripción, en ese orden.
3. **Given** un Select con error, **When** se abre, **Then** el borde del
   campo y el de la lista son `--color-danger`, del mismo grosor.
4. **Given** un Select deshabilitado que también recibe error, **When** se
   mira, **Then** no se ve el error y no se puede abrir.

---

### User Story 3 - Moverse con el teclado (Priority: P1)

Quien no usa el puntero abre la lista, se mueve entre opciones y confirma o
cancela.

**Why this priority**: una lista que solo se abre con el puntero no cumple
el teclado del sistema.

**Independent Test**: con el foco en el campo, `Flecha abajo` abre la lista,
otra `Flecha abajo` pasa a la siguiente opción, `Enter` la elige y `Escape`
cierra sin cambiar el valor si no se confirmó.

**Acceptance Scenarios**:

1. **Given** el foco en el campo cerrado, **When** se pulsa `Flecha abajo` o
   `Flecha arriba`, **Then** la lista se abre y el foco queda en la opción
   elegida, o en la primera si no hay valor.
2. **Given** la lista abierta, **When** se pulsa `Flecha abajo` o `Flecha
   arriba`, **Then** el foco se mueve entre las opciones que se pueden
   elegir y no se sale de la lista dando la vuelta.
3. **Given** una opción enfocada, **When** se pulsa `Enter`, **Then** esa
   opción queda elegida y la lista se cierra.
4. **Given** la lista abierta, **When** se pulsa `Escape` o el foco sale del
   conjunto, **Then** la lista se cierra y el valor no cambia si no se
   confirmó.
5. **Given** una opción marcada como no elegible, **When** se recorre la
   lista, **Then** se ve y no se puede elegir.

---

### Edge Cases

- **Lista más ancha que el campo**: no ocurre. El texto largo de una opción
  se recorta con puntos suspensivos en el campo cerrado; en la lista puede
  pasar a la línea siguiente dentro del mismo ancho.
- **Sin opciones**: el campo se abre y la lista queda vacía.
- **Valor que no está en la lista**: se muestra el texto de espera.
- **Etiqueta, ayuda o error largos**: igual que Field; nada se recorta.
- **Ancho**: el campo ocupa el ancho de su contenedor.
- **Deshabilitado con error**: no se muestra el error y la lista no abre.
- **Clic fuera**: cierra la lista sin cambiar el valor.
- **Zoom al 200%**: altura, relleno y texto escalan; borde y radio siguen
  en px.
- **Derecha a izquierda**: etiqueta, valor y lista se alinean al inicio.
  La flecha sigue al final, que queda a la izquierda.
- **Formulario**: el valor elegido viaja con el nombre del campo.

## Requirements *(mandatory)*

### API de props

Select es Field más el control de la lista. Recibe las props de Field que
aplican a un dato de una opción. No se envuelve un Select en otro Field: la
etiqueta saldría dos veces.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `label`, `description`, `error`, `optional`, `optionalLabel`, `disabled` | — | — | Igual que en Field |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Altura del campo, igual que TextField |
| `options` | lista de opciones | — (obligatoria) | Cada opción tiene `value`, `label` y, si aplica, `disabled` |
| `value` | texto | — | Valor elegido. Si se pasa, quien lo usa controla el valor |
| `defaultValue` | texto | `''` | Valor inicial cuando Select guarda el valor |
| `onChange` | función | — | Recibe el valor nuevo al confirmar una opción |
| `placeholder` | texto | — | Texto de espera si no hay valor |
| `name` | texto | — | Nombre del dato en el formulario |
| `slotStart` | nombre de icono | — | Icono decorativo al inicio. Si no se pasa, no se muestra |

La flecha no es `slotEnd`: siempre está, y es la señal de que el campo abre
una lista.

### Variantes

Tres tamaños, los de TextField. No hay variantes de estilo.

| Tamaño | Altura mínima del campo | Relleno inline | Texto | Icono |
| --- | --- | --- | --- | --- |
| `sm` | `--size-32` | `--space-12` | `--font-size-body-sm` | `--icon-size-sm` |
| `md` | `--size-40` | `--space-12` | `--font-size-body` | `--icon-size-md` |
| `lg` | `--size-48` | `--space-16` | `--font-size-body` | `--icon-size-md` |

### Composición y medidas

| Pieza | Token |
| --- | --- |
| Etiqueta, ayuda, error y sus espacios | los de Field |
| Campo | fondo `--color-surface-raised`, borde `--border-width` de `--color-border-control`, radio `--radius-control` |
| Separación entre icono, valor y flecha | `--space-8` |
| Lista | mismo borde que el campo, radio solo abajo, relleno `--space-4` |
| Opción | altura mínima `--size-40`, relleno inline `--space-12` |
| Opción elegida | fondo `--color-action-primary`, texto `--color-text-on-action` |
| Opción bajo el puntero, si no está elegida | `--color-action-subtle-hover` |
| Flecha e icono de inicio | `--color-text-muted` |
| Texto de espera | `--color-text-muted` |

Al abrir, el radio inferior del campo pasa a 0 y el borde inferior del campo
no se dibuja, para que el borde de la lista sea uno solo. No hay sombra que
separe la lista del campo.

### Tokens nuevos

Ninguno. Usa los de Field y los de acción de marca.

### Estados

| Estado | Aplica | Cómo se ve | Cómo se anuncia |
| --- | --- | --- | --- |
| default | Sí | Campo cerrado, flecha abajo | Etiqueta como nombre, ayuda como descripción, rol cuadro combinado |
| hover | Sí | Borde `--color-border-control-hover` si no hay error ni está deshabilitado | Sin cambio |
| active | No | Abrir no es un estado de pulsación propio | — |
| focus, cerrado | Sí | Anillo del sistema alrededor del campo | Sin cambio |
| open | Sí | Lista unida al campo, flecha arriba, sin anillo exterior | Lista anunciada; la opción elegida queda indicada |
| disabled | Sí | Igual que el campo deshabilitado de Field; no abre | Deshabilitado |
| loading | No | La lista no carga sola | — |
| error | Sí | Borde `--color-danger` en el campo y en la lista; icono y texto de Field | Inválido; el error se lee después de la ayuda |

### Functional Requirements

- **FR-001**: Select DEBE componer Field para la etiqueta, la ayuda, el error,
  lo opcional y lo deshabilitado, con las mismas reglas que Field.
- **FR-002**: Select NO DEBE usar la lista del navegador. La lista es propia,
  del mismo ancho que el campo, unida por el borde y con radio solo abajo.
- **FR-003**: Con la lista abierta, el anillo de foco NO DEBE rodear solo el
  campo. La flecha DEBE girar 180° al abrir y volver al cerrar.
- **FR-004**: La opción elegida DEBE usar `--color-action-primary` y
  `--color-text-on-action`.
- **FR-005**: El campo DEBE ocupar el ancho de su contenedor y medir
  `--size-32`, `--size-40` o `--size-48` según `sm`, `md` y `lg`.
- **FR-006**: `slotStart` DEBE ser opcional. Si no se pasa, no hay icono de
  inicio y el relleno de los dos lados sigue simétrico, con la flecha dentro
  del relleno final.
- **FR-007**: El teclado DEBE abrir, recorrer, confirmar y cerrar la lista
  como en la historia 3. Una opción `disabled` se ve y no se elige.
- **FR-008**: Con `name`, el valor elegido DEBE viajar al enviar el
  formulario.
- **FR-009**: Select NO DEBE traer texto fijo. Etiqueta, ayuda, error, texto
  de espera y opciones llegan por props, en el idioma de la interfaz.
- **FR-010**: El clic en la etiqueta DEBE enfocar el campo.

### Key Entities

- **Opción**: `value` (dato que viaja), `label` (texto visible) y `disabled`
  (se ve y no se elige).
- **Valor elegido**: el `value` de una opción, o vacío si todavía no hay.

### Texto (voz y tono)

Select no trae cadenas. Ejemplos para las historias:

| Uso | Español | Inglés |
| --- | --- | --- |
| Etiqueta | País | Country |
| Ayuda | Elige el país de facturación. | Choose the billing country. |
| Texto de espera | Elige un país | Choose a country |
| Error | Elige un país de la lista. | Choose a country from the list. |

La etiqueta nombra el dato, en mayúscula de frase, sin dos puntos. El error
dice qué hacer, en trato de tú.

### Accesibilidad

1. **Elemento**: patrón APG de cuadro combinado solo de selección. El campo
   es un botón con `role="combobox"`; la lista es `listbox`; cada opción es
   un elemento con `role="option"` (no un botón). La etiqueta es la de Field,
   conectada al campo.
2. **Nombre accesible**: la etiqueta, con la marca de opcional si la hay.
3. **Descripción**: la ayuda y después el error.
4. **Estados anunciados**: obligatorio, inválido, deshabilitado, expandido y
   opción elegida (`aria-selected`). Una opción no disponible usa
   `aria-disabled`, no la semántica de botón deshabilitado.
5. **Teclado**: el de la historia 3 y del APG: abrir, recorrer, confirmar con
   `Enter` o `Space`, cerrar con `Escape`. `Tab` entra al campo y sale del
   conjunto. Un campo deshabilitado no recibe foco.
6. **Contraste**: los de Field para etiqueta, ayuda, error, borde y foco. La
   opción elegida, texto sobre `--color-action-primary`, 4.5:1.
7. **Sin depender del color**: la opción elegida se anuncia como elegida; el
   error lleva icono y texto.
8. **Objetivo**: altura mínima `--size-32` en el campo `sm`; cada opción
   mide al menos `--size-40`.
9. **Auditoría**: pendiente hasta una corrida real. No se documenta cero
   violaciones sin esa corrida.

## Conformidad con las guías

- **Manual de marca**: radio `--radius-control`, borde `--border-width`, color
  de acción para la opción elegida. El hover del campo cerrado no anima.
- **Voz y tono**: ejemplos en español e inglés, trato de tú.
- **Accesibilidad**: cubierta arriba.
- **Patrones y composición**: Field es el Stack de fuera. El icono de inicio
  es el mismo contrato opcional que Button (`slotStart`). La flecha es parte
  del control, no un slot.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Con la lista abierta, su ancho y su borde izquierdo coinciden
  con los del campo (0 px de diferencia, redondeado al píxel).
- **SC-002**: Con la lista abierta, el anillo de foco del campo no se dibuja
  y el radio inferior del campo es 0.
- **SC-003**: La flecha cambia de orientación al abrir y al cerrar.
- **SC-004**: La opción elegida usa el color de acción de la marca en los
  cuatro escenarios de tema y producto.
- **SC-005**: El campo mide lo mismo que Button en los tres tamaños.
- **SC-006**: El lector recibe la etiqueta como nombre. La auditoría de
  Storybook queda pendiente hasta una corrida real; entonces, cero
  violaciones.

## Assumptions

- Autorización de la usuaria el 2026-12-13, después de la vista previa: la
  lista unida al campo, del mismo ancho, sin borde exterior al abrir, y la
  flecha que gira. Los iconos de inicio y fin opcionales de Field y TextField
  (`slotStart` / `slotEnd`) ya quedaron en 0.6.0; Select solo añade icono de
  inicio. La flecha ocupa el fin.
- Field se construye primero. Select no reemplaza a Field.
- La historia de Field que muestra un select del navegador con "País" no es
  el componente de producto. El país se arma con Select.
- Combobox con búsqueda queda en Combobox, fase 3, y no entra aquí.
- No hay selección múltiple.
- La validación de "hace falta un valor" la decide el formulario: Select
  muestra el `error` que recibe.
