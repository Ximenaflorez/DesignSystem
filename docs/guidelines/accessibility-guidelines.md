# Guía práctica de accesibilidad

Estado: rector. Una decisión marcada como abierta no es un valor por defecto.

Autoridad: esta guía obliga a las specs, a los planes y a la implementación.
Si entra en conflicto con `.specify/memory/constitution.md`, manda la constitución
y esta guía debe enmendarse. El Principio III sigue siendo la obligación de
fondo: WCAG 2.2 AA.

## Para qué existe

La constitución fija el nivel. Esta guía dice qué debe comprobar una spec y
qué debe enseñar la historia de Storybook. Una auditoría automática en cero no
se documenta como conformidad WCAG completa.

## Reglas ya vigentes

- El componente usa HTML semántico nativo. Si no basta, la spec nombra la
  primitiva accesible verificada que lo sustituye.
- El inventario por defecto es botón, enlace, input, checkbox, switch y
  diálogo nativo. Un combobox, menú, date picker o toast no se construye desde
  cero sin asumir el costo en la spec, o sin una primitiva headless incorporada
  por enmienda de la constitución.
- El contraste de texto cumple AA: 4.5:1, o 3:1 si el texto es grande. El
  límite de un control y el indicador de foco cumplen 3:1 contra lo adyacente.
- Todo interactivo se opera con `Tab`, `Shift+Tab`, `Enter`, `Space` y
  `Escape` en lo que el componente declara. Si una tecla no aplica, la spec lo
  dice.
- `:focus-visible` es visible. Quitar el outline sin reemplazo no cumple.
- El orden de tabulación sigue el orden de lectura visual.
- No hay trampa de teclado. Quien entra a un diálogo puede salir.
- El nombre accesible contiene la etiqueta visible.
- El objetivo táctil o el área de pulsación mide al menos 24 por 24 píxeles
  CSS, salvo la excepción de espaciado que permite WCAG 2.5.8.
- Si el componente se arrastra, existe otra forma de hacer la misma acción.
- Lo que aparece al pasar el puntero se puede descartar, y se puede usar, sin
  depender solo del hover.
- Icono o imagen que comunica lleva texto alternativo. Si es decorativo, el
  alt está vacío o el icono está oculto a la accesibilidad.
- El color no es el único canal de un estado (error, éxito, seleccionado).

## Qué va en la spec

La spec responde, en una sección de accesibilidad:

1. Elemento HTML o primitiva, y el rol expuesto si no es el nativo.
2. Nombre accesible y su relación con la etiqueta visible.
3. Teclado: tecla, foco antes, foco después. Incluye las teclas que no aplican.
4. Estados aplicables y cómo se anuncian, no solo cómo se ven.
5. Contraste del texto, del borde y del foco, nombrando los tokens Semantic
   que los sostienen. No pega un hex.
6. Tamaño mínimo del objetivo.
7. Qué cubre la auditoría de Storybook y qué queda para la prueba manual.

La prueba manual es obligatoria en un widget compuesto. En un control nativo
simple, la spec igual describe el teclado; la auditoría automática no reemplaza
esa descripción.

## Storybook

Cada estado aplicable tiene historia. La auditoría de esas historias queda en
cero violaciones. Un falso positivo se waiva en la spec, con la regla de la
herramienta y el motivo. El waiver no se esconde en un comentario del código.

La página de Docs de esta guía es el texto de este archivo. No se reescribe
dentro de la historia del componente.

## Decisiones cerradas

### Anillo de foco

Se cerró el 2026-12-06. Todo control interactivo muestra el mismo anillo en
`:focus-visible`:

| Propiedad | Token Semantic |
| --- | --- |
| Grosor | `--focus-ring-width` |
| Separación del borde del control | `--focus-ring-offset` |
| Color | `--color-focus-ring`, por modo y línea de producto, según `brand-identity.md` |
| Color en un control de peligro | `--color-focus-ring-danger`, el mismo rojo del relleno de peligro |

Sus valores están en Storybook, en Foundations / Forma.

```css
:focus-visible {
  outline: var(--focus-ring-width) solid var(--color-focus-ring);
  outline-offset: var(--focus-ring-offset);
}
```

- El anillo es un `outline`, no un `box-shadow`. El modo de alto contraste de
  Windows (`forced-colors`) borra las sombras pero conserva el outline.
- La separación hace que el anillo se dibuje sobre la superficie y no sobre el
  relleno del control. El 3:1 de `--color-focus-ring` está medido contra las
  superficies, no contra el relleno.
- `--focus-ring-width` no baja del grosor mínimo que pide WCAG 2.2 en 2.4.13
  (Apariencia del foco): 2 píxeles CSS.
- Se usa `:focus-visible`, no `:focus`. El anillo aparece al navegar con
  teclado y no con cada clic.
- Si el contenedor recorta el desbordamiento (`overflow: hidden`), la spec
  dice cómo deja ver el anillo completo. Un anillo cortado no cumple.
- Un componente no cambia el grosor, la separación ni el color del anillo. La
  única variación es la del control de peligro, que usa
  `--color-focus-ring-danger` para que el anillo no mezcle el rojo con el color
  de marca. Se cerró el 2026-12-11 y cumple el mismo 3:1 contra las
  superficies.

## Decisiones abiertas

| Decisión | Qué falta | Mientras siga abierta |
| --- | --- | --- |
| Primitiva headless | Si el sistema adoptará una, y cuál | No se añade la dependencia. El componente no nativo no se da por terminado. |
| Lector de pantalla de referencia | Con cuál se hace la prueba manual de los widgets compuestos | La prueba manual de teclado sí se exige. El anuncio del lector se describe por rol y nombre, sin citar un anuncio inventado. |
| Idioma del documento | `lang` de la página anfitriona | El componente no fija el idioma del documento. |

## Conformidad

Una spec cumple esta guía cuando el HTML, el teclado, el nombre, el contraste
por token y el tamaño del objetivo están escritos, y cuando no declara AA solo
porque la auditoría automática pasó.
