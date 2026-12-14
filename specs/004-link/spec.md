# Feature Specification: Link

**Feature Branch**: `004-link`

**Created**: 2026-12-11

**Status**: Aprobada el 2026-12-11

**Input**: User description: "Seguimos con Link."

**Categoría en Storybook**: Acciones (decisión 0003). Fase 1.

## Propósito

Link lleva a otra página, a otra sección de la misma página o a otro sitio.
No ejecuta acciones en la vista actual: eso es Button. Su texto nombra el
destino ("Ver la factura"), va subrayado siempre y toma la letra del texto
que lo rodea, así que sirve igual dentro de un párrafo que suelto.

## Anatomía

1. **Texto** (obligatorio): nombra el destino. Subrayado, en el color de
   enlace.
2. **Icono de pestaña nueva**: solo en enlaces externos; va después del
   texto y lleva el aviso para el lector de pantalla.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ir a otro lugar (Priority: P1)

Quien lee un texto ve un enlace, lo reconoce sin depender del color y lo
sigue con el puntero, el dedo o el teclado.

**Why this priority**: es la razón del componente.

**Independent Test**: se renderiza un Link "Ver la factura" dentro de un
párrafo, se comprueba que es un enlace con su destino, que está subrayado, y
que `Tab` llega a él y muestra el foco.

**Acceptance Scenarios**:

1. **Given** un Link, **When** se activa con clic o con `Enter`, **Then**
   lleva a su destino.
2. **Given** un Link dentro de un párrafo, **When** se mira sin color (por
   ejemplo en escala de grises), **Then** se distingue del texto por el
   subrayado.
3. **Given** un Link, **When** se llega con `Tab`, **Then** se ve el anillo
   de foco del sistema.
4. **Given** un Link, **When** el lector de pantalla lo anuncia, **Then**
   anuncia su texto y el rol enlace.

---

### User Story 2 - Saber que el puntero está encima (Priority: P2)

Quien mueve el puntero sobre el enlace ve que es pulsable.

**Why this priority**: refuerza la affordance; el subrayado ya basta para
reconocerlo.

**Independent Test**: se fuerza el hover y se mide el grosor del subrayado.

**Acceptance Scenarios**:

1. **Given** un Link, **When** el puntero está encima, **Then** el subrayado
   pasa de 1 px a 2 px y el color no cambia.
2. **Given** un Link en hover, **When** se mide el texto, **Then** no se
   mueve ni cambia de tamaño.

---

### User Story 3 - Enlace que abre otra pestaña (Priority: P2)

Quien sigue un enlace a otro sitio sabe antes de activarlo que se abrirá en
una pestaña nueva.

**Why this priority**: abrir una pestaña sin avisar desorienta, sobre todo a
quien usa lector de pantalla (WCAG 3.2.5).

**Independent Test**: se renderiza un Link externo con aviso "se abre en una
pestaña nueva" y se comprueba que abre otra pestaña, que muestra el icono y
que el lector de pantalla oye el aviso.

**Acceptance Scenarios**:

1. **Given** un Link externo, **When** se activa, **Then** abre el destino en
   una pestaña nueva, sin que la página nueva pueda controlar la original.
2. **Given** un Link externo, **When** se mira, **Then** lleva el icono de
   enlace externo después del texto, del color del enlace.
3. **Given** un Link externo con aviso "se abre en una pestaña nueva",
   **When** el lector de pantalla lo anuncia, **Then** anuncia el texto y el
   aviso.
4. **Given** un Link externo sin aviso, **When** se escribe el código,
   **Then** la herramienta de tipos lo rechaza.
5. **Given** un Link externo en derecha a izquierda, **When** se mira,
   **Then** el icono queda a la izquierda del texto y se refleja.

### Edge Cases

- **Texto largo en un párrafo**: el enlace pasa de línea con el texto y el
  subrayado sigue en cada línea. El icono externo no queda solo en una línea.
- **Enlace a una sección de la misma página** (`#detalles`): es un Link
  normal; no abre pestaña.
- **Enlace sin destino**: no es válido. Una acción sin destino es Button.
- **Enlace "deshabilitado"**: no existe. Si el destino no está disponible,
  se muestra texto sin enlace y el motivo.
- **Zoom al 200% o letra base grande**: el enlace escala con el texto; el
  subrayado y el foco siguen en px.
- **Modo de alto contraste de Windows**: el sistema pinta el enlace con su
  color de enlace; el subrayado y el foco siguen visibles.
- **Enlace visitado**: se ve igual que uno sin visitar.
- **Enlace sobre una superficie de color** (por ejemplo dentro de Alert):
  `--color-link` solo está medido sobre las tres superficies; cada componente
  que lo use sobre otro fondo lo resuelve en su spec.

## Requirements *(mandatory)*

### API de props

Link renderiza un solo `<a>`. Según el Principio IV extiende sus atributos,
acepta `ref` y reenvía el resto.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `href` | texto | — (obligatoria) | Destino |
| `children` | texto | — (obligatoria) | Texto que nombra el destino |
| `external` | booleano | `false` | Abre en una pestaña nueva y muestra el icono |
| `newTabLabel` | texto | — (obligatoria si `external`) | Aviso para el lector de pantalla, por ejemplo "se abre en una pestaña nueva" |

Con `external`, Link pone él mismo la pestaña nueva y la protección de la
página original; quien lo usa no escribe `target` ni `rel`.

### Variantes

Ninguna. Link toma el tamaño, el peso y la familia del texto que lo rodea.

### Tokens nuevos

