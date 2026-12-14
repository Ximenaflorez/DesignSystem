# Feature Specification: Field y TextField

**Feature Branch**: `005-text-field`

**Created**: 2026-12-11

**Status**: Aprobada el 2026-12-11

**Componentes**: Field, TextField

**Input**: User description: "Seguimos con Field + TextField en una sola spec."

**Categoría en Storybook**: Formularios (decisión 0003). Fase 1.

## Propósito

**Field** pone alrededor de un control lo que lo hace entendible: la
etiqueta, la ayuda y el mensaje de error. Los conecta con el control para que
el lector de pantalla los anuncie, sin que quien lo usa escriba ids. Es la
base de TextField y, después, de Checkbox, RadioGroup y Switch.

**TextField** es Field con un campo de texto de una línea: nombre, correo,
teléfono, dirección web. Es lo que se usa en un formulario; Field queda para
los controles que no tienen componente propio todavía.

Se especifican juntos porque Field solo, sin control, no se puede ver ni
aprobar.

## Anatomía

1. **Etiqueta** (obligatoria): nombra el dato. Siempre visible; un
   placeholder no la reemplaza.
2. **Marca de opcional**: "(opcional)" después de la etiqueta, solo en los
   campos que no son obligatorios.
3. **Ayuda**: entre la etiqueta y el campo, para leerla antes de escribir.
   Dice el formato o para qué se usa el dato.
4. **Campo**: el control. En TextField, una caja de texto con borde.
5. **Mensaje de error**: debajo del campo, con el icono `circle-alert` y el
   texto del error. Solo aparece cuando hay error.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Escribir un dato sabiendo qué se pide (Priority: P1)

Quien llena un formulario ve qué dato va en cada campo, cómo se escribe y si
puede dejarlo vacío, y escribe con teclado, ratón o pantalla táctil.

**Why this priority**: es la razón de los dos componentes.

**Independent Test**: se renderiza un TextField "Correo" con ayuda "Te
enviaremos la factura a esta dirección", se comprueba que la etiqueta y la
ayuda están conectadas al campo, que `Tab` llega al campo con el anillo de
foco y que lo escrito queda en el campo.

**Acceptance Scenarios**:

1. **Given** un TextField con etiqueta, **When** se hace clic en la
   etiqueta, **Then** el foco pasa al campo.
2. **Given** un TextField, **When** el lector de pantalla llega al campo,
   **Then** anuncia la etiqueta como nombre, la ayuda como descripción y el
   rol de campo de texto.
3. **Given** un TextField, **When** se llega con `Tab`, **Then** se ve el
   anillo de foco del sistema alrededor del campo.
4. **Given** un TextField opcional, **When** se mira, **Then** la etiqueta
   lleva "(opcional)"; **When** el lector lo anuncia, **Then** el nombre
   incluye "(opcional)" y el campo no es obligatorio.
5. **Given** un TextField obligatorio, **When** se mira, **Then** la etiqueta
   no lleva marca; **When** el lector lo anuncia, **Then** lo anuncia como
   obligatorio.
6. **Given** un TextField de tipo correo, **When** se escribe en un teléfono,
   **Then** aparece el teclado de correo.

---

### User Story 2 - Entender un error y corregirlo (Priority: P1)

Quien envía un dato que no sirve ve qué falló y qué hacer, sin depender del
color, y el lector de pantalla se lo dice al llegar al campo.

**Why this priority**: un formulario sin errores claros no se termina.

**Independent Test**: se renderiza un TextField "Correo" con error "Escribe
un correo con @, por ejemplo ana@correo.com." y se comprueba que el campo
queda inválido, que el error está conectado como descripción, que se ve el
icono y el texto, y que el borde cambia de color sin cambiar de grosor.

**Acceptance Scenarios**:

1. **Given** un TextField con error, **When** se mira, **Then** el borde es
   rojo, del mismo grosor, y debajo del campo aparece el icono y el texto del
   error.
