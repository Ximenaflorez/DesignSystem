# Manual de marca

Estado: rector. Una decisión marcada como abierta no es un valor por defecto.

Autoridad: esta guía obliga a las specs, a los planes y a la implementación.
Si entra en conflicto con `.specify/memory/constitution.md`, manda la constitución
y esta guía debe enmendarse.

## Para qué existe

La marca dice qué se puede reconocer como de este sistema y qué no. Una spec de
componente o de token no inventa logo, color de marca ni personalidad. Los usa
cuando ya están decididos aquí, o se detiene si todavía están abiertos.

## Reglas ya vigentes

Estas reglas vienen de la constitución y una spec no puede relajarlas:

- El color crudo (hex, `rgb`, `rgba`, `hsl`) y la escala numérica viven solo en
  `src/foundations/primitives.css`.
- Un componente consume tokens Semantic o Component. No nombra un hex.
- Las guías nombran tokens y reglas, no valores. El valor vive solo en
  `src/foundations/` y Storybook lo muestra en vivo, en Foundations y en las
  muestras de esta página. Cambiar un token no exige editar ninguna guía.
- Semantic debe poder expresarse en claro (`:root`) y en oscuro
  (`[data-theme="dark"]`).
- Sass, Less, Stylus, CSS-in-JS y Tailwind no son la forma de aplicar la marca.
- La plantilla de Vite (`src/App.css`, `src/index.css`) no es la marca. Sus
  colores no se copian a un componente ni se promueven a token sin una decisión
  registrada en esta guía.

## Decisiones cerradas

Color y tipografía se cerraron el 2026-12-01. El nombre de marca, la
personalidad y los colores de foco, peligro, advertencia y éxito se cerraron el
2026-12-04. La forma se cerró el 2026-12-07. La elevación y los iconos, el 2026-12-10. El movimiento de
carga, el 2026-12-11. El valor crudo está en
`src/foundations/primitives.css` y qué primitivo usa cada rol está en
`src/foundations/semantic.css`. Un componente no lee el primitivo: espera el
token Semantic o Component.

### Nombre de marca

La marca se llama **Ximena Alvarez**. Se escribe así, con mayúscula inicial en
nombre y apellido, sin tilde en Alvarez y sin abreviar.

### Personalidad

La marca tiene cinco atributos. Cada uno se reconoce por lo que se ve en el
producto o en el portafolio, no por un adjetivo en la spec.

| Atributo | Manifestación observable en el producto / portafolio |
| --- | --- |
| Sistémica | Arquitectura de información clara, uso de retículas estrictas, componentes reutilizables y navegación predecible. |
| Analítica | Casos de estudio estructurados desde el dato y el impacto medible; ausencia de elementos decorativos sin función. |
| Pragmática | Interfaces de alto contraste y lectura rápida, lenguaje directo y soluciones alineadas con la viabilidad técnica y accesibilidad. |
| Rigurosa | Consistencia milimétrica en tipografía y espaciados, documentación precisa y cobertura completa de estados interactivos. |
| Empática | Flujos sin fricción centrados en tareas reales, estados de error orientativos y microcopy que anticipa las dudas del usuario. |

Una spec que justifique una decisión visual o de redacción con la personalidad
nombra el atributo y la manifestación de esta tabla que cumple.

### Color de marca

Hay dos líneas de producto. No se mezclan en la misma superficie. El producto
por defecto es B2B. B2C se activa con `data-product="b2c"` en el mismo nodo que
el tema, o en un descendiente.

- B2B usa la escala teal, pasos 50 a 950. Tokens `--color-teal-*`.
- B2C usa la escala violet, pasos 50 a 950. Tokens `--color-violet-*`.
- Superficie y texto usan una escala neutral derivada, pasos 50 a 950.
  Tokens `--color-neutral-*`. No es una tercera marca.

Esas escalas son la base Light. El modo oscuro no tiene otra paleta: reutiliza
pasos de las mismas escalas en `[data-theme="dark"]`.

