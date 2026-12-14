# Feature Specification: Button

**Feature Branch**: `002-button`

**Created**: 2026-12-11

**Status**: Aprobada el 2026-12-11

**Input**: User description: "Ahora sí empieza con la construcción del Button."

**Categoría en Storybook**: Acciones (decisión 0003). Fase 1.

## Propósito

Button ejecuta una acción en la vista actual: guardar, crear, enviar, eliminar.
No navega a otra página (eso es Link) y siempre tiene una etiqueta visible (el
botón solo con icono es IconButton). Es la referencia de estados que heredan
los demás controles: reposo, hover, presionado, foco, deshabilitado y carga.

## Anatomía

1. **Contenedor**: la superficie pulsable, con los lados completamente
   redondeados (`--radius-pill`).
2. **Etiqueta** (obligatoria): texto en infinitivo y mayúscula de frase.
3. **Slot de inicio** (opcional): un Icon antes de la etiqueta.
4. **Slot de fin** (opcional): un Icon después de la etiqueta.
5. **Indicador de carga**: solo en estado `loading`; ver FR-012.

Patrón de layout: Inline dentro del botón (slot de inicio, etiqueta, slot de
fin) con `gap` de la escala. Varios botones juntos se colocan en Cluster.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ejecutar la acción principal de una vista (Priority: P1)

Quien usa la interfaz ve un botón destacado con la acción principal, por
ejemplo "Guardar cambios", y lo activa con el puntero, el dedo o el teclado.

**Why this priority**: es el uso que justifica el componente; sin él no hay
acciones en ninguna pantalla.

**Independent Test**: se renderiza un botón principal, se activa con clic,
`Enter` y `Space`, y se comprueba que la acción se ejecuta una vez por
activación.

**Acceptance Scenarios**:

1. **Given** un botón principal, **When** se hace clic, **Then** la acción se
   ejecuta una vez.
2. **Given** un botón con foco de teclado, **When** se pulsa `Enter` o
   `Space`, **Then** la acción se ejecuta una vez.
3. **Given** un botón con foco de teclado, **When** se llega con `Tab`,
   **Then** se ve el anillo de foco del sistema.
4. **Given** un botón dentro de un formulario sin tipo indicado, **When** se
   activa, **Then** no envía el formulario.

---

### User Story 2 - Distinguir la jerarquía de las acciones (Priority: P1)

En una vista con varias acciones, quien la usa distingue cuál es la
principal, cuáles son secundarias y cuál destruye algo.

**Why this priority**: una vista con varias acciones iguales obliga a leer
todas; la jerarquía guía (rasgo Orientadora).

**Independent Test**: se renderizan todas las variantes juntas en Light y
Dark, B2B y B2C, y se comprueba que cada una usa sus tokens y cumple
contraste.

**Acceptance Scenarios**:

1. **Given** las variantes juntas, **When** se miran, **Then** la principal
   tiene relleno de acción, la de peligro relleno de peligro y las demás se
   distinguen sin relleno de color.
2. **Given** cualquier variante en cualquier tema y producto, **When** se mide
   el contraste, **Then** la etiqueta cumple 4.5:1 sobre su fondo en reposo,
   hover y presionado.
3. **Given** la variante con contorno, **When** se mide su borde, **Then**
   cumple 3:1 contra la superficie.

---

### User Story 3 - Elegir el tamaño según el contexto (Priority: P2)

Quien construye una pantalla usa un botón pequeño en una tabla densa, el
mediano por defecto y el grande en una acción destacada.

**Why this priority**: el mediano cubre la mayoría de los casos; los otros dos
evitan que cada pantalla invente medidas.

**Independent Test**: se renderizan los tres tamaños y se mide su altura, su
relleno y el tamaño de su texto e icono.

**Acceptance Scenarios**:

1. **Given** `sm`, `md` y `lg`, **When** se miden, **Then** su altura mínima
   es `--size-32`, `--size-40` y `--size-48`.
2. **Given** el tamaño no se indica, **When** se renderiza, **Then** es `md`.
3. **Given** cualquier tamaño, **When** se mide el área de pulsación, **Then**
   es de al menos 24 por 24 píxeles CSS.

---

### User Story 4 - Acompañar la etiqueta con un icono (Priority: P2)

Quien construye la pantalla pone un icono antes o después de la etiqueta, por
ejemplo una flecha después de "Siguiente".

**Why this priority**: refuerza la acción, pero la etiqueta ya la nombra.

**Independent Test**: se renderiza un botón con icono en el slot de inicio y
otro en el de fin; se comprueba tamaño, separación, color y que el lector de
pantalla solo anuncia la etiqueta.

**Acceptance Scenarios**:

