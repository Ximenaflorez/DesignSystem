# Feature Specification: VisuallyHidden, Alert y Badge

**Feature Branch**: `008-hidden-alert-badge`

**Created**: 2026-12-14

**Status**: Aprobada el 2026-12-14

**Componentes**: VisuallyHidden, Alert, Badge

**Input**: User description: "VisuallyHidden, Alert y Badge en una previa. Con el texto del aviso junto, las pastillas a la misma altura, el botón de ‘Cerrar’ entero al mostrar el texto, y la línea en todos los avisos, se aprueba la spec."

**Categoría en Storybook**: Contenido para VisuallyHidden. Feedback para Alert y Badge (decisión 0003). Fase 1.

## Propósito

**VisuallyHidden** deja un texto en la página para el lector de pantalla y no
lo pinta. Sirve cuando lo visible no alcanza: un conteo que solo muestra "3",
o un control cuyo dibujo no dice el nombre completo. IconButton no cambia:
sigue nombrándose con su `label`.

**Alert** es un mensaje de estado dentro de la vista. No es un diálogo ni
pide una respuesta. Hay peligro, advertencia, éxito y un aviso neutro. No
existe un color de información.

**Badge** es un estado o un conteo corto. Siempre es una píldora de la misma
altura. El conteo usa el color de acción del producto.

## Anatomía

### VisuallyHidden

1. **Texto**: está en el contenido. El lector lo anuncia. La vista no lo
   muestra.
2. No tiene caja, borde ni icono. No ocupa lugar en la fila.

### Alert

1. **Icono**: a la izquierda, tamaño pequeño, alineado con la primera línea.
   Lo elige el estado. No se puede quitar: el color no es la única señal.
2. **Título**: en semibold.
3. **Detalle**: debajo del título, en el tamaño de ayuda, sin hueco entre
   los dos.
4. **Caja**: fondo suave del estado, radio de contenedor y una línea de
   `--border-width`. En peligro, advertencia y éxito la línea es el color de
   ese estado. En el neutro, la línea es `--color-border`.

Entre el icono y el texto hay `--space-12`. El relleno de la caja es
`--space-16`.

### Badge

1. **Texto corto**: caption, semibold, en una sola línea.
2. **Caja**: píldora de `--size-24` de alto en todos los tonos.
3. **Conteo**: círculo del mismo alto (`--size-24` por `--size-24`). Si el
   número no dice bastante, el resto del nombre va en VisuallyHidden y no
   ensancha la píldora.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Oír lo que no se pinta (Priority: P1)

Quien usa un lector llega a un conteo "3" y oye "3 facturas por revisar".
En la vista solo se ve el 3.

**Why this priority**: VisuallyHidden es la base que Alert no necesita y
Badge sí, cuando el texto visible se queda corto.

**Independent Test**: un Badge de conteo con "3" y el resto oculto mide
24 px por 24 px. El nombre accesible es "3 facturas por revisar". El texto
extra no se ve.

**Acceptance Scenarios**:

1. **Given** un VisuallyHidden con "Cerrar", **When** se mira la página,
   **Then** esa palabra no se pinta y no empuja a lo que tiene al lado.
2. **Given** el mismo texto, **When** el lector llega, **Then** lo anuncia.
3. **Given** un Badge "3" con " facturas por revisar" oculto dentro,
   **When** se mira, **Then** la píldora sigue siendo el círculo de 24 px y
   el lector oye la frase completa.

---

### User Story 2 - Leer un aviso dentro de la vista (Priority: P1)

Quien no pudo guardar ve el aviso rojo, con icono, título y el paso
siguiente, y una línea alrededor. Lo mismo en advertencia, éxito y neutro.

**Why this priority**: Alert es el mensaje de estado de la fase 1. No abre
una ventana.

**Independent Test**: cuatro avisos, uno por estado. El de éxito tiene línea
verde. El título y "Ya puedes enviarla." se leen pegados. No hay un quinto
color de información.

**Acceptance Scenarios**:

1. **Given** un Alert de peligro, **When** se mira, **Then** el fondo es
   `--color-danger-surface`, el texto `--color-danger-text`, el icono es
   `circle-alert` y la línea es `--color-danger` con `--border-width`.
2. **Given** un Alert de advertencia, **When** se mira, **Then** usa la
   superficie, el texto y el color de advertencia, y el icono es
   `triangle-alert`.