En Storybook, esta tabla muestra cada token pintado en Light y en Dark, con el
primitivo que usa. En las filas de acción y foco, el primer recuadro es B2B y
el segundo B2C.

<!-- samples:color:start -->

| Rol Semantic | Para qué |
| --- | --- |
| `--color-action-primary` | Relleno de la acción principal en reposo |
| `--color-action-primary-hover` | Relleno de la acción principal con el puntero encima |
| `--color-action-primary-active` | Relleno de la acción principal mientras se presiona |
| `--color-surface` | Fondo de la página |
| `--color-surface-raised` | Fondo de una pieza que se eleva sobre la página |
| `--color-surface-muted` | Fondo apagado, para zonas secundarias |
| `--color-text` | Texto principal |
| `--color-text-muted` | Texto secundario |
| `--color-border` | Borde y separador |
| `--color-focus-ring` | Anillo de foco |
| `--color-border-control` | Borde de un control sin relleno, como el botón secundario |
| `--color-border-control-hover` | Borde de un control con el puntero encima |
| `--color-action-subtle-hover` | Velo de hover de un control sin relleno |
| `--color-action-subtle-active` | Velo de presionado de un control sin relleno |
| `--color-action-tertiary-text` | Texto del botón terciario |
| `--color-focus-ring-danger` | Anillo de foco de un control de peligro |

<!-- samples:color:end -->

Reglas de contraste que todo cambio en `semantic.css` debe volver a medir:

- `--color-text` y `--color-text-muted` cumplen WCAG 2.2 AA, 4.5:1, sobre las
  tres superficies del modo. El borde no entra en esa medida.
- `--color-text-on-action*` es el neutral claro o el oscuro que pase 4.5:1
  sobre el relleno de ese estado. Puede cambiar entre reposo, hover y active.
- `--color-link` cumple 4.5:1 sobre las tres superficies del modo. No tiene
  por qué ser el mismo paso que la acción.
- `--color-border-control` y `--color-border-control-hover` cumplen 3:1 contra
  las tres superficies del modo y contra `--color-surface-raised`.
- Los velos `--color-action-subtle-*` son `--color-text` al 8% y al 12% sobre
  la superficie. `--color-text` y `--color-action-tertiary-text` cumplen
  4.5:1 sobre las tres superficies con y sin velo. `--color-link` de B2C no
  lo cumple sobre el velo; por eso el terciario tiene su propio token.

### Foco

`--color-focus-ring` sigue la línea de producto y cumple 3:1 contra las tres
superficies del modo. No tiene por qué ser el mismo paso que la acción. El
grosor y la separación del anillo están en `accessibility-guidelines.md`.

Un control de peligro usa `--color-focus-ring-danger`, que es el mismo rojo de
`--color-danger` en cada modo y no cambia entre B2B y B2C. También cumple 3:1
contra las tres superficies del modo.

### Colores de estado: peligro, advertencia y éxito

Los tres salen de escalas de Tailwind v4: peligro de red
(`--color-red-*`), advertencia de amber (`--color-amber-*`) y éxito de green
(`--color-green-*`). El verde se eligió lejos del teal para que éxito no se lea
como la acción B2B. Advertencia es el punto intermedio: algo requiere atención,
pero no es un error ni una confirmación.

Los estados no cambian entre B2B y B2C. Cada uno tiene tres capas:

- Relleno en reposo, hover y active (`--color-danger`, `--color-warning`,
  `--color-success` y sus estados), con su texto encima en
  `--color-text-on-danger*`, `--color-text-on-warning*` y
  `--color-text-on-success*`.
- Texto del estado sobre una superficie del modo (`--color-danger-text`,
  `--color-warning-text`, `--color-success-text`).
- Fondo suave del estado (`--color-danger-surface`, `--color-warning-surface`,
  `--color-success-surface`), para un aviso. Sobre él va el texto del estado o
  `--color-text`.

