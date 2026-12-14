# Feature Specification: IconButton

**Feature Branch**: `003-icon-button`

**Created**: 2026-12-11

**Status**: Aprobada el 2026-12-11

**Input**: User description: "Seguimos con IconButton."

**Categoría en Storybook**: Acciones (decisión 0003). Fase 1.

## Propósito

IconButton ejecuta una acción en la vista actual con un icono en lugar de
texto: cerrar, editar, copiar, descargar. Es el mismo control que Button, sin
etiqueta visible, y por eso su nombre para el lector de pantalla es
obligatorio. Se usa cuando el icono es reconocible sin texto y el espacio es
corto, por ejemplo en la esquina de un diálogo o en la fila de una tabla. Si
la acción no se entiende solo con el icono, se usa Button con icono.

## Anatomía

1. **Contenedor**: superficie pulsable cuadrada y completamente redonda
   (`--radius-pill`), del mismo alto que Button en cada tamaño.
2. **Icono** (obligatorio): un Icon del catálogo, centrado.
3. **Indicador de carga**: solo en `loading`; ocupa el lugar del icono.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ejecutar una acción con un icono (Priority: P1)

Quien usa la interfaz ve un icono reconocible, por ejemplo una X en la
esquina de un panel, y lo activa con el puntero, el dedo o el teclado.

**Why this priority**: es la razón del componente.

**Independent Test**: se renderiza un IconButton "Cerrar", se activa con
clic, `Enter` y `Space`, y se comprueba que la acción se ejecuta una vez por
activación y que no envía un formulario.

**Acceptance Scenarios**:

1. **Given** un IconButton, **When** se hace clic, **Then** la acción se
   ejecuta una vez.
2. **Given** un IconButton con foco de teclado, **When** se pulsa `Enter` o
   `Space`, **Then** la acción se ejecuta una vez.
3. **Given** un IconButton, **When** se llega con `Tab`, **Then** se ve el
   anillo de foco del sistema.
4. **Given** un IconButton dentro de un formulario sin tipo indicado, **When**
   se activa, **Then** no envía el formulario.

---

### User Story 2 - Saber qué hace el botón sin verlo (Priority: P1)

Quien usa un lector de pantalla llega al botón y oye qué hace, por ejemplo
"Cerrar, botón", no "botón" a secas ni el nombre del icono.

**Why this priority**: sin nombre, el botón es inutilizable para quien no ve
el icono (WCAG 4.1.2).

**Independent Test**: se renderizan varios IconButton y se comprueba que cada
uno se encuentra por rol botón y por su nombre, y que el icono está oculto.

**Acceptance Scenarios**:

1. **Given** un IconButton con nombre "Cerrar", **When** el lector de
   pantalla lo anuncia, **Then** anuncia "Cerrar" y el rol botón.
2. **Given** cualquier IconButton, **When** se inspecciona el icono, **Then**
   está oculto a la accesibilidad y no aporta al nombre.
3. **Given** un IconButton sin nombre, **When** se escribe el código,
   **Then** la herramienta de tipos lo rechaza.

---

### User Story 3 - Jerarquía y tamaño (Priority: P2)

Quien construye la pantalla elige la misma jerarquía y los mismos tamaños que
en Button, para que un IconButton junto a un Button se vea del mismo sistema.

**Why this priority**: el valor por defecto cubre la mayoría; las otras
variantes y tamaños evitan estilos propios.

**Independent Test**: se renderizan las cuatro variantes y los tres tamaños,
en Light y Dark, B2B y B2C; se miden el alto, el ancho, el tamaño del icono y
el contraste.

**Acceptance Scenarios**:

1. **Given** un IconButton sin variante, **When** se renderiza, **Then** es
   `tertiary`: sin relleno en reposo.
2. **Given** `sm`, `md` y `lg`, **When** se miden, **Then** son cuadrados de
   `--size-32`, `--size-40` y `--size-48`.
3. **Given** cualquier variante, tema y producto, **When** se mide el
   contraste del icono contra su fondo, **Then** cumple 3:1 en reposo, hover
   y presionado; el borde de `secondary`, 3:1; el foco, 3:1.
4. **Given** un IconButton junto a un Button del mismo tamaño, **When** se
   miran, **Then** tienen el mismo alto.

---

### User Story 4 - Acción que tarda (Priority: P2)

Quien activa "Descargar" ve que el sistema está trabajando y no puede
activar la acción dos veces.

**Why this priority**: evita acciones dobles, igual que en Button.

**Independent Test**: se renderiza un IconButton en `loading`, se intenta
activar y se comprueba que no ejecuta la acción, que conserva el foco y su
tamaño, y que el lector de pantalla anuncia el texto de carga y que está
ocupado.

**Acceptance Scenarios**:

1. **Given** un IconButton en `loading`, **When** se hace clic o se pulsa
   `Enter`, **Then** la acción no se ejecuta.
2. **Given** un IconButton con foco que pasa a `loading`, **When** cambia el
   estado, **Then** el foco sigue en el botón y su tamaño no cambia.