3. **Given** un Alert de éxito, **When** se mira, **Then** usa la superficie,
   el texto y el color de éxito, y el icono es `circle-check`.
4. **Given** un Alert neutro, **When** se mira, **Then** el fondo es
   `--color-surface-muted`, el texto es el de la vista, la línea es
   `--color-border` y el icono es `circle-help`.
5. **Given** un Alert con título y detalle, **When** se mira, **Then** no hay
   margen entre el título y el detalle. Los dos usan
   `--line-height-body-sm`. El detalle usa `--font-size-body-sm`.
6. **Given** un Alert de peligro, **When** el lector llega, **Then** lo
   anuncia como alerta. Los otros tres se anuncian como estado, sin
   interrumpir.

---

### User Story 3 - Ver un estado o un conteo corto (Priority: P1)

Quien recorre facturas distingue Pagada, Vence pronto, Vencida y Borrador
por el texto y el color. El "3" tiene el mismo alto que "Vence pronto".

**Why this priority**: Badge es el estado corto de la fase 1. El conteo
cambia con B2B y B2C; los estados no.

**Independent Test**: las cinco píldoras miden 24 px de alto. "Vence pronto"
y el "3" coinciden en esa medida. El "3" es teal en B2B y violeta en B2C.

**Acceptance Scenarios**:

1. **Given** un Badge de cualquier tono, **When** se mira, **Then** mide
   `--size-24` de alto, es una píldora y el texto es
   `--font-size-caption` en semibold.
2. **Given** "Pagada", "Vence pronto", "Vencida" y "Borrador", **When** se
   miran, **Then** usan superficie y texto de éxito, advertencia, peligro y
   superficie atenuada, en ese orden.
3. **Given** un conteo, **When** se mira en B2B y en B2C, **Then** el fondo
   es `--color-action-primary`, el texto `--color-text-on-action` y la caja
   es un círculo de `--size-24`.
4. **Given** "Vence pronto" y el conteo "3" uno al lado del otro, **When** se
   miden, **Then** los dos altos son iguales.

---

### Edge Cases

- **VisuallyHidden vacío**: no se renderiza.
- **Alert con título largo o detalle largo**: pasan a la línea siguiente. El
  icono se queda con la primera línea. Nada se recorta.
- **Alert sin detalle**: solo el título. No queda un hueco reservado.
- **Badge con una palabra larga**: no parte la palabra. Puede pasar el ancho
  de su contenedor; quien lo usa acorta el texto.
- **Conteo de más de un dígito**: "12" puede ensanchar el círculo lo justo
  para que el número no se corte, sin bajar de `--size-24` de alto.
- **Zoom al 200%**: caja, texto, icono y línea escalan; el grosor de la línea
  y los radios siguen en px.
- **Derecha a izquierda**: en el Alert el icono queda al inicio y el texto
  al lado. El Badge no cambia de forma.

## Requirements *(mandatory)*

### API de props

**VisuallyHidden** no es un control. Envuelve texto.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `children` | texto | — (obligatorio) | Lo que oye el lector y no se pinta |

**Alert** no se cierra solo y no lleva botón. El icono sale del estado.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `status` | `'danger' \| 'warning' \| 'success' \| 'neutral'` | — (obligatorio) | Elige fondo, texto, línea, icono y rol |
| `title` | texto | — (obligatorio) | Primera línea |
| `children` | texto | — | Detalle. Si falta, solo se ve el título |