En Storybook, esta tabla muestra cada capa pintada en Light y en Dark, con el
texto que lleva encima y el primitivo que usa.

<!-- samples:state:start -->

| Rol Semantic | Para qué |
| --- | --- |
| `--color-danger` | Relleno de peligro en reposo |
| `--color-danger-hover` | Relleno de peligro con el puntero encima |
| `--color-danger-active` | Relleno de peligro mientras se presiona |
| `--color-danger-text` | Texto de peligro sobre una superficie |
| `--color-danger-surface` | Fondo suave de un aviso de peligro |
| `--color-warning` | Relleno de advertencia en reposo |
| `--color-warning-hover` | Relleno de advertencia con el puntero encima |
| `--color-warning-active` | Relleno de advertencia mientras se presiona |
| `--color-warning-text` | Texto de advertencia sobre una superficie |
| `--color-warning-surface` | Fondo suave de un aviso de advertencia |
| `--color-success` | Relleno de éxito en reposo |
| `--color-success-hover` | Relleno de éxito con el puntero encima |
| `--color-success-active` | Relleno de éxito mientras se presiona |
| `--color-success-text` | Texto de éxito sobre una superficie |
| `--color-success-surface` | Fondo suave de un aviso de éxito |

<!-- samples:state:end -->

Reglas de contraste que todo cambio en `semantic.css` debe volver a medir:

- `--color-text-on-danger*`, `--color-text-on-warning*` y
  `--color-text-on-success*` son el neutral claro o el oscuro que pase 4.5:1
  sobre el relleno de ese estado. Pueden cambiar entre reposo, hover y active.
- `--color-*-text` cumple 4.5:1 sobre las tres superficies del modo y sobre su
  `--color-*-surface`.
- Advertencia sale de una escala clara. Su relleno puede usar pasos más claros
  que peligro y éxito para seguir viéndose amarillo, siempre que su texto pase
  4.5:1.

El color nunca es la única señal de un estado. Un error, una advertencia o un
éxito también llevan texto y, si ayuda, un icono.

### Forma

Se cerró el 2026-12-07. El 2026-12-11, `--radius-control` bajó de 12 px a
8 px para alinearlo con el radio habitual de inputs en la industria, sin
acercarlo tanto a una píldora. Las esquinas son redondeadas y hay tres
radios, uno por rol. Hay un solo grosor de borde en todo el sistema. El
énfasis se marca con color, no con un borde más grueso.

| Rol | Token Semantic | Valor | Se usa en |
| --- | --- | --- | --- |
| Control | `--radius-control` | 8 px | Input, select, checkbox, elemento de menú |
| Contenedor | `--radius-container` | 16 px | Tarjeta, diálogo, panel, popover |
| Píldora | `--radius-pill` | completo | Botón, badge, chip, etiqueta, switch |
| Borde | `--border-width` | 1 px | Todo borde visible: input, tarjeta, botón con contorno, separador |

El radio de contenedor es mayor que el de control, y el de píldora redondea
por completo cualquier altura.

- Un componente no inventa un cuarto radio. Si una pieza no encaja en un rol,
  la spec lo dice y esta guía se enmienda antes.
- Un control dentro de un contenedor conserva su radio. No se ajusta para
  "seguir la curva" del contenedor.
- Un input con error o un elemento seleccionado cambia el color del borde, no
  su grosor. El anillo de foco no es un borde: su grosor está en
  `accessibility-guidelines.md`.

El subrayado de un enlace tampoco es un borde: es parte del texto. Tiene sus
propios roles, que no cambian entre temas ni productos.

| Rol | Token Semantic | Valor |
| --- | --- | --- |
| Subrayado | `--underline-width` | 1 px, en reposo |
| Subrayado con el puntero encima | `--underline-width-hover` | 2 px, en hover y presionado |
| Separación del subrayado | `--underline-offset` | 2 px entre el texto y la línea |

Un enlace va siempre subrayado; no depende del color para distinguirse del
texto. El grosor cambia sin animación.

