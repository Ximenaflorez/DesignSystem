# Feature Specification: Checkbox, Switch y RadioGroup

**Feature Branch**: `007-checkbox-switch-radio`

**Created**: 2026-12-14

**Status**: Aprobada el 2026-12-14

**Componentes**: Checkbox, Switch, RadioGroup

**Input**: User description: "Sigue con checkbox, switch y radiogroup. Muestra la previa y, con los ajustes pedidos, se aprueba la spec de los tres."

**Categoría en Storybook**: Formularios (decisión 0003). Fase 1.

## Propósito

Los tres eligen sin escribir.

**Checkbox** es sí o no, o varias de una lista. También puede mostrar que
algunas de un grupo están marcadas, sin ser ni sí ni no.

**Switch** activa o desactiva al instante. No sirve para "varias de una
lista" ni para "elige una".

**RadioGroup** elige una opción de una lista corta. La etiqueta del grupo va
arriba, como en Field. Solo una opción puede estar marcada.

Field sigue siendo la envoltura de un campo de texto o de un Select. Estos
tres no se meten dentro de un Field: su etiqueta va al lado del control, no
encima. El error, lo opcional y lo deshabilitado siguen el contrato de Field.

## Anatomía

### Checkbox

1. **Cuadro**: 20 px, radio de control. Vacío, con paloma, o con raya.
2. **Área de pulsación**: 32 px. El cuadro queda dentro. Si hay etiqueta y
   ayuda, el cuadro queda en la mitad vertical de ese bloque, como la pista
   del Switch. Si solo hay etiqueta, también queda centrado con esa línea.
3. **Etiqueta**: al lado del cuadro, no encima. Si hay ayuda, va debajo de
   la etiqueta, en el mismo bloque de texto.
4. **Marca de opcional**: después de la etiqueta, solo si el dato no es
   obligatorio.
5. **Error**: debajo de la fila, con el icono `circle-alert` completo
   (círculo, palito y punto) y el texto.

Entre el cuadro y el texto hay `--space-8`. Entre una fila y la siguiente,
`--space-12`.

### Switch

1. **Pista**: píldora de 40 px por 24 px.
2. **Perilla**: disco dentro de la pista, con `--space-2` de aire. Cabe
   entera: el borde de la pista y ese aire no la empujan ni la dejan
   descentrada. Apagada queda al inicio; encendida, al final. El aire del
   lado cercano es el mismo que el de arriba y el de abajo, encendida y
   apagada.
3. **Área de pulsación**: 40 px de ancho y 32 px de alto. La pista va
   centrada ahí dentro.
4. **Etiqueta y ayuda**: al lado de la pista. Si hay título y ayuda, la
   pista queda en la mitad vertical de ese bloque. Si solo hay título,
   también queda centrada con esa línea.
5. **Marca de opcional y error**: igual que Checkbox. El error va debajo de
   la fila.

Entre la pista y el texto hay `--space-12`. Entre una fila y la siguiente,
`--space-12`.

### RadioGroup

1. **Etiqueta del grupo**: arriba, como la etiqueta de Field.
2. **Ayuda del grupo**: debajo de esa etiqueta, antes de las opciones.
3. **Opción**: círculo de 20 px y, si está elegida, un punto de 12 px en el
   centro exacto del anillo. La etiqueta de la opción va al lado.
4. **Área de pulsación**: 32 px por opción. El círculo se alinea con la
   primera línea de su etiqueta.
5. **Error del grupo**: debajo de las opciones, con el mismo icono completo
   y el texto. El borde de cada círculo pasa a peligro.

Entre el círculo y su etiqueta hay `--space-8`. Entre opciones, `--space-8`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Marcar una o varias opciones (Priority: P1)

Quien llena un formulario marca facturas, avisos o condiciones. Puede marcar
varias. Si solo algunas de una lista están marcadas, el cuadro padre muestra
la raya, no la paloma.