**Badge** no es un botón. El conteo no elige otro color.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'danger' \| 'warning' \| 'success' \| 'count'` | `'neutral'` | Elige fondo y texto |
| `children` | texto corto, y VisuallyHidden si el nombre es más largo | — (obligatorio) | Lo que se ve. Lo oculto no ensancha la píldora |

### Variantes

Alert tiene cuatro estados de mensaje. Badge tiene cinco tonos. Ninguno
tiene tamaños `sm`, `md` ni `lg`.

| Pieza | Medida |
| --- | --- |
| Alert | radio `--radius-container`, relleno `--space-16`, línea `--border-width` |
| Separación icono y texto | `--space-12` |
| Icono del Alert | `--icon-size-sm` |
| Título y detalle | `--font-size-body-sm` el detalle, `--line-height-body-sm` los dos, sin margen entre ellos |
| Badge | alto `--size-24`, radio `--radius-pill`, texto `--font-size-caption` |
| Conteo | `--size-24` por al menos `--size-24` |

### Composición y medidas

| Pieza | Token |
| --- | --- |
| Peligro | fondo `--color-danger-surface`, texto `--color-danger-text`, línea `--color-danger`, icono `circle-alert` |
| Advertencia | fondo `--color-warning-surface`, texto `--color-warning-text`, línea `--color-warning`, icono `triangle-alert` |
| Éxito | fondo `--color-success-surface`, texto `--color-success-text`, línea `--color-success`, icono `circle-check` |
| Neutro | fondo `--color-surface-muted`, texto `--color-text`, línea `--color-border`, icono `circle-help` |
| Borrador | igual que el neutro, sin icono |
| Conteo | fondo `--color-action-primary`, texto `--color-text-on-action` |
| Título | `--font-weight-semibold` |
| Badge | `--font-weight-semibold` |

### Tokens nuevos

Ninguno.

### Estados

El inventario de la constitución se revisa en los tres. Peligro, advertencia,
éxito, neutro y conteo son variantes, no estados de interacción.

| Estado | VisuallyHidden | Alert | Badge | Cómo se ve | Cómo se anuncia |
| --- | --- | --- | --- | --- | --- |
| default | Sí | Sí | Sí | Como en la tabla de variantes | Texto oculto. Alerta si el aviso es de peligro; estado en los otros tres. El badge anuncia su texto visible más lo oculto |
| hover | No | No | No | No se señalan con el puntero | — |
| active | No | No | No | No se presionan | — |
| focus | No | No | No | No reciben foco | — |
| disabled | No | No | No | No se apagan | — |
| loading | No | No | No | No cargan | — |
| error | No | No | No | El peligro es una variante, no un campo inválido | — |

### Functional Requirements

- **FR-001**: VisuallyHidden DEBE dejar el texto en el contenido para el
  lector y NO DEBE pintarlo ni reservar espacio en la fila.
- **FR-002**: VisuallyHidden vacío NO DEBE renderizarse. IconButton NO DEBE
  cambiar su contrato de `label`.
- **FR-003**: Alert DEBE mostrar icono, título y, si llega, el detalle. El
  detalle NO DEBE separarse del título con un margen. El icono NO DEBE poder
  quitarse.
- **FR-004**: Cada Alert DEBE llevar una línea de `--border-width`. Peligro,
  advertencia y éxito DEBEN usar el color de ese estado. El neutro DEBE usar
  `--color-border`.
- **FR-005**: Alert de peligro DEBE anunciarse como alerta. Advertencia,
  éxito y neutro DEBEN anunciarse como estado.
- **FR-006**: Badge DEBE medir `--size-24` de alto en los cinco tonos. El
  conteo DEBE ser un círculo de ese alto. "Vence pronto" y "3" DEBEN
  coincidir en el alto.
- **FR-007**: El conteo DEBE usar `--color-action-primary` y
  `--color-text-on-action`. Los otros tonos NO DEBEN cambiar entre B2B y B2C.
- **FR-008**: Un VisuallyHidden dentro de un Badge NO DEBE verse ni
  ensanchar la píldora, y SÍ DEBE entrar en el nombre que oye el lector.
- **FR-009**: Los tres NO DEBEN traer cadenas fijas. Título, detalle y texto
  del badge llegan por props, en el idioma de la interfaz.
- **FR-010**: No se añade un color de información. Un aviso que no es
  peligro, advertencia ni éxito usa la variante neutra.

### Key Entities

- **Texto oculto**: la frase que oye el lector y no se pinta.
- **Aviso**: `status`, título, detalle opcional. El icono y la línea salen
  del estado.
- **Pastilla**: `tone` y texto visible. El conteo puede incluir un texto
  oculto que completa el nombre.

### Texto (voz y tono)

Ningún componente trae cadenas. Ejemplos para las historias:

| Uso | Español | Inglés |
| --- | --- | --- |
| Oculto | Cerrar | Close |
| Peligro, título | No se guardó la factura | The invoice was not saved |
| Peligro, detalle | Revisa la conexión e inténtalo de nuevo. | Check the connection and try again. |
| Advertencia, título | Esta factura vence mañana | This invoice is due tomorrow |
| Advertencia, detalle | Págala hoy para evitar recargos. | Pay it today to avoid fees. |
| Éxito, título | La factura se guardó | The invoice was saved |
| Éxito, detalle | Ya puedes enviarla. | You can send it now. |
| Neutro, título | El plan incluye 3 usuarios | The plan includes 3 users |
| Neutro, detalle | Puedes invitarlos desde el equipo. | You can invite them from the team. |
| Badges | Pagada, Vence pronto, Vencida, Borrador | Paid, Due soon, Overdue, Draft |
| Conteo visible | 3 | 3 |
| Conteo oído | 3 facturas por revisar | 3 invoices to review |

El título va en mayúscula de frase, sin dos puntos. El detalle dice qué
hacer, en trato de tú. El error no culpa a la persona.

### Accesibilidad

1. **Elemento**: VisuallyHidden es texto en el contenido, no un `aria-label`
   puesto en otro nodo. Alert de peligro es una alerta. Los otros avisos son
   un estado. Badge es texto, no un botón.
2. **Nombre accesible**: el badge anuncia el texto visible y, si existe, el
   oculto, como una sola frase. El aviso anuncia el título y el detalle.
3. **Teclado**: ninguno de los tres recibe foco. `Tab`, `Enter`, `Espacio`,
   `Escape` y las flechas no aplican.
4. **Estados anunciados**: alerta solo en peligro. Estado en advertencia,
   éxito y neutro.
5. **Contraste**: el texto de cada estado cumple 4.5:1 sobre su fondo suave.
   El conteo, texto sobre `--color-action-primary`, cumple 4.5:1. La línea
   se suma al icono y al texto; no es la única señal.
6. **Sin depender del color**: cada aviso lleva icono y palabras. Cada badge
   de estado lleva una palabra. El conteo lleva el número y, si hace falta,
   la frase oculta.
7. **Objetivo**: no son controles. No tienen área de pulsación.
8. **Auditoría**: pendiente hasta una corrida real. No se documenta cero
   violaciones sin esa corrida. El texto oculto se comprueba por el nombre
   accesible, no por una captura de pantalla.

## Conformidad con las guías

- **Manual de marca**: el aviso usa radio de contenedor. El badge usa
  píldora. Una sola línea de `--border-width`. Peligro, advertencia y éxito
  no cambian entre B2B y B2C. El conteo sí usa el color de acción. No hay
  color de información.
- **Voz y tono**: ejemplos en español e inglés, trato de tú. El detalle de
  un fallo dice el siguiente paso.
- **Accesibilidad**: el texto oculto sigue en el contenido. El peligro
  interrumpe. El resto no.
- **Patrones y composición**: Alert no es AlertDialog. Badge no es un botón.
  VisuallyHidden no sustituye el `label` de IconButton.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: En un Alert con título y detalle, el espacio entre el final
  del título y el inicio del detalle es 0 px.
- **SC-002**: Los cuatro avisos tienen línea de `--border-width`. Éxito,
  advertencia y peligro usan el color de su estado. El neutro usa
  `--color-border`.
- **SC-003**: "Vence pronto" y el conteo "3" miden los dos `--size-24` de
  alto.
- **SC-004**: El texto de VisuallyHidden no se pinta y el lector recibe la
  frase completa del conteo, no solo "3".
- **SC-005**: El conteo usa el color de acción en los cuatro escenarios de
  tema y producto. Los estados de aviso y de badge no cambian entre B2B y
  B2C.
- **SC-006**: La auditoría de Storybook queda pendiente hasta una corrida
  real; entonces, cero violaciones.

## Assumptions

- Autorización de la usuaria el 2026-12-14, después de la vista previa. Lo
  que quedó cerrado ahí: título y detalle del aviso sin hueco; todas las
  píldoras a `--size-24`, y el conteo en círculo de ese alto; línea en los
  cuatro avisos, con el color del estado en peligro, advertencia y éxito.
- "Mostrar el texto oculto" era solo de la previa, para revisar. No es una
  función del componente.
- IconButton sigue con `label`. No se reescribe en esta spec.
- Alert no se puede cerrar. Si más adelante lleva una X, es otra spec y esa
  X usa un nombre accesible, no un icono mudo.
- No hay tamaños `sm`, `md` ni `lg`.
- La validación de un campo sigue siendo el error de Field. Alert no
  sustituye ese mensaje.
