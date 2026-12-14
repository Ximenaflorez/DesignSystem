# Feature Specification: Icon

**Feature Branch**: `001-icon`

**Created**: 2026-12-10

**Status**: Aprobada el 2026-12-10

**Input**: User description: "Primero haz Icon y luego sigues con Button."

**Categoría en Storybook**: Contenido (decisión 0003). Fase 1.

## Propósito

Icon muestra un icono de Lucide, en estilo de línea, con uno de los tres
tamaños del sistema y el color del texto que lo rodea. Es la única forma de
poner un icono en un componente del sistema: Button, IconButton, Alert,
Checkbox y los demás lo usan en vez de pegar un SVG suelto.

## Anatomía

1. **Lienzo**: cuadrado del tamaño elegido (`--icon-size-sm`, `-md` o `-lg`).
2. **Trazo**: el dibujo de Lucide, en el color del texto que lo rodea, sin
   relleno, con extremos y uniones redondeados.
3. **Texto alternativo** (opcional): solo cuando el icono comunica algo por sí
   solo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Poner un icono decorativo junto a un texto (Priority: P1)

Quien construye un componente o una pantalla pone un icono al lado de un texto
que ya dice lo mismo, por ejemplo una flecha junto a "Siguiente". El icono se
ve del tamaño y color correctos, y el lector de pantalla lo ignora.

**Why this priority**: es el uso más común y el que Button necesita para sus
iconos opcionales.

**Independent Test**: se renderiza un icono junto a un texto y se comprueba su
tamaño, que toma el color del texto y que no aparece en el árbol de
accesibilidad.

**Acceptance Scenarios**:

1. **Given** un texto en `--color-text`, **When** se pone un icono sin texto
   alternativo a su lado, **Then** el icono se pinta en ese mismo color y el
   árbol de accesibilidad no lo expone.
2. **Given** un contenedor que cambia su color de texto (hover, peligro,
   estado activo), **When** cambia el color, **Then** el icono cambia con él
   sin configuración adicional.
3. **Given** el tamaño no se indica, **When** se renderiza el icono, **Then**
   mide `--icon-size-md`.

---

### User Story 2 - Elegir el tamaño según el texto que acompaña (Priority: P1)

Quien usa el icono elige pequeño, medio o grande según la tabla de tamaños del
Manual de marca, y no puede pedir un tamaño fuera de ella.

**Why this priority**: el Manual de marca prohíbe tamaños fuera de la tabla;
sin esto cada componente inventaría el suyo.

**Independent Test**: se renderiza el mismo icono en los tres tamaños y se
mide el lienzo de cada uno.

**Acceptance Scenarios**:

1. **Given** tamaño pequeño, medio o grande, **When** se renderiza, **Then** el
   lienzo mide `--icon-size-sm`, `--icon-size-md` o `--icon-size-lg`.
2. **Given** un tamaño que no está en la tabla, **When** alguien intenta
   usarlo, **Then** la herramienta de tipos lo rechaza antes de ejecutar.

---

### User Story 3 - Icono que comunica algo por sí solo (Priority: P2)

A veces el icono no tiene texto al lado y significa algo, por ejemplo un
indicador de advertencia en una tabla. Quien lo usa le da un texto
alternativo y el lector de pantalla lo anuncia como imagen con ese nombre.

**Why this priority**: es menos frecuente y casi siempre hay texto visible;
pero sin esto un icono con significado quedaría mudo.

**Independent Test**: se renderiza un icono con texto alternativo y se
comprueba que el árbol de accesibilidad expone una imagen con ese nombre.

**Acceptance Scenarios**:

1. **Given** un icono con texto alternativo "Advertencia", **When** se
   renderiza, **Then** se expone como imagen con nombre "Advertencia".
2. **Given** un icono dentro de un botón sin texto visible, **When** se revisa
   la spec del botón, **Then** el nombre accesible lo da el botón, no el icono
   (esto lo resuelve IconButton; Icon no lo duplica).

---

### User Story 4 - Iconos direccionales en idiomas de derecha a izquierda (Priority: P3)

Una flecha o un chevron que indica "siguiente" o "atrás" apunta en el sentido
de lectura. Cuando la página está en un idioma de derecha a izquierda, se
refleja.

**Why this priority**: el sistema usa propiedades lógicas (Principio V); hoy
los idiomas son español e inglés, así que el impacto inmediato es bajo.

**Independent Test**: se renderiza un icono direccional dentro de un
contenedor con dirección de derecha a izquierda y se comprueba que se ve
reflejado; un icono no direccional no cambia.

**Acceptance Scenarios**:

1. **Given** un icono marcado como direccional, **When** la dirección es de
   derecha a izquierda, **Then** se dibuja reflejado en horizontal.
2. **Given** un icono no direccional (por ejemplo una marca de verificación),
   **When** la dirección es de derecha a izquierda, **Then** no cambia.