1. **Given** un Icon en el slot de inicio, **When** se renderiza, **Then**
   aparece antes de la etiqueta en el orden de lectura, con el tamaño de icono
   del tamaño del botón y el color de la etiqueta.
2. **Given** un icono en un botón, **When** el lector de pantalla lo anuncia,
   **Then** el nombre accesible es solo la etiqueta.
3. **Given** dirección de derecha a izquierda, **When** se renderiza, **Then**
   el slot de inicio queda a la derecha y una flecha direccional se refleja.

---

### User Story 5 - Acción que tarda (Priority: P2)

Quien activa "Guardar cambios" ve que el sistema está trabajando y no puede
activar la acción dos veces.

**Why this priority**: evita envíos dobles y deja claro que algo pasa
(rasgo Orientadora).

**Independent Test**: se renderiza un botón en `loading`, se intenta activarlo
y se comprueba que no ejecuta la acción, que conserva el foco y su ancho, y
que el lector de pantalla anuncia el texto de carga.

**Acceptance Scenarios**:

1. **Given** un botón en `loading`, **When** se hace clic o se pulsa `Enter`,
   **Then** la acción no se ejecuta.
2. **Given** un botón con foco que pasa a `loading`, **When** cambia el
   estado, **Then** el foco sigue en el botón.
3. **Given** un botón que pasa a `loading`, **When** cambia el estado,
   **Then** su ancho no cambia.
4. **Given** un botón en `loading` con texto de carga "Guardando", **When** el
   lector de pantalla lo anuncia, **Then** anuncia "Guardando" y que está
   ocupado.

---

### User Story 6 - Acción no disponible (Priority: P3)

Una acción que todavía no se puede hacer se ve inactiva y no responde.

**Why this priority**: es frecuente, pero la guía de voz pide explicar el
porqué cerca del botón; deshabilitar no reemplaza esa explicación.

**Independent Test**: se renderiza un botón deshabilitado y se comprueba que no
responde, que se ve inactivo y que el estado se anuncia.

**Acceptance Scenarios**:

1. **Given** un botón deshabilitado, **When** se hace clic, **Then** la acción
   no se ejecuta.
2. **Given** un botón deshabilitado, **When** se navega con `Tab`, **Then** no
   recibe foco.
3. **Given** un botón deshabilitado, **When** el lector de pantalla lo
   anuncia, **Then** lo anuncia como no disponible.

### Edge Cases

- **Etiqueta larga**: la etiqueta va siempre en una sola línea; el botón
  crece a lo ancho. Nunca se recorta con puntos suspensivos.
- **Botón más ancho que su contenedor**: el botón no se encoge ni parte la
  etiqueta. Si no cabe, quien arma la pantalla acorta el texto o reorganiza
  las acciones (por ejemplo, Cluster pasa los botones a la línea siguiente).
- **Etiqueta vacía**: la herramienta de tipos exige `children`. Un botón sin
  texto visible es IconButton.
- **Zoom al 200% o letra base grande**: alturas, rellenos y texto escalan
  porque los tokens están en `rem`; el borde y el foco siguen en px.
- **Modo de alto contraste de Windows**: el contorno del botón y el anillo de
  foco siguen visibles.
- **Dos activaciones rápidas** sobre un botón que pasa a `loading`: la segunda
  no ejecuta la acción.

## Requirements *(mandatory)*

### API de props

