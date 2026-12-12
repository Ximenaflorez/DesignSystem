# 0003. Componentes organizados por función, no por atomic design

Estado: aceptada. Registrada el 2026-12-10.

## Decisión

Los componentes se agrupan en Storybook por la tarea que resuelven, no por su
tamaño (átomos, moléculas, organismos).

El código no lleva categorías. Cada componente vive en
`src/components/<Nombre>/`, como fija el Principio VII, y se importa desde
`src/index.ts`. La categoría solo existe en el `title` de sus historias, por
ejemplo `title: 'Acciones/Button'`. Recategorizar un componente es editar ese
texto, no mover archivos ni romper imports.

## Categorías

El orden del menú lateral se fija en `storySorts` de `.storybook/main.ts`.

| Categoría | Para qué |
| --- | --- |
| Layout | Colocar piezas con los patrones de la guía |
| Acciones | Que el usuario haga algo |
| Formularios | Que el usuario ingrese o elija datos |
| Feedback | Informar estado o resultado |
| Navegación | Moverse entre vistas o secciones |
| Superposiciones | Contenido sobre la vista actual |
| Contenido | Mostrar información y texto |

## Inventario

El número es la fase de construcción (ver "Orden de construcción").

| Categoría | Componente | Fase | Qué es |
| --- | --- | --- | --- |
| Layout | Stack | 2 | Columna con un ritmo vertical |
| Layout | Inline | 2 | Fila que pasa a la línea siguiente |
| Layout | Cluster | 2 | Grupo corto de acciones hermanas |
| Layout | Center | 2 | Pieza centrada sin recortar |
| Layout | Sidebar | 4 | Columna asociada y contenido principal |
| Layout | Switcher | 4 | Fila que se vuelve columna |
| Layout | Container | 4 | Ancho máximo y margen de página |
| Layout | Grid | 4 | Rejilla de página |
| Acciones | Button | 1 | Acción principal, secundaria o de peligro |
| Acciones | IconButton | 1 | Acción solo con icono y nombre accesible |
| Acciones | Link | 1 | Ir a otra página o sección |
| Acciones | ButtonGroup | 2 | Botones relacionados juntos |
| Acciones | ToggleButton | 3 | Botón que se activa y desactiva |
| Acciones | MenuButton | 3 | Botón que abre un Menu |
| Formularios | Field | 1 | Label, ayuda y error alrededor de un control |
| Formularios | TextField | 1 | Texto de una línea |
| Formularios | Checkbox | 1 | Opción sí o no, o varias de una lista |
| Formularios | RadioGroup | 1 | Una opción de una lista corta |
| Formularios | Switch | 1 | Activar o desactivar al instante |
| Formularios | TextArea | 2 | Texto de varias líneas |
| Formularios | PasswordField | 2 | Contraseña con mostrar u ocultar |
| Formularios | SearchField | 2 | Búsqueda con limpiar |
| Formularios | NumberField | 2 | Número con límites |
| Formularios | Select | 3 | Una opción de una lista larga |
| Formularios | Combobox | 3 | Select con búsqueda |
| Formularios | Slider | 3 | Valor en un rango |
| Formularios | DatePicker | 4 | Fecha con calendario |
| Formularios | FileUpload | 4 | Subir archivos |
| Feedback | Alert | 1 | Mensaje de estado dentro de la vista |
| Feedback | Badge | 1 | Estado o conteo corto |
| Feedback | Spinner | 2 | Carga sin duración conocida |
| Feedback | Skeleton | 2 | Lugar del contenido mientras carga |
| Feedback | ProgressBar | 2 | Avance con duración conocida |
| Feedback | Banner | 3 | Mensaje que afecta a toda la página |
| Feedback | Toast | 3 | Mensaje temporal tras una acción |
| Feedback | EmptyState | 4 | Vista sin datos y qué hacer |
| Navegación | SkipLink | 2 | Saltar al contenido principal con teclado |
| Navegación | Tabs | 3 | Cambiar entre paneles de una vista |
| Navegación | Menu | 3 | Lista de acciones que se abre |
| Navegación | Breadcrumb | 4 | Ubicación dentro de la jerarquía |
| Navegación | Pagination | 4 | Moverse entre páginas de resultados |
| Navegación | Stepper | 4 | Pasos de un proceso |
| Navegación | NavBar | 4 | Navegación principal superior |
| Navegación | SideNav | 4 | Navegación principal lateral |
| Superposiciones | Tooltip | 3 | Texto breve al enfocar o pasar el puntero |
| Superposiciones | Popover | 3 | Contenido interactivo anclado a un elemento |
| Superposiciones | Dialog | 3 | Ventana modal |
| Superposiciones | AlertDialog | 3 | Confirmación que exige respuesta |
| Superposiciones | Drawer | 3 | Panel que entra por un lado |
| Contenido | Icon | 1 | SVG de Lucide con tamaño de token |
| Contenido | VisuallyHidden | 1 | Texto solo para lector de pantalla |
| Contenido | Heading | 2 | Títulos con la escala tipográfica |
| Contenido | Text | 2 | Párrafos y texto con la escala tipográfica |
| Contenido | Divider | 2 | Separador |
| Contenido | Card | 2 | Contenedor de contenido relacionado |
| Contenido | Avatar | 2 | Imagen o iniciales de una persona |
| Contenido | Tag | 2 | Etiqueta, filtrable o eliminable |
| Contenido | List | 2 | Lista de ítems |
| Contenido | Accordion | 3 | Secciones que se expanden |
| Contenido | Table | 4 | Datos en filas y columnas |

La lista es una previsión, no un compromiso. Cada componente sigue
necesitando su spec aprobada. Un componente nuevo que no encaje en ninguna
categoría exige actualizar esta tabla antes de crear su historia.

Si un componente cabe en dos categorías, va donde más se usa. Link va en
Acciones.

## Por qué no atomic design

- La frontera entre niveles es discutible (¿Select es átomo o molécula?) y la
  respuesta no ayuda a usar el componente.
- Un componente que crece cambia de nivel y de ubicación.
- Quien busca piensa en la tarea ("avisar un error"), no en el tamaño.
- Lo útil de atomic, la composición, ya lo cubren la guía de patrones (Stack,
  Inline, Cluster, slots) y el orden de construcción por fases.

La página de Docs de un componente compuesto nombra los componentes que usa,
por ejemplo "Field se compone de Label, TextField y mensaje de error".

## Orden de construcción

1. Base: lo que usan casi todos los demás. Icon y VisuallyHidden van con
   Button, porque Button lleva iconos opcionales y IconButton necesita nombre
   accesible.
2. Layout, texto y contenido simple.
3. Compuestos con foco gestionado o capas. Antes se deciden el z-index, el
   scrim del modal y si se usa una primitiva headless.
4. Página. Antes se cierran breakpoints, grid de página y, para DatePicker,
   el formato de fecha por idioma.