2. **Given** un TextField con error, **When** se mira en escala de grises,
   **Then** el error se reconoce por el icono y el texto.
3. **Given** un TextField con error, **When** el lector llega al campo,
   **Then** lo anuncia como inválido y lee el error después de la ayuda.
4. **Given** un TextField con error, **When** el error se quita, **Then** el
   borde vuelve al de reposo y el mensaje desaparece sin mover la etiqueta ni
   la ayuda.

---

### User Story 3 - Elegir el tamaño junto a un botón (Priority: P2)

Quien arma una vista pone un campo y un botón en la misma fila, del mismo
alto.

**Why this priority**: es frecuente (buscar, suscribirse) y evita que cada
producto ajuste alturas a mano.

**Independent Test**: se renderizan los tres tamaños junto al Button del
mismo tamaño y se mide su altura.

**Acceptance Scenarios**:

1. **Given** TextField `sm`, `md` y `lg`, **When** se miden, **Then** el
   campo mide lo mismo que Button `sm`, `md` y `lg`.
2. **Given** el tamaño no se indica, **When** se renderiza, **Then** es `md`.

---

### User Story 4 - Saber que un campo no se puede usar (Priority: P3)

Quien ve un campo deshabilitado o de solo lectura entiende que no puede
cambiarlo y, si no es obvio, por qué.

**Why this priority**: es menos frecuente; la razón la da la ayuda.

**Independent Test**: se renderiza un TextField deshabilitado con ayuda que
explica el motivo y otro de solo lectura, y se comprueba cómo se ven y que el
de solo lectura recibe el foco.

**Acceptance Scenarios**:

1. **Given** un TextField deshabilitado, **When** se mira, **Then** tiene
   fondo atenuado y texto secundario; **When** se pulsa `Tab`, **Then** el
   foco lo salta.
2. **Given** un TextField de solo lectura, **When** se llega con `Tab`,
   **Then** recibe el foco, se puede seleccionar y copiar el texto, y no se
   puede cambiar.

---

### User Story 5 - Poner un control propio dentro de Field (Priority: P3)

Quien necesita un control que todavía no tiene componente (por ejemplo un
`<select>` nativo) lo pone dentro de Field y recibe la misma etiqueta, ayuda,
error y conexión con el lector.

**Why this priority**: es la base de los siguientes controles de formulario,
pero hoy TextField cubre el caso más común.

**Independent Test**: se renderiza Field con un `<select>` nativo y se
comprueba que la etiqueta, la ayuda y el error quedan conectados al select.

**Acceptance Scenarios**:

1. **Given** Field con un control dentro, **When** el lector llega al
   control, **Then** anuncia la etiqueta, la ayuda, el error y si es
   obligatorio, igual que en TextField.

### Edge Cases

- **Etiqueta, ayuda o error largos**: pasan a la línea siguiente; nada se
  recorta. El icono de error queda alineado con la primera línea.
- **Texto escrito más largo que el campo**: se desplaza dentro del campo,
  como en un input nativo.
- **Ancho**: el campo ocupa el ancho de su contenedor. Quien lo usa limita el
  ancho desde fuera.
- **Error y ayuda a la vez**: se ven los dos; la ayuda no desaparece.
- **Deshabilitado con error**: no se muestra el error; un dato que no se
  puede cambiar no se puede corregir.
- **Placeholder**: se permite como ejemplo de formato, en texto secundario.
  No reemplaza la etiqueta ni la ayuda.
- **Autocompletado del navegador**: el campo conserva su borde y su texto
  legibles.
- **Zoom al 200% o letra base grande**: la altura, el relleno y el texto
  escalan; el borde y el foco siguen en px.
- **Modo de alto contraste de Windows**: el borde del campo, el anillo y el
  icono de error siguen visibles.
- **Derecha a izquierda**: etiqueta, ayuda, texto y error se alinean al
  inicio, que queda a la derecha.

## Requirements *(mandatory)*

### API de props

