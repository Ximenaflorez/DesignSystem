# Changelog

El paquete sigue SemVer. Mientras la versión sea `0.y.z`, un breaking change
sube el minor y se anota aquí.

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