### Edge Cases

- **Nombre de icono inexistente**: la herramienta de tipos lo rechaza; nunca
  se renderiza un hueco vacío en silencio.
- **Texto alternativo vacío** (cadena vacía): se trata como decorativo.
- **Modo de alto contraste de Windows**: el trazo sigue el color de texto del
  sistema y sigue visible.
- **Icono dentro de un texto que hace salto de línea**: el icono no se
  deforma ni se encoge.
- **Zoom del navegador al 200%**: el icono escala con el texto porque los
  tamaños son tokens en `rem`.

## Requirements *(mandatory)*

### API de props

Icon renderiza un solo elemento gráfico; según el Principio IV extiende sus
atributos, acepta `ref` y reenvía el resto de atributos.

| Prop | Tipo | Default | Qué hace |
| --- | --- | --- | --- |
| `name` | Unión cerrada de los nombres del catálogo | — (obligatoria) | Qué icono dibujar |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tamaño según la tabla del Manual de marca |
| `label` | texto | — | Texto alternativo. Si falta o está vacío, el icono es decorativo |

No hay prop de color, de grosor de trazo ni de relleno.

### Variantes

Solo `size`: `sm`, `md`, `lg`. No hay variantes de color ni de estilo.

### Estados

| Estado | Aplica | Por qué |
| --- | --- | --- |
| default | Sí | Único estado propio |
| hover | No | Icon no es interactivo; el color lo hereda del componente que lo contiene |
| active | No | Igual que hover; el estado activo no rellena el icono (Manual de marca) |
| focus | No | No recibe foco |
| disabled | No | El componente que lo contiene cambia el color del texto y el icono lo sigue |
| loading | No | Un indicador de carga es Spinner, no Icon |
| error | No | El estado de error lo comunica el componente que lo contiene, con texto |

### Functional Requirements

- **FR-001**: Icon DEBE dibujar solo iconos del catálogo del sistema, copiados
  de Lucide en estilo de línea, sin mezclar otro set.
- **FR-002**: El trazo DEBE conservar el estilo original de Lucide: sin
  relleno, extremos y uniones redondeados, y el grosor de Lucide sobre su
  lienzo de 24.
- **FR-003**: El color del trazo DEBE ser el color del texto que lo rodea. Icon
  NO DEBE tener color propio.
- **FR-004**: El tamaño DEBE ser uno de `--icon-size-sm`, `--icon-size-md` o
  `--icon-size-lg`, con `md` por defecto.
- **FR-005**: Sin texto alternativo, el icono DEBE quedar oculto al árbol de
  accesibilidad.
- **FR-006**: Con texto alternativo, el icono DEBE exponerse como imagen con
  ese nombre.
- **FR-007**: El icono NO DEBE recibir foco ni responder a teclado o puntero
  por sí mismo.
- **FR-008**: El catálogo DEBE marcar qué iconos son direccionales; esos DEBEN
  reflejarse en horizontal cuando la dirección es de derecha a izquierda.
- **FR-009**: El icono NO DEBE encogerse ni deformarse dentro de una fila
  flexible o un texto que salta de línea.
- **FR-010**: Cada icono copiado DEBE registrar su procedencia (nombre en
  Lucide y versión) junto al aviso de licencia ISC de Lucide.
- **FR-011**: El catálogo inicial DEBE contener estos 40 iconos comunes,
  con su nombre de Lucide:
  - Acción: `check`, `x`, `plus`, `minus`, `pencil`, `trash-2`, `copy`,
    `download`, `upload`, `refresh-cw`, `search`, `funnel`.
  - Dirección: `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`,
    `arrow-left`, `arrow-right`, `external-link`.
  - Navegación y menú: `menu`, `ellipsis`, `ellipsis-vertical`, `house`,
    `settings`, `log-out`.
  - Persona y comunicación: `user`, `users`, `bell`, `mail`.
  - Tiempo y archivo: `calendar`, `clock`, `file`.
  - Visibilidad y seguridad: `eye`, `eye-off`, `lock`.
  - Estado: `circle-alert`, `triangle-alert`, `circle-check`, `circle-x`,
    `circle-help`.
- **FR-012**: Quien consume el paquete DEBE usar solo iconos del catálogo.
  Icon NO DEBE aceptar un SVG ni un icono de Lucide traído desde fuera. Si
  falta un icono, se pide agregarlo al catálogo.
- **FR-013**: Agregar un icono al catálogo DEBE pasar por revisión: el pedido
  dice qué icono de Lucide es y para qué se usa, y la revisión comprueba que
  sea del estilo de línea, que no repita el significado de uno que ya existe
  y que quede marcado como direccional si apunta en el sentido de lectura.
  Es un cambio minor del paquete y se registra en el changelog. Quitar o
  renombrar un icono es breaking change (Principio X).