**Why this priority**: Checkbox es el control de sí o no del inventario de
fase 1.

**Independent Test**: se renderiza "Factura por correo" marcada, "Avisos del
producto" sin marcar y "Seleccionar facturas" en estado mixto. Un clic
cambia la primera. La mixta, al pulsarse, pasa a marcada.

**Acceptance Scenarios**:

1. **Given** un Checkbox sin marcar, **When** se mira, **Then** el cuadro
   mide `--size-20`, usa `--radius-control` y el borde es
   `--color-border-control`.
2. **Given** un Checkbox marcado, **When** se mira, **Then** el cuadro se
   rellena con `--color-action-primary` y muestra el icono `check` en
   `--color-text-on-action`.
3. **Given** un Checkbox mixto, **When** se mira, **Then** el relleno es el
   mismo de acción y el icono es `minus`, no la paloma.
4. **Given** un Checkbox con etiqueta y ayuda, **When** se mira, **Then** el
   centro vertical del cuadro coincide con el centro vertical del bloque de
   texto.
5. **Given** un Checkbox, **When** se pulsa el cuadro o la etiqueta,
   **Then** pasa de sin marcar a marcado, o al revés. Si estaba mixto, pasa
   a marcado.
6. **Given** varios Checkbox independientes, **When** se marcan dos,
   **Then** los demás no cambian.

---

### User Story 2 - Activar o desactivar al instante (Priority: P1)

Quien cambia notificaciones o un ajuste ve el efecto en el momento. La
perilla está centrada en la pista y, si hay título y subtítulo, la pista
queda a la mitad de las dos líneas.

**Why this priority**: Switch es el control de encendido inmediato. No
reemplaza al Checkbox.

**Independent Test**: "Notificaciones" encendida, con la ayuda "El cambio se
aplica al momento.", tiene la perilla al final y la pista centrada en
vertical con las dos líneas. "Modo oscuro de la vista" apagada tiene la
perilla al inicio, también centrada en la pista.

**Acceptance Scenarios**:

1. **Given** un Switch apagado, **When** se mira, **Then** la pista mide
   `--size-40` por `--size-24`, es una píldora y la perilla está al inicio,
   con el mismo aire arriba, abajo y en el lado cercano.
2. **Given** un Switch encendido, **When** se mira, **Then** la pista usa
   `--color-action-primary` y la perilla está al final, con ese mismo aire.
   En claro y en oscuro la perilla no se ve corrida.
3. **Given** un Switch con título y ayuda, **When** se mira, **Then** el
   centro vertical de la pista coincide con el centro vertical del bloque
   de texto.
4. **Given** un Switch, **When** se pulsa la pista o el texto, **Then**
   cambia al instante. No tiene estado mixto.
5. **Given** un Switch, **When** se recorre con el teclado, **Then**
   `Espacio` y `Enter` lo cambian. Las flechas y `Escape` no lo cambian.

---

### User Story 3 - Elegir una de una lista corta (Priority: P1)

Quien paga elige tarjeta, transferencia o efectivo. La etiqueta "Forma de
pago" está arriba. Solo una opción queda marcada, y el punto de adentro se
ve centrado y más grande que un punto de 8 px.

**Why this priority**: RadioGroup cubre la elección única. Select sigue
siendo la lista larga.

**Independent Test**: un grupo "Forma de pago" con Tarjeta elegida muestra
el punto de `--size-12` en el centro del círculo. Al elegir Transferencia,
Tarjeta queda vacía.

**Acceptance Scenarios**:

1. **Given** un RadioGroup, **When** se mira, **Then** la etiqueta del grupo
   está arriba de las opciones y cada círculo mide `--size-20`.
2. **Given** una opción elegida, **When** se mira, **Then** el borde del
   círculo es `--color-action-primary` y el punto interior mide `--size-12`,
   es `--color-action-primary` y su centro coincide con el del anillo.