**Field** no renderiza un control: lo envuelve. Es un componente compuesto
(Principio IV), así que expone un contrato explícito y no extiende un único
elemento.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `label` | texto | — (obligatoria) | Etiqueta visible y nombre accesible |
| `description` | texto | — | Ayuda, entre la etiqueta y el control |
| `error` | texto | — | Mensaje de error; si existe, el control queda inválido |
| `optional` | booleano | `false` | Añade la marca de opcional y deja el control no obligatorio |
| `optionalLabel` | texto | — (obligatoria si `optional`) | Texto de la marca, por ejemplo "(opcional)" |
| `disabled` | booleano | `false` | Pasa el estado al control y oculta el error |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Altura de la superficie compartida en input, select y textarea |
| `children` | un control | — (obligatorio) | El control que se etiqueta |

Field le da al control su id, la conexión con la etiqueta, la ayuda y el
error, el estado inválido y si es obligatorio. Quien lo usa no escribe ids ni
atributos de accesibilidad.

**TextField** es Field con un input de texto. Recibe las props de Field, y el
resto de atributos van al input: según el Principio IV extiende sus
atributos, acepta `ref` y reenvía el resto al input, no al contenedor.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `label`, `description`, `error`, `optional`, `optionalLabel`, `disabled` | — | — | Igual que en Field |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Altura, relleno y tamaño de texto del campo |
| `type` | `'text' \| 'email' \| 'tel' \| 'url'` | `'text'` | Tipo de dato; cambia el teclado en el teléfono |
| `readOnly` | booleano | `false` | Se puede enfocar y copiar, no cambiar |

Contraseña, número y búsqueda tienen componente propio en fase 2
(PasswordField, NumberField, SearchField), así que `type` no los acepta.

### Variantes

TextField tiene tres tamaños. No tiene variantes de estilo.

| Tamaño | Altura mínima del campo | Relleno inline | Texto |
| --- | --- | --- | --- |
| `sm` | `--size-32` | `--space-12` | `--font-size-body-sm` |
| `md` | `--size-40` | `--space-12` | `--font-size-body` |
| `lg` | `--size-48` | `--space-16` | `--font-size-body` |

La etiqueta, la ayuda y el error no cambian con el tamaño.

### Composición y medidas

Field es un **Stack**:

| Pieza | Token |
| --- | --- |
| Entre etiqueta y ayuda | `--space-4` |
| Entre etiqueta y campo, si no hay ayuda | `--space-4` |
| Entre ayuda y campo | `--space-8` |
| Entre el campo y el error | `--space-8` |
| Entre el icono de error y su texto | `--space-4` |
| Etiqueta | `--font-size-body-sm`, `--font-weight-semibold`, `--color-text` |
| Marca de opcional | `--font-size-body-sm`, `--font-weight-regular`, `--color-text-muted` |
| Ayuda | `--font-size-body-sm`, `--color-text-muted` |
| Error | `--font-size-body-sm`, `--color-danger-text`, icono `--icon-size-sm` |
| Campo | fondo `--color-surface-raised`, borde `--border-width` de `--color-border-control`, radio `--radius-control`, texto `--color-text`. En un `select`, la opción elegida usa `--color-action-primary` y `--color-text-on-action`; el acento del control es `--color-action-primary` |
| Placeholder | `--color-text-muted` |

### Tokens nuevos

| Token | Light | Dark | Para qué |
| --- | --- | --- | --- |
| `--color-border-control-hover` | neutral 800 | neutral 300 | Borde de un control con el puntero encima |

Es un rol Semantic de color, no de TextField: Checkbox, RadioGroup y Select
usarán el mismo. No cambia entre B2B y B2C.

### Estados