- **FR-014**: Storybook DEBE mostrar el catálogo completo, con el nombre de
  cada icono, para que quien busca vea qué existe antes de pedir uno.
- **FR-015**: Icon NO DEBE agregar relleno ni margen. El aire interno ya está
  en el lienzo de Lucide; el espacio alrededor lo define el componente que lo
  contiene con tokens de espacio.

### Accesibilidad

1. **Elemento**: gráfico vectorial en línea. Decorativo: oculto a la
   accesibilidad. Con texto alternativo: rol de imagen con ese nombre.
2. **Nombre accesible**: el texto alternativo, si existe. Icon no tiene
   etiqueta visible propia. El texto lo escribe quien lo usa, en español y en
   inglés según `voice-and-tone.md`; Icon no trae ninguna cadena escrita.
3. **Teclado**: no aplica ninguna tecla (`Tab`, `Shift+Tab`, `Enter`, `Space`,
   `Escape`). Icon no es interactivo y no entra en el orden de tabulación.
4. **Estados anunciados**: ninguno propio.
5. **Contraste**: hereda el color del texto que lo rodea, que ya cumple 4.5:1
   por los tokens `--color-text`, `--color-text-muted`, `--color-*-text` y
   `--color-text-on-*`. Un icono que comunica por sí solo cumple 3:1 contra lo
   adyacente; ese 3:1 lo garantiza usar uno de esos tokens.
6. **Tamaño del objetivo**: no aplica; Icon no es un objetivo. El área de
   pulsación de un botón con icono la define el botón.
7. **Auditoría y prueba manual**: la auditoría de Storybook revisa que el
   icono decorativo no se exponga y que el icono con texto alternativo tenga
   nombre. Queda pendiente hasta una corrida real; no se documenta cero
   violaciones sin esa corrida. No hay prueba manual de teclado porque no es
   interactivo.

### Key Entities

- **Catálogo de iconos**: la lista cerrada de iconos copiados de Lucide. Cada
  entrada tiene su nombre, su dibujo, si es direccional y su procedencia.

## Conformidad con las guías

- **Manual de marca**: usa Lucide en línea, `--icon-size-sm/md/lg` y el color
  del texto. Claro y oscuro: el icono no tiene color propio, así que en los dos
  modos toma el token de texto que lo rodea. No toca decisiones abiertas (logo,
  información, imagen, movimiento). No queda nada fuera de marca.
- **Voz y tono**: Icon no trae texto. El texto alternativo lo escribe quien lo
  usa, en los dos idiomas.
- **Accesibilidad**: cubierta en la sección anterior. Toca la decisión abierta
  de idioma del documento solo para decir que Icon no fija `lang`.
- **Patrones y composición**: Icon no define layout. Se coloca dentro de
  Inline, Cluster o el slot de inicio o fin de otro componente.

## Andamiaje

Icon es el primer componente del sistema. La constitución exige confirmar
antes que Storybook construye con el Vite y el TypeScript del repo, y
registrarlo aquí. `storybook build` se ejecutó el 2026-12-10 con Storybook 11,
Vite 8 y TypeScript 6 del repo, y terminó sin errores. `tsc -b` y `eslint`
pasan en el mismo estado.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Los tres tamaños miden exactamente sus tokens en los dos modos,
  Light y Dark, y en las dos líneas de producto.
- **SC-002**: La auditoría de Storybook de Icon queda pendiente hasta una
  corrida real; entonces, cero violaciones.
- **SC-003**: Un icono decorativo no aparece en el árbol de accesibilidad y un
  icono con texto alternativo aparece con ese nombre exacto.
- **SC-004**: Cambiar el color del texto del contenedor cambia el color del
  icono sin tocar el icono, en el 100% de los casos probados (texto, texto
  apagado, peligro, acción).
- **SC-005**: Ningún componente posterior del sistema contiene un SVG de icono
  propio; todos usan Icon.

## Assumptions

- La versión de Lucide de la que se copian los iconos es la estable más
  reciente al implementar; queda anotada en el registro de procedencia.
- El catálogo inicial (FR-011) cubre los componentes de la fase 1 y las
  acciones más comunes de una interfaz B2B y B2C. Si un nombre cambió en la
  versión de Lucide que se copie, se usa el nombre nuevo y se anota.
- Los iconos direccionales del catálogo inicial son `chevron-left`,
  `chevron-right`, `arrow-left`, `arrow-right`, `external-link` y `log-out`.
- No se incluye un icono de información (`info`): el rol de color
  "Información" sigue abierto en el Manual de marca. `circle-help` es ayuda,
  no información.
- El indicador de carga no es un icono girando; lo resuelve Spinner y depende
  de la decisión abierta de Movimiento.
- El entry de la librería (`src/index.ts`) y la hoja de tokens de componente
  todavía no existen; el plan de esta spec los crea porque Icon es el primer
  export público.