3. **Given** una opción elegida, **When** se elige otra, **Then** solo la
   nueva queda marcada.
4. **Given** el foco en el grupo, **When** se pulsa `Flecha abajo` o
   `Flecha arriba`, **Then** la marca pasa a la opción siguiente o anterior
   que se pueda elegir, y no se sale del grupo.
5. **Given** un clic en la etiqueta de una opción, **When** esa opción se
   puede elegir, **Then** queda marcada. Un clic en la etiqueta del grupo
   no cambia la marca.

---

### User Story 4 - Corregir un error y respetar lo que no se puede cambiar (Priority: P1)

Quien olvida aceptar las condiciones ve el error debajo, con icono completo
y texto. Quien no puede cambiar un dato lo ve apagado, sin error.

**Why this priority**: sin el error y lo deshabilitado, los tres no entran
en un formulario.

**Independent Test**: "Acepto las condiciones" sin marcar y con error muestra
el icono `circle-alert` con círculo, palito y punto, y el texto en
`--color-danger-text`. "Cuenta verificada" deshabilitada y marcada no muestra
error y no se puede pulsar.

**Acceptance Scenarios**:

1. **Given** un Checkbox, un Switch o un RadioGroup con error, **When** se
   mira, **Then** el borde del control es `--color-danger`, del mismo
   grosor, y debajo está el icono completo más el texto.
2. **Given** el mismo error en escala de grises, **When** se mira, **Then**
   se reconoce por el icono y el texto, no solo por el color.
3. **Given** un control con ayuda y error, **When** el lector llega,
   **Then** anuncia la etiqueta como nombre y la ayuda y el error como
   descripción, en ese orden, y lo anuncia inválido.
4. **Given** un control deshabilitado que también recibe error, **When** se
   mira, **Then** no se ve el error, la etiqueta se atenúa y no se puede
   cambiar.
5. **Given** un Switch encendido y deshabilitado, **When** se mira, **Then**
   la pista no usa el color de acción: usa la superficie atenuada.

---

### Edge Cases

- **Etiqueta, ayuda o error largos**: pasan a la línea siguiente. Nada se
  recorta. El icono de error queda con la primera línea del texto.
- **Checkbox mixto**: no es un tercer valor del formulario. Es una señal
  visual. Al pulsarlo pasa a marcado. Quien arma la lista decide cuándo
  mostrarlo; el Checkbox no cuenta hijos.
- **Switch**: no acepta estado mixto. Solo encendido o apagado.
- **RadioGroup sin ninguna elegida**: se puede mostrar, y es el caso del
  error "elige una". En cuanto se elige, no vuelve a quedar vacío por pulsar
  la misma opción.
- **Radio deshabilitada dentro del grupo**: se ve y no se elige. Las flechas
  la saltan.
- **Varias opciones de radio con el mismo grupo**: solo una queda marcada.
- **Deshabilitado con error**: no se muestra el error.
- **Hover sobre marcado, encendido o con error**: no cambia el relleno de
  acción ni el borde de peligro.
- **Zoom al 200%**: cuadro, pista, perilla, punto, texto y áreas de
  pulsación escalan; borde y radios siguen en px.
- **Derecha a izquierda**: el control queda al inicio y el texto al lado. En
  el Switch, "al final" de la perilla es el lado contrario al inicio.
- **Formulario**: con nombre, el valor marcado viaja al enviar. Un Checkbox
  o un Switch sin marcar no viajan como marcados. El RadioGroup viaja con el
  valor de la opción elegida, o no viaja si no hay ninguna.

## Requirements *(mandatory)*

### API de props

Ninguno de los tres se envuelve en un Field. La etiqueta saldría encima y
duplicada.