| Estado | Aplica | Cómo se ve | Cómo se anuncia |
| --- | --- | --- | --- |
| default | Sí | Borde `--color-border-control` | Etiqueta como nombre, ayuda como descripción, rol campo de texto |
| hover | Sí | Borde `--color-border-control-hover`; el resto igual | Sin cambio |
| active | No | Pulsar un campo solo lo enfoca; no tiene estado propio | — |
| focus | Sí | Anillo del sistema alrededor del campo; el borde no cambia | Sin cambio |
| disabled | Sí | Fondo `--color-surface-muted`, texto `--color-text-muted`, borde `--color-border`, cursor no permitido; no recibe foco | Deshabilitado |
| loading | No | Un campo no carga; lo que valida o envía es el formulario | — |
| error | Sí | Borde `--color-danger`, mismo grosor; icono y texto del error debajo | Inválido; el error se lee como descripción después de la ayuda |

Solo lectura no es un estado de la lista: el campo se ve como en reposo,
recibe el foco y se anuncia como de solo lectura.

### Functional Requirements

- **FR-001**: Field DEBE mostrar siempre la etiqueta y DEBE conectarla con el
  control, de modo que un clic en la etiqueta enfoque el control.
- **FR-002**: Field DEBE conectar la ayuda y el error con el control como
  descripción, en ese orden, sin que quien lo usa escriba ids.
- **FR-003**: La ayuda DEBE ir entre la etiqueta y el control; el error,
  debajo del control.
- **FR-004**: Un control DEBE ser obligatorio por defecto. Con `optional`, la
  etiqueta DEBE mostrar `optionalLabel` en texto secundario, el nombre
  accesible DEBE incluirlo y el control NO DEBE ser obligatorio.
  `optionalLabel` DEBE ser obligatoria con `optional`.
- **FR-005**: Con `error`, el control DEBE quedar inválido, el borde DEBE
  pasar a `--color-danger` sin cambiar de grosor y DEBE verse el icono
  `circle-alert` con el texto. El color NO DEBE ser la única señal.
- **FR-006**: Con `disabled`, el control DEBE quedar deshabilitado y el error
  NO DEBE mostrarse.
- **FR-007**: TextField DEBE renderizar un `<input>` nativo de una línea y
  DEBE reenviarle `ref` y el resto de atributos.
- **FR-008**: TextField DEBE aceptar solo los tipos `text`, `email`, `tel` y
  `url`.
- **FR-009**: La altura mínima del campo DEBE ser `--size-32`, `--size-40` y
  `--size-48` en `sm`, `md` y `lg`, con `md` por defecto.
- **FR-010**: El campo DEBE ocupar el ancho de su contenedor.
- **FR-011**: El foco DEBE ser el anillo del sistema en `:focus-visible`,
  alrededor del campo, sin cambiar el borde.
- **FR-012**: El cambio de borde en hover NO DEBE animarse.
- **FR-013**: Field y TextField NO DEBEN traer texto fijo. Etiqueta, ayuda,
  error y marca de opcional llegan por props, en el idioma de la interfaz.

### Texto (voz y tono)

Field y TextField no traen cadenas. Ejemplos para las historias:

| Uso | Español | Inglés |
| --- | --- | --- |
| Etiqueta | Correo | Email |
| Ayuda | Te enviaremos la factura a esta dirección. | We'll send the invoice to this address. |
| Marca de opcional | (opcional) | (optional) |
| Etiqueta opcional | Teléfono | Phone |
| Error de formato | Escribe un correo con @, por ejemplo ana@correo.com. | Enter an email with @, for example ana@mail.com. |
| Error de vacío | Escribe tu nombre para continuar. | Enter your name to continue. |
| Ayuda de deshabilitado | El correo de la cuenta lo cambia quien la administra. | The account email is changed by its administrator. |
| Placeholder de formato | ana@correo.com | ana@mail.com |

- La etiqueta nombra el dato, en mayúscula de frase, sin dos puntos.
- El error nombra el fallo y el siguiente paso; nunca "Inválido",
  "Incorrecto" ni "Error" a secas (vocabulario prohibido). Trata de tú.
- La marca de opcional va entre paréntesis y en minúscula, porque se lee a
  continuación de la etiqueta.

### Accesibilidad

1. **Elemento**: `<label>` nativo conectado al control; en TextField,
   `<input>` nativo. Rol campo de texto. Field es un control nativo simple
   con su etiqueta, no un widget compuesto.
