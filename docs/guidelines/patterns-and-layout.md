# Patrones de composición

Estado: rector. Una decisión marcada como abierta no es un valor por defecto.

Autoridad: esta guía obliga a las specs, a los planes y a la implementación.
Si entra en conflicto con `.specify/memory/constitution.md`, manda la constitución
y esta guía debe enmendarse.

## Para qué existe

Un componente no inventa su propio sistema de layout. Declara qué patrón de
esta guía usa, con qué slots, y de qué tokens de espacio salen su separación y
su relleno. La medida suelta no es un patrón.

## Reglas ya vigentes

- `variant` y `size` son uniones de strings. No hay booleanos paralelos de
  estilo (`isPrimary`, `isSmall`). `disabled` y `loading` sí pueden ser
  booleanos cuando el estado aplica.
- Un componente de un solo elemento extiende los atributos de ese elemento,
  acepta `ref` y reenvía el resto. Un compuesto expone slots, no un `...rest`
  ambiguo sobre varios nodos.
- Se prefiere `children` y slots con nombre antes que más props de contenido.
- El eje inline usa propiedades lógicas (`margin-inline`, `padding-inline`,
  `inset-inline`, `border-inline`, `text-align: start | end`).
- `top` y `bottom` pueden usarse mientras el sistema solo gire entre LTR y RTL.
- Un overlay que se posiciona con coordenadas medidas puede usar `left` y `top`.
  La spec nombra esa excepción.
- El espacio entre piezas y el relleno interno salen de tokens Semantic. En el
  componente se permiten `0`, `auto`, `none`, `100%`, `min-content`,
  `max-content`, `fit-content` y un `calc()` hecho solo de tokens.
- El contenido largo no se recorta en silencio. La spec dice si crece, hace
  wrap o tiene un overflow con nombre accesible.

## Patrones que una spec puede nombrar

La spec nombra uno o más. No describe un layout solo con píxeles.

| Patrón | Cuándo usarlo | Regla |
| --- | --- | --- |
| Stack | Piezas en columna, un solo ritmo vertical | Un `gap` de token. La alineación en el eje inline es lógica (`start`, `center`, `end`). |
| Inline | Piezas en fila que pueden pasar a la línea siguiente | `gap` de token. No se fija un ancho de ítem en píxeles para "que quepan". |
| Cluster | Grupo corto de acciones relacionadas | Las acciones son hermanas. La primaria, si existe, es una variante, no otra posición hardcodeada. |
| Center | Una pieza centrada en el espacio disponible | El centrado no recorta el contenido en viewports estrechos. |
| Sidebar | Columna asociada y contenido principal | En poco espacio, la columna asociada pasa después o antes según el orden de lectura, no con `left` fijo. |
| Switcher | Fila que se vuelve columna cuando ya no cabe | El quiebre usa el espacio disponible del contenedor, no un ancho de viewport escrito en el componente, hasta que exista un token de breakpoint. |

## Slots

Un slot tiene nombre, contenido esperado y si es obligatorio. `children` es el
slot por defecto y la spec dice qué acepta. Un slot no se sustituye por una
prop `leftIcon` y otra `rightIcon`: en el eje inline se llaman por inicio y
fin (`slotStart`, `slotEnd`) o se componen como hijos.

## Decisiones cerradas

Cerrada el 2026-12-01 y ampliada el 2026-12-10. Una sola escala gobierna el
espacio, el tamaño, los bordes y el ritmo vertical. Empieza en 1 y 2 y sigue
en múltiplos de 4.

`--space-*` es el espacio. `--size-*` es la misma escala cuando mide una pieza.
Los dos salen del primitivo `--scale-*`. El número del nombre es su medida en
px: `--space-16` mide 16px. Los pasos disponibles, con su valor en `rem` y px,
están en Storybook, en Foundations / Escala, que los lee en vivo de
`src/foundations/primitives.css`.

Un componente no escribe una medida suelta en px ni en `rem`. Usa el token.

Los pasos 1 y 2 son las únicas excepciones a los múltiplos de 4:

- Sirven para detalles finos: el grosor de una línea, un borde o un separador
  (`--border-width` sale del paso 1), el anillo de foco (sale del paso 2) y un
  ajuste fino de espacio o de tamaño dentro de una pieza.
- El ritmo entre piezas sigue en múltiplos de 4. Un `gap` entre tarjetas o el
  relleno de un contenedor no usa 1 ni 2.
- Se guardan en px, no en `rem`. Una línea debe seguir siendo fina aunque la
  persona agrande la letra base del navegador, y el anillo de foco no puede
  bajar del mínimo de WCAG. El resto de la escala se guarda en `rem` con base
  `16px = 1rem`.
- Una spec no añade otra excepción. Si la necesita, se enmienda esta guía
  antes.

`--radius-full` no está en la escala porque no es una medida: es el radio que
redondea por completo cualquier altura, para `--radius-pill`.

Los radios de control y contenedor sí salen de la escala. Los fija
`brand-identity.md`. Sus valores están en Foundations / Forma.

## Decisiones abiertas

Cerrarlas exige editar este archivo y, si introducen medidas, crear antes el
token en Foundations. El componente no estrena el número.

| Decisión | Qué falta | Mientras siga abierta |
| --- | --- | --- |
| Breakpoints | Umbrales como tokens, no como `1024px` en el componente | El componente responde al contenedor. No copia el `max-width: 1024px` de la plantilla. |
| Grid de página | Columnas, margen y gutter | No hay rejilla de 12 columnas implícita. Una vista de página no se aprueba como componente de librería hasta que esta fila esté cerrada. |
| Densidad | Compacta y cómoda, si el producto las necesita | `size` solo incluye valores que esta guía o la spec del componente listen, y cada uno mapea a tokens. |
| Z-index | Escala Semantic de capas | Un overlay no usa un número mágico. La spec de token de capa va primero. |

## Qué debe declarar una spec

1. Patrón o patrones de la tabla, y los slots con nombre.
2. Qué token `--space-*` o `--size-*` de la escala cerrada usa.
3. Comportamiento con texto largo y con dirección RTL.
4. Si usa `left` o `top` medidos, la excepción escrita.
5. Qué decisiones abiertas no cierra.

## Conformidad

Una spec cumple esta guía cuando el layout cabe en un patrón de la tabla, el
espacio y el tamaño salen de la escala cerrada, y el eje inline es lógico.