**Checkbox** es un control nativo de casilla. La etiqueta visible es el
nombre accesible.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `label` | texto | — (obligatoria) | Etiqueta al lado del cuadro |
| `description` | texto | — | Ayuda, debajo de la etiqueta |
| `error` | texto | — | Error debajo de la fila; el control queda inválido |
| `optional` | booleano | `false` | Añade la marca y deja la casilla no obligatoria |
| `optionalLabel` | texto | — (obligatoria si `optional`) | Texto de la marca, por ejemplo "(opcional)" |
| `disabled` | booleano | `false` | No se puede cambiar y oculta el error |
| `checked` | booleano | — | Si se pasa, quien lo usa controla la marca |
| `defaultChecked` | booleano | `false` | Marca inicial cuando el Checkbox guarda el valor |
| `indeterminate` | booleano | `false` | Muestra la raya. No es un tercer valor |
| `onChange` | función | — | Avisa el sí o no nuevo |
| `name` | texto | — | Nombre del dato en el formulario |
| `value` | texto | `"on"` | Valor que viaja si está marcado |

**Switch** es un botón con rol de interruptor. HTML no tiene un interruptor
nativo. El teclado es el de ese rol.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `label`, `description`, `error`, `optional`, `optionalLabel`, `disabled` | — | — | Igual que en Checkbox |
| `checked` | booleano | — | Encendido, si quien lo usa controla el valor |
| `defaultChecked` | booleano | `false` | Encendido inicial cuando el Switch guarda el valor |
| `onChange` | función | — | Avisa el encendido o apagado nuevo |
| `name` | texto | — | Nombre del dato en el formulario |
| `value` | texto | `"on"` | Valor que viaja si está encendido |

No tiene `indeterminate`.

**RadioGroup** es un grupo nativo de opciones. La etiqueta del grupo es el
nombre del grupo. Cada opción tiene su propia etiqueta.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `label` | texto | — (obligatoria) | Etiqueta del grupo, arriba |
| `description` | texto | — | Ayuda del grupo, antes de las opciones |
| `error` | texto | — | Error debajo del grupo; el grupo queda inválido |
| `optional` | booleano | `false` | Marca el grupo como no obligatorio |
| `optionalLabel` | texto | — (obligatoria si `optional`) | Texto de la marca junto a la etiqueta del grupo |
| `name` | texto | — | Nombre compartido. Si falta, el grupo genera uno para que solo una opción quede marcada |
| `options` | lista de opciones | — (obligatoria) | Cada opción tiene `value`, `label` y, si aplica, `disabled` |
| `value` | texto | — | Valor elegido. Si se pasa, quien lo usa controla la elección |
| `defaultValue` | texto | — | Valor inicial cuando el grupo guarda la elección |
| `onChange` | función | — | Recibe el valor de la opción elegida |
| `disabled` | booleano | `false` | Deshabilita todo el grupo y oculta el error |

### Variantes

No hay tamaños `sm`, `md` ni `lg`. No hay variantes de estilo. El color de
acción cambia con el tema y el producto, como en el resto del sistema.

| Control | Pieza visible | Medida |
| --- | --- | --- |
| Checkbox | Cuadro | `--size-20`, `--radius-control` |
| Checkbox | Área de pulsación | `--size-32` |
| Switch | Pista | `--size-40` por `--size-24`, `--radius-pill` |
| Switch | Área de pulsación | `--size-40` por `--size-32` |
| RadioGroup | Círculo | `--size-20`, `--radius-pill` |
| RadioGroup | Punto interior | `--size-12` |
| RadioGroup | Área de pulsación | `--size-32` |

### Composición y medidas

