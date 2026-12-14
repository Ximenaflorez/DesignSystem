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

## HTML nativo y ARIA

WCAG 2.2 AA sigue siendo el nivel. ARIA entra cuando el HTML nativo no alcanza.
No sustituye al HTML: lo completa. Si el navegador ya expone el rol, el nombre
y el teclado, no se añade un rol encima.

### Qué es lo nativo

«Nativo» es el elemento HTML que el navegador ya entiende sin roles
añadidos: trae el rol, el nombre (si hay etiqueta) y el teclado del control.

En este sistema el inventario nativo por defecto es:

| Elemento | Qué aporta el navegador |
| --- | --- |
| `<button>` | Rol botón; `Enter` y `Space` |
| `<a href>` | Rol enlace; `Enter` |
| `<input>` (texto, email, etc.) | Campo; escritura y foco |
| `<input type="checkbox">` | Casilla; `Space` |
| `<input type="radio">` | Opción de grupo; flechas |
| `<dialog>` | Diálogo nativo; cierre con `Escape` cuando el agente lo soporta |
| `<label>` + `for` / envoltura | Nombre accesible del control |

Una casilla nativa no necesita `role="checkbox"` ni `aria-checked`: el
navegador ya lo expone. Pintar un cuadrado con un `div` y un clic no es
nativo: ahí no hay rol ni teclado hasta que se construyen a mano (y eso
casi siempre es un error si existía el input).

### Cuándo entra ARIA

ARIA (Accessible Rich Internet Applications) es el conjunto de roles y
atributos que se usan cuando el HTML no alcanza. Entra en estos casos:

1. **No existe el control en HTML.** El interruptor no tiene etiqueta nativa.
   Se usa un `<button>` con `role="switch"` y `aria-checked`. El Select del
   sistema es un cuadro combinado con lista: el HTML no trae esa lista
   estilable, así que la spec nombra `combobox` y `listbox`.
2. **Hay que anunciar un estado que el elemento no declara solo.** Error con
   `aria-invalid` y `aria-describedby`; alerta urgente con `role="alert"`;
   región de estado con `role="status"`.
3. **Hay que ocultar lo decorativo.** Un SVG de adorno lleva
   `aria-hidden="true"` para que no compita con el nombre del control.

ARIA no entra para «mejorar» un control que ya funciona. No se pone
`role="button"` en un `<button>`, ni `role="checkbox"` en un
`<input type="checkbox">`. Si el HTML basta, ARIA sobra.

![Nativo primero: casilla nativa a la izquierda; interruptor con rol a la derecha solo cuando no hay elemento nativo](./images/aria-nativo-vs-rol.jpg)

Estas cinco reglas obligan a la spec y al código:

1. **Se usa el elemento nativo cuando basta.** Si no basta, la spec nombra el
   rol y la primitiva.
   - Bien: casilla con `<input type="checkbox">` y etiqueta visible.
   - Mal: un `div` con clic que simula casilla y no declara rol ni teclado.
2. **Todo lo interactivo se opera con teclado** en las teclas que declara.
   - Bien: el switch responde a `Enter` y `Space` porque es un botón.
   - Mal: solo se enciende con el puntero.
3. **Todo lo interactivo tiene nombre accesible.** El nombre contiene la
   etiqueta visible.
   - Bien: el botón de cerrar se llama «Cerrar»; el icono es decorativo.
   - Mal: solo un icono X sin nombre.
4. **No se cambia la semántica de un elemento nativo.** Una casilla sigue
   siendo casilla. El rol se pone en el elemento que no trae ese
   comportamiento, como el botón del switch.
   - Bien: `<button type="button" role="switch" aria-checked="…">`.
   - Mal: `<input type="checkbox" role="switch">` (rompe el teclado de casilla).
5. **`aria-hidden` y `role="presentation"` no van en un elemento que recibe
   foco.**
   - Bien: el SVG decorativo lleva `aria-hidden="true"`; el botón padre tiene
     el nombre.
   - Mal: ocultar el botón entero a la accesibilidad y dejarlo en el tab.

Los atributos concretos (`aria-invalid`, `aria-describedby`, `role="alert"`)
viven en la spec del componente. Esta guía no es un catálogo de patrones.

## Widgets compuestos y patrón de teclado

Un combobox, menú, diálogo, toast o selector de fecha nombra en la spec el
patrón de las prácticas de autoría de ARIA (APG): rol, estados y teclas. Sin
ese patrón escrito, el componente no se da por terminado. El teclado no se
inventa en la implementación.

Ejemplo de lo que la spec tiene que dejar escrito antes de implementar:

| Widget | Rol | Teclas que la spec nombra |
| --- | --- | --- |
| Select (ya en el sistema) | `combobox` + `listbox` | Abrir, recorrer, confirmar, cerrar |
| Diálogo (aún no) | `dialog` | Entrar, salir, sin trampa de foco |
| Menú (aún no) | `menu` / `menuitem` | Flechas, `Enter`, `Escape` |

Mientras la decisión de la primitiva headless siga abierta, el costo de
construir el widget desde cero se asume en la spec, o el componente no se
cierra.

## Qué va en la spec

La spec responde, en una sección de accesibilidad:

1. Elemento HTML o primitiva, y el rol expuesto si no es el nativo.
2. Nombre accesible y su relación con la etiqueta visible.
3. Teclado: tecla, foco antes, foco después. Incluye las teclas que no aplican.
   En un widget compuesto, el patrón APG que aplica.
4. Estados aplicables y cómo se anuncian, no solo cómo se ven.
5. Contraste del texto, del borde y del foco, nombrando los tokens Semantic
   que los sostienen. No pega un hex.
6. Tamaño mínimo del objetivo.
7. Qué cubre la auditoría de Storybook y qué queda para la prueba manual.
   Si la auditoría no se corrió, la spec no escribe que pasó.

La prueba manual es obligatoria en un widget compuesto. En un control nativo
simple, la spec igual describe el teclado; la auditoría automática no reemplaza
esa descripción.

## Storybook

Cada estado aplicable tiene historia. La auditoría de esas historias queda en
cero violaciones. Un falso positivo se waiva en la spec, con la regla de la
herramienta y el motivo. El waiver no se esconde en un comentario del código.

No se documenta que la auditoría pasó si esa corrida no existe. Ejemplo: si el
navegador de las pruebas no arranca en el entorno, la spec describe el teclado
y deja la auditoría como pendiente; no escribe «cero violaciones».

Cero violaciones en una corrida real es necesario y no basta para declarar
conformidad WCAG 2.2 AA. La prueba manual de teclado sigue siendo obligatoria
en el widget compuesto.

La página de Docs de esta guía es el texto de este archivo. No se reescribe
dentro de la historia del componente.

## Decisiones cerradas

### HTML nativo y ARIA

Se cerró el 2026-12-14. La sección «HTML nativo y ARIA» fija qué es nativo,
cuándo entra ARIA, las cinco reglas, el patrón APG en widgets compuestos y
que no se documenta una auditoría que no se corrió. Obliga a las specs
nuevas y a revisar los componentes ya construidos: si la norma los toca,
se modifican.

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
por token y el tamaño del objetivo están escritos; cuando un widget compuesto
nombra el patrón APG; cuando no escribe que la auditoría pasó si esa corrida
no existe; y cuando no declara AA solo porque la auditoría automática pasó.