Button renderiza un solo `<button>`. Según el Principio IV extiende sus
atributos, acepta `ref` y reenvía el resto.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `children` | texto | — (obligatoria) | Etiqueta visible |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'danger'` | `'primary'` | Jerarquía visual |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Altura, relleno y tamaño de texto e icono |
| `slotStart` | `IconName` | — | Icon antes de la etiqueta |
| `slotEnd` | `IconName` | — | Icon después de la etiqueta |
| `disabled` | booleano | `false` | Acción no disponible |
| `loading` | booleano | `false` | Acción en curso |
| `loadingLabel` | texto | — (obligatoria si `loading`) | Texto que se muestra y anuncia durante la carga |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Igual que el `<button>` nativo, con otro default |

Los slots reciben el nombre de un icono del catálogo, no un nodo libre, para
que el tamaño y el color los fije Button y no quien lo usa.

### Variantes

| Variante | Para qué | Fondo | Etiqueta | Borde |
| --- | --- | --- | --- | --- |
| `primary` | La acción principal de la vista; una sola por zona | `--color-action-primary*` | `--color-text-on-action*` | Ninguno |
| `secondary` | Acciones alternativas, como "Cancelar" | Transparente en reposo; fondo neutro de hover y presionado | `--color-text` | Borde de control que cumple 3:1 |
| `tertiary` | Acciones de menor peso dentro de un contenido | Transparente en reposo; fondo neutro de hover y presionado | `--color-action-tertiary-text` | Ninguno |
| `danger` | Acciones que destruyen o no se pueden deshacer | `--color-danger*` | `--color-text-on-danger*` | Ninguno |

`secondary` y `tertiary` comparten los fondos neutros de hover y presionado.
Como hoy no existen tokens Semantic para ese par ni para el borde de control,
esta spec los crea (FR-016). Sus valores los elige el plan midiendo contraste
y se documentan en el Manual de marca.

### Medidas por tamaño

| Tamaño | Altura mínima | Relleno inline | Separación | Texto | Icono |
| --- | --- | --- | --- | --- | --- |
| `sm` | `--size-32` | `--space-12` | `--space-4` | `--font-size-body-sm` | `--icon-size-sm` |
| `md` | `--size-40` | `--space-16` | `--space-8` | `--font-size-body-sm` | `--icon-size-md` |
| `lg` | `--size-48` | `--space-20` | `--space-8` | `--font-size-body` | `--icon-size-md` |

Peso de la etiqueta: `--font-weight-semibold`. Radio: `--radius-pill` en los
tres, según el rol Píldora del Manual de marca.

### Estados

| Estado | Aplica | Cómo se ve | Cómo se anuncia |
| --- | --- | --- | --- |
| default | Sí | Tokens de reposo de la variante | Rol botón con la etiqueta |
| hover | Sí | Tokens `-hover` de la variante | Sin cambio |
| active | Sí | Tokens `-active` de la variante | Sin cambio |
| focus | Sí | Anillo de foco del sistema en `:focus-visible` | Sin cambio |
| disabled | Sí | Fondo `--color-surface-muted`, texto `--color-text-muted`, sin borde de color | No disponible |
| loading | Sí | Ver FR-012 | Ocupado, con el texto de carga |
| error | No | Un botón no tiene error propio; el error de la acción lo muestra Alert o el campo afectado | — |

### Functional Requirements

- **FR-001**: Button DEBE renderizar un `<button>` nativo con `type="button"`
  por defecto.
- **FR-002**: Button DEBE tener etiqueta visible. NO DEBE renderizarse sin
  `children`.
- **FR-003**: Cada variante DEBE usar solo tokens Semantic o Component para
  fondo, texto y borde en reposo, hover y presionado, en Light y Dark, B2B y
  B2C.
- **FR-004**: La variante principal DEBE usar `--color-action-primary*` y
  `--color-text-on-action*`; la de peligro, `--color-danger*` y
  `--color-text-on-danger*`.
- **FR-005**: Una variante con contorno DEBE tener un borde de
  `--border-width` que cumpla 3:1 contra las superficies del modo. Si ningún
  token existente lo cumple, se crea un token Semantic de borde de control en
  esta misma spec.
- **FR-006**: La etiqueta DEBE cumplir 4.5:1 sobre el fondo de la variante en
  reposo, hover y presionado.
- **FR-007**: El foco DEBE ser el anillo del sistema (`--focus-ring-width`,
  `--focus-ring-offset`, `--color-focus-ring`) en `:focus-visible`. La
  variante `danger` usa `--color-focus-ring-danger`, el rojo de su relleno,
  según la guía de accesibilidad.
- **FR-008**: El tamaño DEBE seguir la tabla de medidas, con `md` por defecto.
- **FR-009**: La etiqueta DEBE ir en una sola línea: el botón crece a lo
  ancho y no se encoge dentro de una fila flexible. NO DEBE recortarse ni
  partirse.
- **FR-010**: Los iconos de los slots DEBEN ser decorativos (ocultos al lector
  de pantalla), tomar el color de la etiqueta y respetar el orden lógico de
  inicio y fin.
- **FR-011**: Deshabilitado DEBE usar el atributo nativo `disabled`: no
  responde, no recibe foco y se anuncia como no disponible.
- **FR-012**: En `loading`, Button DEBE: no ejecutar la acción, conservar el
  foco, conservar su ancho, mostrar y anunciar `loadingLabel`, y marcarse como
  ocupado. El indicador visual es el icono `loader-circle` girando con
  `--duration-spin`, según la sección Movimiento del Manual de marca. Ocupa el
  lugar del slot de inicio; si la persona pidió reducir el movimiento, no gira.
- **FR-013**: Button NO DEBE traer texto fijo. Etiqueta y texto de carga
  llegan por props, en el idioma de la interfaz.
- **FR-014**: Button NO DEBE agregar margen exterior. La separación con otras
  piezas la pone el contenedor (Cluster, Inline o Stack).
- **FR-015**: El cambio de color entre estados NO DEBE animarse (Manual de
  marca, Movimiento).
- **FR-016**: Esta spec DEBE crear los tokens que faltan, en sus capas y con
  par claro y oscuro, B2B y B2C:
  - Semantic: borde de control (3:1 contra las superficies del modo) y fondos
    neutros de hover y presionado para `secondary` y `tertiary`, sobre los que
    `--color-text` cumple 4.5:1, y el texto del terciario
    (`--color-action-tertiary-text`), que cumple 4.5:1 sobre ellos donde
    `--color-link` de B2C no llega (research R1).
  - Foundations: un primitivo `--duration-*`; Semantic: `--duration-spin`.
  - Semantic: `--color-focus-ring-danger`, igual a `--color-danger` en cada
    modo (3:1 contra las superficies: peor caso medido 3.79:1).
- **FR-017**: `loader-circle` DEBE entrar al catálogo de Icon por el proceso
  de revisión de la spec 001: es de Lucide en línea, no repite el significado
  de otro icono y no es direccional. Es un cambio minor del paquete.

### Texto (voz y tono)

Button no trae cadenas. Ejemplos para las historias, en los dos idiomas:

| Uso | Español | Inglés |
| --- | --- | --- |
| Principal | Guardar cambios | Save changes |
| Secundaria | Cancelar | Cancel |
| Peligro | Eliminar proyecto | Delete project |
| Con icono de fin | Siguiente | Next |
| Carga | Guardando | Saving |
| Deshabilitado, con explicación junto al botón | Completa los campos obligatorios para continuar. | Fill in the required fields to continue. |

### Accesibilidad

1. **Elemento**: `<button>` nativo. Rol botón.
2. **Nombre accesible**: la etiqueta visible; en `loading`, `loadingLabel`.
   Los iconos no forman parte del nombre.
3. **Teclado**: `Tab` y `Shift+Tab` llevan el foco al botón y fuera de él.
   `Enter` y `Space` lo activan. `Escape` no aplica.
4. **Estados anunciados**: deshabilitado como no disponible; carga como
   ocupado con su texto.
5. **Contraste**: etiqueta 4.5:1 con `--color-text-on-action*`,
   `--color-text-on-danger*` o el texto de la variante; borde 3:1 (FR-005);
   foco 3:1 con `--color-focus-ring`.
6. **Tamaño del objetivo**: altura mínima `--size-32` en `sm`, por encima de
   24 por 24.
7. **Auditoría y prueba manual**: la auditoría cubre nombre, rol y contraste
   de cada historia. Queda pendiente hasta una corrida real; no se documenta
   cero violaciones sin esa corrida. La prueba manual de teclado comprueba
   `Tab`, `Enter`, `Space` y que el foco se conserva al pasar a `loading`.

## Conformidad con las guías

- **Manual de marca**: usa los roles de acción, peligro, texto, superficie,
  borde y foco por nombre; en claro y oscuro cambian por tema sin tocar
  Button. Usa `--radius-pill` (el botón pasó del rol Control al rol Píldora
  en la tabla de Forma el 2026-12-11) y `--border-width`. No toca logo,
  información ni imagen. Usa la sección Movimiento, cerrada el 2026-12-11 para
  el indicador de carga antes de aprobar esta spec. Los tokens nuevos de
  FR-016 se documentan en el Manual de marca. Nada queda fuera de marca.
- **Voz y tono**: infinitivo, mayúscula de frase, sin vocabulario prohibido,
  textos en español e inglés, ningún texto fijo.
- **Accesibilidad**: cubierta en la sección anterior.
- **Patrones y composición**: Inline interno con slots de inicio y fin; los
  grupos de botones van en Cluster. No cierra Densidad: los tres tamaños los
  lista esta spec, como permite la guía.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las combinaciones de variante, estado, tema y
  producto cumple el contraste de etiqueta (4.5:1), borde (3:1) y foco (3:1).
- **SC-002**: Una activación produce exactamente una ejecución de la acción
  con clic, `Enter` y `Space`; cero ejecuciones en deshabilitado y en carga.
- **SC-003**: El ancho del botón no cambia al pasar a carga.
- **SC-004**: La auditoría de Storybook de Button queda pendiente hasta una
  corrida real; entonces, cero violaciones.
- **SC-005**: Ninguna pantalla posterior necesita estilos propios para un
  botón: las variantes y tamaños cubren los casos de las fases 1 y 2 del
  inventario.

## Assumptions

- El botón que navega es Link y el botón solo con icono es IconButton; quedan
  fuera de esta spec.
- Ancho completo no es una prop: si una pantalla necesita un botón a todo el
  ancho, lo hace su contenedor.
- Deshabilitado reutiliza `--color-surface-muted` y `--color-text-muted`. WCAG
  no exige contraste a un control inactivo; aun así se mantiene legible.
- El indicador de carga de Button es interno. Cuando se construya Spinner
  (fase 2), Button puede pasar a usarlo sin cambiar su API.
- El estado `loading` usa `aria-disabled` en vez de `disabled` para que el
  foco no se pierda.