| Pieza | Token |
| --- | --- |
| Etiqueta de Checkbox, Switch y de cada opción de radio | `--font-size-body`, `--font-weight-semibold`, `--color-text` |
| Etiqueta del grupo de radio | `--font-size-body-sm`, `--font-weight-semibold`, igual que Field |
| Ayuda | `--font-size-body-sm`, `--color-text-muted`, `--space-4` bajo su etiqueta |
| Marca de opcional | `--font-weight-regular`, `--color-text-muted` |
| Error | `--font-size-body-sm`, `--color-danger-text`, icono `circle-alert` a `--icon-size-sm`, `--space-8` bajo la fila o el grupo, `--space-4` entre icono y texto |
| Separación cuadro o círculo y texto | `--space-8` |
| Separación pista y texto | `--space-12` |
| Separación entre filas de Checkbox o Switch | `--space-12` |
| Separación entre opciones de radio | `--space-8` |
| Cuadro o círculo en reposo | fondo `--color-surface-raised`, borde `--border-width` de `--color-border-control` |
| Cuadro marcado o mixto | fondo y borde `--color-action-primary`, icono `--color-text-on-action` |
| Pista apagada | fondo `--color-surface-raised`, borde `--color-border-control` |
| Pista encendida | fondo y borde `--color-action-primary` |
| Perilla | fondo `--color-surface-raised`. Apagada, borde `--color-border-control`. Encendida, el borde de la perilla es el mismo que su fondo, para que no se vea un aro suelto |
| Aire de la perilla | `--space-2` dentro de la pista, igual en los tres lados libres |
| Círculo elegido | borde `--color-action-primary`; punto `--color-action-primary` |
| Deshabilitado | fondo `--color-surface-muted`, borde `--color-border`, texto `--color-text-muted`. La paloma, la raya y el punto elegidos usan `--color-text-muted` |

### Tokens nuevos

Ninguno.

### Estados

El inventario se revisa en los tres. Donde un estado no cambia la pieza, se
marca así.

| Estado | Checkbox | Switch | RadioGroup | Cómo se ve | Cómo se anuncia |
| --- | --- | --- | --- | --- | --- |
| default | Sí | Sí | Sí | Reposo, como en la tabla de medidas | Etiqueta como nombre. Casilla, interruptor u opción de radio |
| hover | Sí | Sí | Sí | Si no está marcado, encendido, con error ni deshabilitado, el borde pasa a `--color-border-control-hover`. Sin animación | Sin cambio |
| active | No | No | No | Pulsar cambia la marca; no hay un estado de presión aparte | — |
| focus | Sí | Sí | Sí | Anillo del sistema en el control (`--focus-ring-width`, `--focus-ring-offset`, `--color-focus-ring`). El borde no cambia por el foco | Sin cambio |
| disabled | Sí | Sí | Sí | Superficie atenuada. No recibe la pulsación. Una opción de radio deshabilitada se salta con las flechas | Deshabilitado |
| loading | No | No | No | No cargan solos | — |
| error | Sí | Sí | Sí | Borde `--color-danger`. Icono completo y texto debajo. En el radio, el borde de cada círculo | Inválido; el error se lee después de la ayuda |

### Functional Requirements

- **FR-001**: Checkbox DEBE ser una casilla nativa. La etiqueta DEBE ir al
  lado del cuadro y un clic en ella DEBE cambiar la marca.
- **FR-002**: El cuadro DEBE medir `--size-20` con `--radius-control`. El
  área de pulsación DEBE medir al menos `--size-32`. Con etiqueta y ayuda,
  el centro vertical del cuadro DEBE coincidir con el del bloque de texto.
- **FR-003**: Marcado DEBE mostrar `check` sobre `--color-action-primary`.
  Mixto DEBE mostrar `minus` sobre el mismo relleno y NO DEBE viajar como
  tercer valor. Al pulsarse, lo mixto PASA a marcado.
- **FR-004**: Switch DEBE ser un botón con rol de interruptor. `Espacio` y
  `Enter` DEBEN cambiarlo. Las flechas, `Escape` y un estado mixto NO DEBEN
  aplicar.
- **FR-005**: La pista DEBE medir `--size-40` por `--size-24` y usar
  `--radius-pill`. La perilla DEBE quedar centrada en el grosor de la pista,
  con el mismo aire en el lado cercano, encendida y apagada, en claro y en
  oscuro.