3. **Given** un IconButton en `loading` con texto de carga "Descargando",
   **When** el lector de pantalla lo anuncia, **Then** anuncia "Descargando"
   y que está ocupado.

---

### User Story 5 - Acción no disponible (Priority: P3)

Una acción que todavía no se puede hacer se ve inactiva y no responde.

**Why this priority**: es frecuente, pero sin texto visible conviene explicar
el motivo cerca del botón.

**Independent Test**: se renderiza un IconButton deshabilitado y se comprueba
que no responde, no recibe foco y se anuncia como no disponible.

**Acceptance Scenarios**:

1. **Given** un IconButton deshabilitado, **When** se hace clic, **Then** la
   acción no se ejecuta.
2. **Given** un IconButton deshabilitado, **When** se navega con `Tab`,
   **Then** no recibe foco.
3. **Given** un IconButton deshabilitado, **When** el lector de pantalla lo
   anuncia, **Then** lo anuncia como no disponible.

### Edge Cases

- **Nombre vacío** (`label=""`): no es válido; el nombre es obligatorio y no
  puede quedar en blanco.
- **Icono direccional en derecha a izquierda**: una flecha se refleja, como en
  Icon. El botón no cambia de forma.
- **Zoom al 200% o letra base grande**: el botón y el icono escalan porque los
  tokens están en `rem`; el borde y el foco siguen en px.
- **Modo de alto contraste de Windows**: el contorno del botón y el anillo de
  foco siguen visibles.
- **Varios IconButton juntos**, por ejemplo en una barra: cada uno con su
  nombre; el espacio entre ellos lo pone el contenedor.
- **Quien ve la pantalla no reconoce el icono**: hasta que exista Tooltip
  (fase 3), el nombre solo lo oye el lector de pantalla. Si el icono no es
  obvio, se usa Button con icono.

## Requirements *(mandatory)*

### API de props