En Storybook, debajo de esta tabla, cada rol se muestra con su radio y su
borde.

<!-- samples:shape -->

### Elevación

Se cerró el 2026-12-10. Hay tres niveles. La sombra es suave y difusa. Cada
nivel tiene una sombra y una superficie, y un componente usa las dos juntas.

| Nivel | Sombra | Superficie | Se usa en |
| --- | --- | --- | --- |
| Elevado | `--shadow-raised` | `--color-surface-raised` | Tarjeta que se separa del fondo |
| Flotante | `--shadow-floating` | `--color-surface-floating` | Menú, popover, tooltip |
| Modal | `--shadow-modal` | `--color-surface-modal` | Diálogo, panel lateral |

- En Light la elevación se marca sobre todo con la sombra.
- En Dark la sombra casi no se ve sobre fondo oscuro. Por eso es más opaca y
  cada nivel usa una superficie más clara que la página. Flotante y modal
  comparten superficie: el siguiente paso más claro no deja que el texto
  secundario, el enlace y el texto de peligro pasen 4.5:1. El modal se
  distingue por su sombra más fuerte.
- Toda superficie de elevación cumple las mismas reglas de contraste que las
  superficies del modo: `--color-text`, `--color-text-muted`, `--color-link`,
  `--color-*-text` y el anillo de foco se miden también sobre ella.
- Un componente no inventa un cuarto nivel ni mezcla la sombra de un nivel con
  la superficie de otro.
- La sombra no reemplaza el borde de un control. Un input o un botón con
  contorno no lleva sombra.

Los valores y la muestra de cada nivel en Light y en Dark están en Storybook,
en Foundations / Sombras.

### Iconos

