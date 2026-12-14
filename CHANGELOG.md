# Changelog

El paquete sigue SemVer. Mientras la versión sea `0.y.z`, un breaking change
sube el minor y se anota aquí.

## 0.9.4 - 2026-12-14

### Cambiado

- Storybook muestra **Ximena Alvarez** en el encabezado del menú lateral.
- `README.md` describe el sistema hasta la fecha: flujo Spec Kit, componentes
  construidos, guías, Pages y accesibilidad.

## 0.9.3 - 2026-12-14

### Cambiado

- Inventario: la comprobación de accesibilidad ya no afirma «en cero» sin
  corrida. Exige la corrida real de axe y, si falta, deja la auditoría
  pendiente en la spec.

## 0.9.2 - 2026-12-14

### Cambiado

- `Select`: cada opción es `role="option"` sin semántica de botón
  (`div` + teclado APG). Cumple la regla de no cambiar un elemento nativo.
- Specs 001–008: la auditoría de Storybook queda pendiente hasta una corrida
  real; ya no se documenta «cero violaciones» sin esa corrida.

## 0.9.1 - 2026-12-14

### Cambiado

- Guía de accesibilidad: sección «HTML nativo y ARIA» (qué es nativo, cuándo
  entra ARIA, cinco reglas), patrón APG en widgets compuestos y auditoría
  solo si la corrida existe. Diagrama en Docs.

## 0.9.0 - 2026-12-14

### Añadido

- `VisuallyHidden`: texto en la página para el lector de pantalla, sin
  pintarlo ni ocupar espacio.
- `Alert`: aviso dentro de la vista, con icono, título, detalle junto y
  línea. Peligro, advertencia, éxito y neutro. No hay color de información.
- `Badge`: píldora de 24 px. El conteo es un círculo del mismo alto y usa
  el color de acción.

## 0.8.0 - 2026-12-14

### Añadido

- `Checkbox`: sí o no al lado de la etiqueta, con estado mixto. El cuadro
  mide 20 px y el clic cubre 32 px.
- `Switch`: activa o desactiva al instante. La pista queda a la mitad del
  título y la ayuda, y la perilla cabe centrada dentro.
- `RadioGroup`: una opción de una lista corta. La etiqueta del grupo va
  arriba y el punto elegido mide 12 px, centrado en el círculo.

## 0.7.0 - 2026-12-13

### Añadido

- `Select`: lista propia que sale del campo, del mismo ancho, sin anillo
  exterior al abrir. La flecha gira al abrir y al cerrar. La opción elegida
  usa el color de acción de marca.

## 0.6.0 - 2026-12-13

### Añadido

- `Field` y `TextField`: `slotStart` y `slotEnd` opcionales. Si no se pasan,
  el control no muestra icono y el padding sigue simétrico.

## 0.5.1 - 2026-12-13

### Cambiado

- `Field` comparte con `TextField` la superficie del control (borde, radio,
  tamaños, hover, foco y error). `size` aplica a input, select y textarea.
- En un `select` dentro de `Field`, la opción elegida y el `accent-color`
  usan `--color-action-primary` y `--color-text-on-action`.

## 0.5.0 - 2026-12-11

### Añadido

- `Field`: etiqueta, ayuda y error alrededor de un control. Conecta el
  nombre y la descripción sin ids de quien lo usa. `optional` exige
  `optionalLabel`.
- `TextField`: campo de una línea (`text`, `email`, `tel`, `url`) con
  tamaños `sm` / `md` / `lg` alineados con Button. Estados hover, foco,
  error, deshabilitado y solo lectura.
- Token Semantic: `--color-border-control-hover` (Light y Dark).

### Cambiado

- Manual de marca: documenta `--color-border-control-hover`.
- Inventario: una spec con `**Componentes**:` cuenta para cada nombre de
  la lista.

## 0.4.1 - 2026-12-11

### Cambiado

- `--radius-control`: de 12 px (`--scale-12`) a 8 px (`--scale-8`). Afecta a
  todo control que use ese radio (input, select, checkbox, menú).
- Manual de marca, Forma: documenta el valor de cada radio y la enmienda.

## 0.4.0 - 2026-12-11

### Añadido

- `Link`: lleva a otra página, sección o sitio. Siempre subrayado, en
  `--color-link`, con la letra del texto que lo rodea; el subrayado pasa de
  1 a 2 px en hover. `external` abre una pestaña nueva con
  `rel="noopener noreferrer"`, muestra el icono y exige `newTabLabel`.
- Tokens Semantic: `--underline-width`, `--underline-width-hover` y
  `--underline-offset`.

### Cambiado

- Manual de marca, Forma: el subrayado no es un borde y tiene sus propios
  roles.
- Inventario: el estado comprueba spec aprobada, los cuatro archivos, el
  export y el changelog; aparece el estado "En construcción".

## 0.3.0 - 2026-12-11

### Añadido

- `IconButton`: ejecuta una acción con un icono en lugar de texto. `icon` y
  `label` obligatorios; `label` es el nombre para el lector de pantalla.
  Mismas variantes que Button, con `tertiary` por defecto; cuadrado de 32, 40
  o 48 px; `disabled`; `loading` con `loadingLabel`. `type` es `'button'` por
  defecto. Sin tokens nuevos.

## 0.2.0 - 2026-12-11

### Añadido

- `Button`: ejecuta una acción en la vista actual. Variantes `primary`,
  `secondary`, `tertiary` y `danger`; tamaños `sm`, `md` y `lg`; iconos en
  `slotStart` y `slotEnd`; `disabled`; `loading` con `loadingLabel`, que
  conserva el foco y el ancho. `type` es `'button'` por defecto.
- Tokens Semantic: `--color-border-control`, `--color-action-subtle-hover`,
  `--color-action-subtle-active`, `--color-action-tertiary-text`,
  `--color-focus-ring-danger` y `--duration-spin`.
- Tokens Foundations: `--opacity-8`, `--opacity-12` y `--duration-800`.
- Icono `loader-circle` en el catálogo (41 iconos).

## 0.1.0 - 2026-12-10

### Añadido

- Entry público de la librería (`src/index.ts`) y hoja de estilos única
  `styles.css` con los tokens de Foundations y los estilos de los componentes.
- `Icon`: dibuja un icono del catálogo en `sm`, `md` o `lg`, con el color del
  texto que lo rodea. Decorativo por defecto; con `label` se expone como
  imagen. Los iconos direccionales se reflejan en derecha a izquierda.
- Catálogo inicial de 40 iconos de Lucide (`lucide-static` 1.89.0): check,
  copy, download, funnel, minus, pencil, plus, refresh-cw, search, trash-2,
  upload, x, arrow-left, arrow-right, chevron-down, chevron-left,
  chevron-right, chevron-up, external-link, ellipsis, ellipsis-vertical,
  house, log-out, menu, settings, bell, mail, user, users, calendar, clock,
  file, eye, eye-off, lock, circle-alert, circle-check, circle-help, circle-x
  y triangle-alert.