| Token | Valor | Para qué |
| --- | --- | --- |
| `--underline-width` | 1 px (`--scale-1`) | Grosor del subrayado en reposo |
| `--underline-width-hover` | 2 px (`--scale-2`) | Grosor del subrayado con el puntero encima |
| `--underline-offset` | 2 px (`--scale-2`) | Separación entre el texto y el subrayado |

Son roles Semantic de Forma, no de Link: un texto subrayado en otro
componente usa los mismos.

### Estados

| Estado | Aplica | Cómo se ve | Cómo se anuncia |
| --- | --- | --- | --- |
| default | Sí | `--color-link`, subrayado de `--underline-width` | Rol enlace con su texto |
| hover | Sí | Subrayado de `--underline-width-hover`; mismo color | Sin cambio |
| active | Sí | Igual que hover | Sin cambio |
| focus | Sí | Anillo del sistema | Sin cambio |
| disabled | No | Un enlace sin destino no es enlace; se muestra texto y el motivo | — |
| loading | No | Lo que carga es la página de destino | — |
| error | No | Un enlace no tiene error propio | — |

### Functional Requirements

- **FR-001**: Link DEBE renderizar un `<a>` nativo con `href` obligatorio.
- **FR-002**: Link DEBE ir subrayado en todos los estados.
- **FR-003**: El color DEBE ser `--color-link` en reposo, hover, presionado,
  foco y visitado, y DEBE cumplir 4.5:1 sobre las tres superficies de cada
  modo y producto.
- **FR-004**: En hover y presionado, el subrayado DEBE pasar a
  `--underline-width-hover` sin mover el texto. El cambio NO DEBE animarse.
- **FR-005**: El foco DEBE ser el anillo del sistema en `:focus-visible`.
- **FR-006**: Link DEBE heredar el tamaño, el peso, la familia y el
  interlineado del texto que lo rodea, y NO DEBE agregar margen ni relleno.
- **FR-007**: Con `external`, Link DEBE abrir en una pestaña nueva, impedir
  que la página nueva acceda a la original, mostrar `external-link` después
  del texto en el color del enlace y exponer `newTabLabel` al lector de
  pantalla. `newTabLabel` DEBE ser obligatorio con `external`.
- **FR-008**: El icono externo NO DEBE quedar solo al principio de una línea.
- **FR-009**: Link NO DEBE traer texto fijo. El texto y `newTabLabel` llegan
  por props, en el idioma de la interfaz.

### Texto (voz y tono)

Link no trae cadenas. El texto nombra el destino; nunca "haz clic aquí"
(vocabulario prohibido de la guía). Ejemplos para las historias:

| Uso | Español | Inglés |
| --- | --- | --- |
| En un párrafo | Ver la factura | View the invoice |
| Sección de la página | Ir a los detalles | Go to details |
| Externo | Leer la guía de accesibilidad | Read the accessibility guide |
| Aviso de pestaña nueva | se abre en una pestaña nueva | opens in a new tab |

### Accesibilidad

1. **Elemento**: `<a href>` nativo. Rol enlace.
2. **Nombre accesible**: su texto; en externo, el texto y `newTabLabel`.
3. **Teclado**: `Tab` y `Shift+Tab` llevan el foco al enlace y fuera de él.
   `Enter` lo sigue. `Space` no aplica: un enlace nativo no lo usa y el
   navegador desplaza la página. `Escape` no aplica.
4. **Sin depender del color** (WCAG 1.4.1): subrayado siempre, así que el
   color del enlace no necesita 3:1 contra el texto.
5. **Contraste**: `--color-link` 4.5:1 sobre las tres superficies; foco 3:1
   con `--color-focus-ring`.
6. **Pestaña nueva** (WCAG 3.2.5): avisada con icono y con `newTabLabel`.
7. **Auditoría y prueba manual**: la auditoría cubre nombre, rol y contraste.
   Queda pendiente hasta una corrida real; no se documenta cero violaciones
   sin esa corrida. La prueba manual comprueba `Tab`, `Enter`, el anillo y el
   aviso de pestaña nueva con lector de pantalla.

## Conformidad con las guías

- **Manual de marca**: usa `--color-link` y `--color-focus-ring`. Crea tres
  roles de Forma para el subrayado, que se documentan en el manual. El hover
  no anima (Movimiento).
- **Voz y tono**: el texto nombra el destino; "haz clic aquí" está prohibido.
  El aviso de pestaña nueva va en minúscula, porque se lee a continuación
  del texto.
- **Accesibilidad**: cubierta en la sección anterior.
- **Patrones y composición**: Link vive dentro del texto o suelto; no
  agrega espacio. Varios enlaces seguidos los separa el contenedor.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de los Link de las historias está subrayado en reposo,
  hover y foco.
- **SC-002**: `--color-link` cumple 4.5:1 sobre las tres superficies en los
  cuatro escenarios de tema y producto.
- **SC-003**: El texto del enlace no se mueve al pasar a hover (0 px de
  diferencia en posición y tamaño).
- **SC-004**: El 100% de los enlaces externos abre una pestaña nueva y
  anuncia el aviso.
- **SC-005**: La auditoría de Storybook queda pendiente hasta una corrida
  real; entonces, cero violaciones.

## Assumptions

- Decisiones de la usuaria del 2026-12-11: subrayado siempre, subrayado más
  grueso en hover, solo `<a>` nativo por ahora y prop `external`.
- La integración con el enlace de un router (Next.js, React Router) llega
  después como prop opcional, sin romper la API.
- Link no tiene iconos propios fuera del externo. Una flecha de "Volver" o
  "Ver todos" queda fuera de esta spec.
- El enlace visitado no tiene estilo propio.
- `children` es texto plano, como en Button.