2. **Nombre accesible**: la etiqueta, con la marca de opcional si la hay.
   Contiene la etiqueta visible (WCAG 2.5.3).
3. **Descripción**: la ayuda y después el error.
4. **Estados anunciados**: obligatorio, inválido, deshabilitado y solo
   lectura, con los atributos nativos o ARIA que el lector reconoce.
5. **Teclado**: `Tab` y `Shift+Tab` llevan el foco al campo y fuera de él.
   Un campo deshabilitado no recibe foco; uno de solo lectura sí. `Enter` no
   lo maneja el campo: envía el formulario, como un input nativo. `Space`
   escribe un espacio. `Escape` no aplica.
6. **Contraste**: etiqueta `--color-text` y ayuda `--color-text-muted`, 4.5:1
   sobre las tres superficies. Error `--color-danger-text`, 4.5:1. Borde
   `--color-border-control`, `--color-border-control-hover` y `--color-danger`,
   3:1 contra `--color-surface-raised` y contra las tres superficies. Foco
   `--color-focus-ring`, 3:1. El campo deshabilitado está exento (WCAG 1.4.3).
7. **Sin depender del color** (WCAG 1.4.1): el error lleva icono y texto.
8. **Tamaño del objetivo**: altura mínima `--size-32` en `sm`, por encima de
   24 px; la etiqueta también enfoca el campo.
9. **Auditoría y prueba manual**: la auditoría cubre nombre, descripción,
   estados y contraste. Queda pendiente hasta una corrida real; no se
   documenta cero violaciones sin esa corrida. La prueba manual comprueba
   `Tab`, el clic en la etiqueta, y que el lector anuncia nombre, ayuda,
   error, obligatorio y
   opcional.

## Conformidad con las guías

- **Manual de marca**: el campo usa `--radius-control` y `--border-width`;
  el error cambia el color del borde, no su grosor (Forma). El error lleva
  texto e icono además del color. Crea `--color-border-control-hover`, que
  se documenta en el manual. El hover no anima (Movimiento).
- **Voz y tono**: textos en español e inglés, trato de tú, mayúscula de
  frase. Los errores nombran el fallo y el siguiente paso, sin "inválido" ni
  "incorrecto".
- **Accesibilidad**: cubierta en la sección anterior.
- **Patrones y composición**: Field es un Stack con espacios de la escala.
  TextField no tiene slots en esta versión. No cierra ninguna decisión
  abierta.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: En el 100% de las historias, el lector de pantalla recibe la
  etiqueta como nombre y la ayuda y el error como descripción.
- **SC-002**: El campo mide lo mismo que Button en los tres tamaños (0 px de
  diferencia).
- **SC-003**: Etiqueta, ayuda, error, borde y foco cumplen su contraste en
  los cuatro escenarios de tema y producto.
- **SC-004**: El borde mide lo mismo en reposo, hover, foco y error.
- **SC-005**: La auditoría de Storybook queda pendiente hasta una corrida
  real; entonces, cero violaciones.

## Assumptions

- Decisiones de la usuaria del 2026-12-11: una sola spec para Field y
  TextField; se marca solo el campo opcional con "(opcional)"; tres tamaños
  con las alturas de Button; ayuda entre la etiqueta y el campo.
- La validación (cuándo se muestra un error) es del formulario, no de Field:
  Field muestra el error que recibe.
- TextField no tiene iconos ni slots dentro del campo en esta versión. Un
  icono de búsqueda o un botón de mostrar contraseña llegan con SearchField y
  PasswordField.
- Enmienda 2026-12-13: `slotStart` y `slotEnd` opcionales quedaron en Field y
  TextField. La lista de opciones es Select (spec 006), no un select del
  navegador dentro de Field.
- Contador de caracteres y texto de varias líneas (TextArea) quedan fuera.
- El Inventario detecta las specs por nombre de carpeta; como esta spec
  cubre dos componentes, el plan resuelve cómo los reconoce a los dos.