- **FR-006**: Con título y ayuda, el centro vertical de la pista DEBE
  coincidir con el centro vertical del bloque de texto. La separación con
  el texto DEBE ser `--space-12`.
- **FR-007**: RadioGroup DEBE ser un grupo nativo. La etiqueta del grupo
  DEBE ir arriba. Solo una opción DEBE quedar marcada. El punto interior
  DEBE medir `--size-12` y DEBE estar centrado en el círculo de `--size-20`.
- **FR-008**: En el RadioGroup, `Tab` DEBE entrar y salir del grupo.
  `Flecha arriba` y `Flecha abajo` DEBEN mover la marca. `Escape` NO cambia
  la elección. Una opción `disabled` se ve y no se elige.
- **FR-009**: Con `error`, el borde DEBE ser `--color-danger` sin cambiar de
  grosor, y DEBE verse el icono `circle-alert` completo (círculo, palito y
  punto) más el texto. El color NO DEBE ser la única señal.
- **FR-010**: Con `disabled`, el control NO DEBE cambiar y el error NO DEBE
  mostrarse. Un Switch encendido y deshabilitado NO DEBE usar el color de
  acción.
- **FR-011**: Con `optional`, la marca DEBE usar `optionalLabel`, el nombre
  accesible DEBE incluirla y el control NO DEBE ser obligatorio.
- **FR-012**: Con `name`, el valor marcado DEBE viajar al enviar el
  formulario. Los tres NO DEBEN traer texto fijo: etiqueta, ayuda, error y
  opciones llegan por props, en el idioma de la interfaz.
- **FR-013**: Checkbox y Switch DEBEN anunciar `Espacio` como cambio de
  marca. En Checkbox, `Enter` NO cambia la marca. En los tres, el anillo de
  foco es el del sistema y solo con foco de teclado.

### Key Entities

- **Marca de Checkbox**: sí, no, o la señal mixta. La mixta no es un valor
  de formulario.
- **Encendido de Switch**: sí o no.
- **Opción de RadioGroup**: `value` (dato que viaja), `label` (texto
  visible) y `disabled` (se ve y no se elige).
- **Elección del grupo**: el `value` de una opción, o ninguna.

### Texto (voz y tono)

Ningún componente trae cadenas. Ejemplos para las historias:

| Uso | Español | Inglés |
| --- | --- | --- |
| Checkbox | Factura por correo | Email invoice |
| Ayuda | Te la enviamos cuando se emita. | We send it when it is issued. |
| Opcional | (opcional) | (optional) |
| Error de casilla | Acepta las condiciones para continuar. | Accept the terms to continue. |
| Switch | Notificaciones | Notifications |
| Ayuda de switch | El cambio se aplica al momento. | The change applies right away. |
| Grupo | Forma de pago | Payment method |
| Ayuda del grupo | Elige cómo quieres pagar esta factura. | Choose how you want to pay this invoice. |
| Error del grupo | Elige cada cuánto quieres la factura. | Choose how often you want the invoice. |

La etiqueta nombra el dato, en mayúscula de frase, sin dos puntos. El error
dice qué hacer, en trato de tú.

### Accesibilidad

1. **Elemento**: Checkbox es una casilla nativa. Switch es un botón con rol
   de interruptor, porque no existe un interruptor nativo; el nombre, el
   estado marcado y el teclado quedan definidos aquí. RadioGroup es un grupo
   nativo de opciones, con la etiqueta del grupo como nombre del grupo.
2. **Nombre accesible**: la etiqueta visible, incluida la marca de opcional.
   En el radio, el grupo tiene su nombre y cada opción el suyo.
