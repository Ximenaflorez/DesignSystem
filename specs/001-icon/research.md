# Research: Icon

## R1. Cómo se copian los iconos

- **Decision**: un script de desarrollo, `scripts/sync-icons.mjs`, lee
  `src/components/Icon/catalog.json`, descarga cada SVG de
  `https://unpkg.com/lucide-static@<versión>/icons/<nombre>.svg` y escribe
  `catalog.generated.ts` y `LICENSE-lucide.txt`. Se ejecuta a mano al agregar
  un icono; el resultado se versiona en el repo.
- **Rationale**: el Principio VIII prohíbe instalar Lucide como dependencia de
  runtime. Instalar `lucide-static` como devDependency solo para copiar es
  posible, pero el script con `fetch` de Node no añade nada al
  `package.json`. La versión queda fijada en `catalog.json`.
- **Alternatives considered**: copiar y pegar a mano (propenso a errores y sin
  registro); `lucide-react` como dependencia (viola el Principio VIII);
  devDependency `lucide-static` (válido, pero añade un paquete de 40 MB para
  leer 40 archivos).

Verificado el 2026-12-10: la versión estable es 1.89.0, licencia ISC, y los
40 nombres del catálogo existen en esa versión.

## R2. Cómo se guarda y se dibuja cada icono

- **Decision**: el script convierte cada SVG en una lista de nodos
  `[etiqueta, atributos]` (por ejemplo `['circle', { cx: '12', cy: '12', r:
  '10' }]`). Icon crea esos elementos con React dentro de un `<svg>` que fija
  los atributos comunes de Lucide: `viewBox="0 0 24 24"`, `fill="none"`,
  `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`,
  `stroke-linejoin="round"`.
- **Rationale**: es como lo hace Lucide en sus paquetes para frameworks. No usa
  `dangerouslySetInnerHTML`, el tipo del nombre sale de las claves del
  catálogo y el tree-shaking no es un problema con 40 iconos.
- **Alternatives considered**: importar `.svg?raw` e inyectarlo con
  `innerHTML` (riesgo y peor tipado); un componente por icono (`IconCheck`),
  que rompe la API de `name` de la spec; un sprite `<use href>` (necesita
  servir un archivo aparte al consumidor).

## R3. Tamaño y alineación

- **Decision**: el CSS module fija `inline-size` y `block-size` con
  `var(--icon-size-sm|md|lg)` según `size`, `flex-shrink: 0` y
  `display: inline-block` con `vertical-align: middle`. El `<svg>` no lleva
  `width` ni `height` como atributo.
- **Rationale**: los tokens están en `rem`, así que el icono escala con el
  zoom (caso borde de la spec). `flex-shrink: 0` cumple FR-009.
- **Alternatives considered**: `width`/`height` como atributo con el valor del
  token leído en JS (duplica el valor fuera del CSS); `1em` (tamaño fuera de
  la tabla, prohibido por el Manual de marca).

## R4. Números en la geometría y el Principio II

- **Decision**: las coordenadas del dibujo y `stroke-width="2"` se quedan en el
  catálogo generado y en el `<svg>`. No se convierten en tokens.
- **Rationale**: el Principio II regula colores y medidas de interfaz en CSS y
  componentes. Las coordenadas viven en el lienzo propio del SVG (0 a 24) y
  escalan con él; no son píxeles de layout. El grosor de trazo es parte del
  estilo de Lucide que el Manual de marca obliga a conservar. Convertirlos en
  tokens no permitiría cambiarlos sin romper el dibujo.
- **Alternatives considered**: token `--icon-stroke-width` (invita a cambiar
  un valor que la marca fija y que solo tiene sentido sobre el lienzo de 24).

## R5. Reflejo en derecha a izquierda

- **Decision**: los iconos marcados `directional` llevan una clase que aplica
  `transform: scaleX(-1)` en `:dir(rtl)`.
- **Rationale**: `:dir()` sigue la dirección heredada del documento o del
  contenedor sin JavaScript. Soportado en Chrome 120, Firefox 49 y Safari
  16.4.
- **Alternatives considered**: leer `dir` con JS (no reacciona a un cambio del
  contenedor); `[dir="rtl"] &` (falla si la dirección viene de un ancestro
  lejano con `dir="auto"`).

## R6. Accesibilidad

- **Decision**: sin `label` (o `label` vacío): `aria-hidden="true"` y sin
  `role`. Con `label`: `role="img"` y `aria-label={label}`. No se añade
  `focusable="false"`: solo lo necesitaba Internet Explorer.
- **Rationale**: es el patrón recomendado para SVG en línea. Un `<title>`
  interno no se usa porque algunos navegadores lo muestran como tooltip.
- **Alternatives considered**: `<title>` con `aria-labelledby` (más nodos y
  tooltip nativo no deseado).

## R7. Entry de la librería y estilos

- **Decision**: `src/index.ts` importa `./foundations/index.css` como efecto y
  reexporta `Icon`, `iconNames` y los tipos `IconProps`, `IconName` e
  `IconSize`. `vite.config.ts` añade `build.lib` con ese entry, formato `es`,
  y deja `react`, `react-dom` y `react/jsx-runtime` como externos. Vite junta
  todo el CSS en una sola hoja, que `package.json` publica como
  `./styles.css`. Las declaraciones de tipos salen de `tsc -p
  tsconfig.lib.json`.
- **Rationale**: el Principio VII exige que el consumidor no conozca rutas CSS
  internas; una hoja publicada única lo cumple. `sideEffects: ["**/*.css"]`
  evita que el tree-shaking descarte la hoja.
- **Alternatives considered**: `vite-plugin-dts` (dependencia de desarrollo
  extra para lo que `tsc` ya hace); inyectar el CSS desde JS (dependería de
  un plugin y rompe SSR).

El script `dev` y la plantilla de Vite siguen funcionando; `vite build` pasa a
generar la librería en `dist/`.

Ajuste al implementar: las exportaciones viven en `src/api.ts` y `src/index.ts`
importa el CSS y reexporta `api.ts`. Los tipos publicados salen de `api.ts`
para que no lleven `import './foundations/index.css'`, que rompería el
TypeScript de quien consume. Pendiente: Vite en modo librería incrusta las
cuatro fuentes en `styles.css` (unos 127 KB de 138 KB); se revisa antes de
publicar el paquete.

## R8. Historias y la regla de `title`

- **Decision**: la historia declara `title: 'Contenido/Icon'`.
- **Rationale**: la regla del proyecto para historias pide omitir `title` y
  dejar que salga de la ruta. Con carpetas planas eso daría
  "Components/Icon/Icon" y rompería la decisión 0003, que pone la categoría en
  el `title`. La decisión del proyecto manda; es la única desviación.
- **Alternatives considered**: carpetas por categoría (rechazado en 0003).

## R9. Auditoría bloqueante

- **Decision**: `.storybook/preview.tsx` pasa `parameters.a11y.test` a
  `'error'`. Una violación de axe hace fallar `storybook tools test run`.
- **Rationale**: el Principio IX dice que, desde el primer componente, la
  auditoría bloquea darlo por terminado.