IconButton renderiza un solo `<button>`. Según el Principio IV extiende sus
atributos, acepta `ref` y reenvía el resto.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `icon` | `IconName` | — (obligatoria) | Icono del catálogo |
| `label` | texto | — (obligatoria) | Nombre del botón para el lector de pantalla; será el texto del tooltip |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'danger'` | `'tertiary'` | Jerarquía visual |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tamaño del botón y del icono |
| `disabled` | booleano | `false` | Acción no disponible |
| `loading` | booleano | `false` | Acción en curso |
| `loadingLabel` | texto | — (obligatoria si `loading`) | Nombre durante la carga |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Igual que el `<button>` nativo, con otro default |

IconButton no acepta `children`, ni `aria-label` ni `aria-labelledby`
sueltos: el nombre llega siempre por `label`, para que el futuro tooltip y el
nombre accesible digan lo mismo.

### Variantes

Las mismas cuatro de Button, con los mismos tokens de fondo, color y borde
(spec 002). El icono toma el color que Button da a la etiqueta.

| Variante | Para qué |
| --- | --- |
| `tertiary` | Por defecto. Acciones de herramienta: cerrar, editar, copiar |
| `secondary` | Igual que `tertiary`, con contorno, cuando el botón necesita verse como control sobre un fondo cargado |
| `primary` | Acción principal en un espacio donde no cabe texto, por ejemplo un botón flotante de crear |
| `danger` | Acción que destruye algo, por ejemplo eliminar una fila |

### Medidas por tamaño

| Tamaño | Alto y ancho | Icono |
| --- | --- | --- |
| `sm` | `--size-32` | `--icon-size-sm` |
| `md` | `--size-40` | `--icon-size-md` |
| `lg` | `--size-48` | `--icon-size-lg` |

Radio: `--radius-pill`, que en un cuadrado da un círculo. Sin relleno
interno propio: el icono va centrado.

### Estados

| Estado | Aplica | Cómo se ve | Cómo se anuncia |
| --- | --- | --- | --- |
| default | Sí | Tokens de reposo de la variante | Rol botón con `label` |
| hover | Sí | Tokens `-hover` de la variante | Sin cambio |
| active | Sí | Tokens `-active` de la variante | Sin cambio |
| focus | Sí | Anillo del sistema; rojo en `danger` | Sin cambio |
| disabled | Sí | Igual que Button deshabilitado | No disponible |
| loading | Sí | `loader-circle` girando en lugar del icono | Ocupado, con `loadingLabel` como nombre |
| error | No | Un botón no tiene error propio; lo muestra Alert o el campo afectado | — |

### Functional Requirements

- **FR-001**: IconButton DEBE renderizar un `<button>` nativo con
  `type="button"` por defecto.
- **FR-002**: IconButton DEBE tener `icon` y `label` obligatorios. `label` es
  el nombre accesible del botón y NO DEBE poder omitirse.
- **FR-003**: El icono DEBE ser decorativo (oculto al lector de pantalla) y
  tomar el color de la variante.
- **FR-004**: Las variantes DEBEN usar los mismos tokens que Button para
  fondo, color, borde y foco en reposo, hover y presionado, en Light y Dark,
  B2B y B2C. El valor por defecto DEBE ser `tertiary`.
- **FR-005**: El icono DEBE cumplir 3:1 contra el fondo efectivo de la
  variante en reposo, hover y presionado (WCAG 1.4.11). El borde de
  `secondary` y el anillo de foco, 3:1 contra la superficie.
- **FR-006**: El botón DEBE ser cuadrado, con el alto y el icono de la tabla
  de medidas, y `md` por defecto. Su alto DEBE coincidir con el de Button del
  mismo tamaño.
- **FR-007**: El foco DEBE ser el anillo del sistema en `:focus-visible`;
  `danger` usa `--color-focus-ring-danger`.
- **FR-008**: Deshabilitado DEBE usar el atributo nativo `disabled`.
- **FR-009**: En `loading`, IconButton DEBE: no ejecutar la acción,
  conservar el foco y el tamaño, mostrar `loader-circle` girando en lugar del
  icono, usar `loadingLabel` como nombre y marcarse como ocupado. Si la
  persona pidió reducir el movimiento, el indicador no gira.
- **FR-010**: IconButton NO DEBE traer texto fijo. `label` y `loadingLabel`
  llegan por props, en el idioma de la interfaz.
- **FR-011**: IconButton NO DEBE agregar margen exterior.
- **FR-012**: El cambio de color entre estados NO DEBE animarse.
- **FR-013**: IconButton NO DEBE mostrar un tooltip propio ni usar el
  atributo `title`. Cuando exista Tooltip, mostrará `label` sin cambiar la API.

### Texto (voz y tono)

IconButton no trae cadenas. `label` usa un verbo, como pide la guía de voz.
Ejemplos para las historias:

| Uso | Español | Inglés |
| --- | --- | --- |
| Cerrar un panel | Cerrar | Close |
| Editar | Editar proyecto | Edit project |
| Copiar | Copiar enlace | Copy link |
| Descargar | Descargar | Download |
| Carga de descargar | Descargando | Downloading |
| Peligro | Eliminar fila | Delete row |
| Abrir opciones | Abrir opciones | Open options |

### Accesibilidad

1. **Elemento**: `<button>` nativo. Rol botón.
2. **Nombre accesible**: `label`; en carga, `loadingLabel`. No hay etiqueta
   visible, así que WCAG 2.5.3 no aplica. El icono no forma parte del nombre.
3. **Teclado**: `Tab` y `Shift+Tab` llevan el foco al botón y fuera de él.
   `Enter` y `Space` lo activan. `Escape` no aplica.
4. **Estados anunciados**: deshabilitado como no disponible; carga como
   ocupado con su texto.
5. **Contraste**: icono 3:1 contra el fondo efectivo; borde de `secondary`
   3:1 con `--color-border-control`; foco 3:1 con `--color-focus-ring` y
   `--color-focus-ring-danger`.
6. **Tamaño del objetivo**: mínimo 32 por 32 en `sm`, por encima de 24 por 24.
7. **Auditoría y prueba manual**: la auditoría cubre nombre, rol y contraste.
   Queda pendiente hasta una corrida real; no se documenta cero violaciones
   sin esa corrida. La prueba manual comprueba `Tab`, `Enter`, `Space`, el
   foco en carga y que el lector de pantalla anuncia el nombre.

## Conformidad con las guías

- **Manual de marca**: usa los roles de Button por nombre, `--radius-pill`
  (el botón está en el rol Píldora), `--border-width` y los tamaños de icono
  de la tabla. El indicador de carga sigue la sección Movimiento. No crea
  tokens ni roles. Nada queda fuera de marca.
- **Voz y tono**: `label` con verbo, en español e inglés; ningún texto fijo.
  El estado de carga tiene nombre.
- **Accesibilidad**: cubierta en la sección anterior. Nombre obligatorio por
  tipos.
- **Patrones y composición**: un solo icono centrado; varios IconButton juntos
  van en un contenedor que pone la separación. No toca Densidad.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de los IconButton de las historias tiene un nombre
  accesible que no está vacío.
- **SC-002**: El 100% de las combinaciones de variante, estado, tema y
  producto cumple el contraste del icono (3:1), del borde (3:1) y del foco
  (3:1).
- **SC-003**: Una activación produce exactamente una ejecución con clic,
  `Enter` y `Space`; cero en deshabilitado y en carga.
- **SC-004**: El tamaño del botón no cambia al pasar a carga.
- **SC-005**: La auditoría de Storybook queda pendiente hasta una corrida
  real; entonces, cero violaciones.

## Assumptions

- Tooltip llega en la fase 3. Hasta entonces, el nombre del botón solo lo
  oye el lector de pantalla; quien arma la pantalla elige iconos reconocibles.
- El modo alternable (presionado o no, `aria-pressed`) queda fuera de esta
  spec.
- IconButton comparte con Button los tokens y el comportamiento de carga; el
  plan decide si comparten código.
- Un enlace solo con icono es Link, no IconButton.