3. **Descripción**: la ayuda y después el error.
4. **Teclado**:
   - Checkbox: `Tab` entra y sale. `Espacio` cambia la marca. `Enter` no la
     cambia. `Escape` y las flechas no aplican.
   - Switch: `Tab` entra y sale. `Espacio` y `Enter` lo cambian. `Escape` y
     las flechas no aplican.
   - RadioGroup: `Tab` entra al grupo por la opción marcada, o por la
     primera si no hay ninguna, y sale del grupo. Las flechas mueven la
     marca. `Escape` no aplica.
5. **Estados anunciados**: marcado o encendido, mixto solo en Checkbox,
   inválido, deshabilitado y obligatorio.
6. **Contraste**: etiqueta, ayuda, error, borde y foco usan los tokens de
   Field. El texto sobre `--color-action-primary` cumple 4.5:1. El borde del
   control y el anillo de foco cumplen 3:1 contra la superficie.
7. **Sin depender del color**: la paloma, la raya, la perilla a un lado y el
   punto interior acompañan al color. El error lleva icono y texto.
8. **Objetivo**: al menos `--size-32` en los tres. La pista es más baja, pero
   el área que recibe la pulsación no baja de esa medida.
9. **Auditoría**: pendiente hasta una corrida real. No se documenta cero
   violaciones sin esa corrida. La prueba manual de teclado cubre la
   historia 2, la historia 3 y la historia 4. El anuncio del lector se
   comprueba por rol y nombre,
   sin fijar la frase de un lector concreto.

## Conformidad con las guías

- **Manual de marca**: el cuadro usa `--radius-control`. La pista y el
  círculo usan `--radius-pill`. Un solo grosor de borde. El color de acción
  marca lo elegido o encendido. El hover no anima.
- **Voz y tono**: ejemplos en español e inglés, trato de tú. Sin cadenas
  fijas en el componente.
- **Accesibilidad**: cubierta arriba. El Switch nombra la primitiva de
  botón con rol de interruptor porque el inventario nativo no trae ese
  elemento.
- **Patrones y composición**: la etiqueta de opción va al lado. La etiqueta
  de RadioGroup va arriba, como Field. El error es el de Field, con
  `circle-alert`. No se inventan tokens.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: En un Switch con título y ayuda, el centro vertical de la
  pista y el del bloque de texto coinciden, con diferencia de 0 px
  redondeada al píxel.
- **SC-002**: Encendida y apagada, en claro y en oscuro, el aire entre la
  perilla y el borde cercano de la pista es el mismo que el aire de arriba
  y el de abajo.
- **SC-003**: En un radio elegido, el punto mide `--size-12` y su centro
  coincide con el del círculo de `--size-20`.
- **SC-004**: El icono de error muestra círculo, palito y punto. No queda
  en un círculo con solo el palito.
- **SC-005**: El color de acción de la marca se ve en el cuadro marcado, la
  pista encendida y el punto del radio, en los cuatro escenarios de tema y
  producto.
- **SC-006**: El lector recibe la etiqueta visible como nombre. La auditoría
  de Storybook queda pendiente hasta una corrida real; entonces, cero
  violaciones.

## Assumptions

- Autorización de la usuaria el 2026-12-14, después de la vista previa. Lo
  que quedó cerrado ahí: el Switch centrado en vertical cuando hay título y
  ayuda; la perilla centrada en la pista, también en oscuro; el punto del
  radio a `--size-12` y centrado; el icono de error completo; la separación
  de `--space-12` entre la pista y el texto.
- No hay tamaños `sm`, `md` ni `lg` en estos tres. Si más adelante un
  formulario los pide, es otra spec.
- No hay un CheckboxGroup. Varias casillas son varios Checkbox. La raya
  mixta la pide quien usa el componente.
- ToggleButton, de Acciones, no es este Switch.
- Select sigue siendo la lista larga. RadioGroup no abre una lista.
- La validación la decide el formulario: estos controles muestran el
  `error` que reciben.
- El hover de borde usa `--color-border-control-hover`, el token que Field
  dejó para Checkbox, RadioGroup y Select. No se añade otro.