Se cerró el 2026-12-10. El sistema usa [Lucide](https://lucide.dev), licencia
ISC, solo en su estilo de línea. No se mezcla con otro set.

- Los iconos se copian como SVG al repo, no se instalan como paquete. El
  Principio VIII solo permite `react` y `react-dom` como dependencias de
  ejecución. Su procedencia queda registrada junto al aviso de licencia de
  Lucide.
- Hay un catálogo cerrado: un set inicial de iconos comunes, que crece por
  pedido. Cada icono nuevo pasa por revisión: es de Lucide en línea, no repite
  el significado de otro y dice si es direccional. Quien consume el sistema no
  trae iconos de fuera; pide agregarlos. El catálogo se ve en Storybook, en
  Contenido / Icon.
- El SVG conserva el trazo original de Lucide: `stroke="currentColor"`,
  `fill="none"`, extremos y uniones redondeados, y el grosor de trazo de Lucide
  sobre su lienzo de 24. El icono toma el color del texto que lo rodea; no
  tiene color propio.
- El estado activo o seleccionado no rellena el icono. Se marca con el color y
  el peso del texto de la pieza, por ejemplo `--color-action-primary` y
  `--font-weight-semibold` en la pestaña actual.

| Tamaño | Token Semantic | Acompaña a |
| --- | --- | --- |
| Pequeño | `--icon-size-sm` | `--font-size-caption` y `--font-size-body-sm` |
| Medio | `--icon-size-md` | `--font-size-body`, botones y controles |
| Grande | `--icon-size-lg` | Títulos `--font-size-heading-*` |

- Un componente no usa un tamaño de icono fuera de esta tabla.
- Un icono decorativo, que repite lo que ya dice el texto, lleva
  `aria-hidden="true"`. Un botón solo con icono necesita nombre accesible, según
  `voice-and-tone.md`.
- Un icono que comunica algo por sí solo cumple 3:1 contra lo adyacente.
- Un icono no es la única señal de un estado. Va con texto.

Los tamaños se ven en Storybook, en Foundations / Iconos.

### Movimiento

Se cerró el 2026-12-11, solo para el movimiento que comunica un estado en
curso. La entrada y salida de piezas sigue abierta.

- Solo se anima lo que dice que el sistema está trabajando: el indicador de
  carga. Nada se anima para decorar.
- El cambio de color entre reposo, hover y presionado es inmediato. No lleva
  transición.
- El indicador de carga es el icono `loader-circle` del catálogo, girando a
  velocidad constante. Su duración es el token Semantic `--duration-spin`, que
  sale de un primitivo `--duration-*` en Foundations. El giro es lineal.
- Si la persona pidió reducir el movimiento (`prefers-reduced-motion:
  reduce`), el indicador no gira. El estado se sigue entendiendo por el texto
  de carga, que siempre acompaña al indicador.
- Un componente no inventa otra duración ni otro easing. Si necesita uno, esta
  guía se enmienda antes.

### Tipografía

Lectura y título usan Fira Sans. El código usa Fira Code. Hay dos pesos:
regular y semibold. El tamaño va en `rem`. El interlineado cae en la grilla de
4px. No es el tamaño más 4px.

| Rol | Token de tamaño | Token de interlineado |
| --- | --- | --- |
| Caption / Badges | `--font-size-caption` | `--line-height-caption` |
| Body Small / UI Controls | `--font-size-body-sm` | `--line-height-body-sm` |
| Body Base | `--font-size-body` | `--line-height-body` |
| Heading SM | `--font-size-heading-sm` | `--line-height-heading-sm` |
| Heading MD | `--font-size-heading-md` | `--line-height-heading-md` |
| Heading LG | `--font-size-heading-lg` | `--line-height-heading-lg` |
| Display | `--font-size-display` | `--line-height-display` |

| Rol | Token Semantic |
| --- | --- |
| Familia de lectura | `--font-reading` |
| Familia de título | `--font-title` |
| Familia de código | `--font-code` |
| Peso regular | `--font-weight-regular` |
| Peso semibold | `--font-weight-semibold` |

En Storybook, debajo de esta tabla, cada rol se muestra con su familia, su
peso, su tamaño y su interlineado en `rem` y px.

<!-- samples:type -->

Los archivos de fuente, Latin y en los dos pesos, viven en
`src/foundations/fonts`. No se cargan desde un CDN. Si la familia no está
disponible, el navegador usa la reserva que define Foundations.

## Decisiones abiertas

Cerrar cualquiera de estas decisiones exige editar este archivo. No se cierra
dentro de la spec de un componente.

| Decisión | Qué falta | Mientras siga abierta |
| --- | --- | --- |
| Logo | Archivo, área de reserva, tamaño mínimo y usos prohibidos | No hay componente de logo. No se dibuja un sustituto. |
| Información | Rol de color para un mensaje informativo neutro, si hace falta | Una spec no reutiliza advertencia ni la acción para informar, ni añade un hex para cubrirlo. |
| Archivos de fuente fuera de Latin | Pesos o subconjuntos que no sean los dos pesos Latin del sistema | No se carga la fuente desde un CDN. |
| Imagen | Reglas de fotografía e ilustración: estilo, proporción y texto alternativo | No se publica una imagen de banco genérica como identidad de marca. |
| Movimiento de entrada y salida | Duración y easing para que una pieza aparezca o desaparezca (diálogo, menú, toast) | La pieza aparece y desaparece sin transición. El indicador de carga ya está decidido en Movimiento. |

## Qué debe declarar una spec

Antes de proponer un token o un componente visual, la spec declara:

1. Qué roles de esta guía usa, por nombre, no por valor crudo.
2. Qué decisiones abiertas toca. Si toca una, la spec no se aprueba hasta que
   esa decisión se cierre en este archivo.
3. Cómo se ve el mismo rol en claro y en oscuro.
4. Qué queda fuera de marca (un color de un solo uso, una familia tipográfica
   local, un icono suelto).

## Conformidad

Una spec cumple esta guía cuando:

- No introduce hex ni una familia tipográfica fuera de Foundations.
- No crea un rol de color, un logo ni un rasgo de personalidad que esta guía no
  liste ya como decidido.
- Nombra los roles que usa y el par claro/oscuro.
