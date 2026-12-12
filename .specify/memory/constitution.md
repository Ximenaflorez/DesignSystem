<!--
Sync Impact Report
- Version change: 1.0.0 → 1.1.0
- Bump rationale: MINOR. Se amplía una obligación. Las directrices de
  docs/guidelines/ pasan a ser rectoras para specs, planes e implementación,
  y Storybook debe publicarlas sin copiar el texto.
- Modified principles:
  - IX. Documentación viva en Storybook (las cuatro guías se publican como
    páginas de Docs; el markdown es la fuente)
- Added sections:
  - Quality Gates: conformidad obligatoria con las cuatro guías
  - Governance: jerarquía constitución > directrices, y nota de migración 1.1.0
- Removed sections: none
- Follow-up TODOs:
  - Diferido: DS Documentation Workflow para contratos usage.yml. Ver
    docs/decisions/0001-ds-documentation-workflow.md. Retomar con cinco
    componentes. Exige enmendar el Principio IX.
  - Diferido: migrar los tokens a JSON DTCG cuando el sistema se conecte con
    Figma por medio del MCP de Figma. Ver
    docs/decisions/0002-tokens-dtcg-figma.md. Exige enmendar el Principio II.
-->

# Design System Constitution

## Core Principles

### I. Identidad y arquitectura de librería

Este repositorio es una librería de componentes UI reutilizables. DEBE construirse
con React 19 y TypeScript en modo `strict`. El tipo `any`, explícito o implícito,
está prohibido. La librería DEBE empaquetarse con Vite en modo librería y DEBE
exportar su API pública desde `src/index.ts`.

`src/main.tsx` PUEDE quedar como playground local. No forma parte del contrato
publicado. En React 19 el `ref` es una prop; la API pública no exige `forwardRef`.

Rationale: el contrato público es el entry de la librería, no la app de demo que
dejó la plantilla de Vite.

### II. Tokens en tres capas

Los valores crudos DEBEN vivir solo en la capa Foundations. Esa capa es la única
que PUEDE contener hex, `rgb()`, `rgba()`, `hsl()` y escalas numéricas en bruto
(espacio, tamaño, radio, tipografía, sombra, duración, z-index).

Las otras dos capas son Semantic (intención, con conjunto claro y conjunto
oscuro) y Component (alias de tokens semánticos para un componente concreto).
Un componente, en TSX o en su CSS module, DEBE consumir solo tokens Semantic o
Component mediante `var(--token)`.

En el CSS de un componente están permitidos `0`, `auto`, `none`, `100%`,
`min-content`, `max-content`, `fit-content`, y las palabras clave `inherit`,
`initial`, `unset`, `transparent` y `currentColor`. También está permitido
`calc()` compuesto solo por tokens. Una longitud o un color suelto (`#aa3bff`,
`13px`, `padding: 5px 10px`) NO DEBE aparecer fuera de Foundations.

La reutilización se consigue con custom properties de CSS, no con un
preprocesador. Sass, Less, Stylus, CSS-in-JS y Tailwind NO DEBEN introducirse.

Rationale: prohibir el hex en todo el repositorio deja los tokens sin
definición. Foundations es el único lugar donde el valor crudo tiene dueño.

### III. Accesibilidad por defecto (WCAG 2.2 AA)

Cada componente DEBE usar HTML semántico nativo o una primitiva accesible
verificada y nombrada en su spec. El contraste de texto DEBE cumplir WCAG 2.2
AA. El indicador de foco DEBE existir en `:focus-visible` y DEBE cumplir el
contraste de no-texto que aplique.

Todo componente interactivo DEBE operarse por teclado con `Tab`, `Shift+Tab`,
`Enter`, `Space` y `Escape` en las interacciones que declara. Si una de esas
teclas no aplica, la spec DEBE decirlo.

Una auditoría automática sin violaciones es necesaria y no basta para declarar
conformidad WCAG 2.2 AA. Un widget compuesto DEBE incluir en sus criterios de
aceptación una prueba manual de teclado. Un falso positivo de la auditoría
PUEDE aceptarse mediante waiver solo si el waiver queda escrito en la spec.

Rationale: el inventario nativo (botón, input, checkbox, switch, enlace,
diálogo) puede cumplir AA sin dependencias. Un combobox, menú, date picker o
toast no se declara accesible por el simple hecho de renderizar.

### IV. Composición sobre sobrecarga de props

La API DEBE preferir `children` y slots con nombre antes que una matriz de
booleanos. `variant` y `size` DEBEN ser uniones de strings. Booleanos paralelos
(`isPrimary`, `isGhost`, `isSmall`) están prohibidos.

`disabled` y `loading` PUEDEN ser booleanos cuando ese estado aplica al
componente. Un componente que renderiza un solo elemento HTML DEBE extender los
atributos de ese elemento, DEBE aceptar `ref` como prop y DEBE reenviar el resto
de atributos al nodo anfitrión. Un componente compuesto NO DEBE fingir que
extiende un único elemento: DEBE exponer slots y un contrato de props explícito.

Rationale: los booleanos de estado describen un hecho; los booleanos de variante
duplican un eje que ya cabe en una unión.

### V. Propiedades lógicas CSS

El CSS de autor DEBE usar propiedades lógicas en el eje inline: `margin-inline`,
`padding-inline`, `inset-inline`, `border-inline` y `text-align: start | end`.
Quedan prohibidas en hojas de Foundations y de componentes las propiedades
físicas de ese eje: `margin-left`, `margin-right`, `padding-left`,
`padding-right`, `left`, `right`, `text-align: left | right`,
`float: left | right`, `border-left` y `border-right`.

`top`, `bottom`, `height` y `width` PUEDEN usarse mientras el sistema solo
soporte modos de escritura horizontales. Un overlay posicionado en runtime
(popover, tooltip, menú) PUEDE asignar `left` y `top` físicos a partir de
coordenadas medidas. Esa excepción DEBE nombrarse en la spec del componente.

Rationale: LTR/RTL se resuelve en el eje inline. Las coordenadas medidas de un
overlay no tienen equivalente lógico útil.

### VI. Flujo spec-driven obligatorio

Ningún componente y ningún token DEBE implementarse sin una spec aprobada. Una
spec está aprobada cuando existe en el directorio de specs de Spec Kit y fue
revisada antes de `/speckit-implement`.

La spec DEBE definir propósito, anatomía, API de props, variantes, estados que
aplican y criterios de aceptación. El inventario de estados a considerar es
`default`, `hover`, `active`, `focus`, `disabled`, `loading` y `error`. La spec
DEBE incluir cada estado que aplique y DEBE marcar de forma explícita cada
estado que no aplique. Un divisor, un icono o un spacer no llevan `loading` ni
`error` por defecto.

Un cambio de token, aunque sea de una línea, sigue esta misma compuerta.

Rationale: la lista cerrada de estados sirve para no olvidarlos, no para
obligar a que todo componente tenga error y carga.

### VII. Arquitectura modular y predecible

Cada componente DEBE vivir en `src/components/<NombreComponente>/` con estos
archivos: `<NombreComponente>.tsx`, `<NombreComponente>.module.css`,
`<NombreComponente>.stories.tsx` e `index.ts`.

Un componente compuesto PUEDE añadir más módulos dentro de esa carpeta. NO DEBE
abrir una segunda raíz pública para el mismo componente. Los tokens NO DEBEN
vivir dentro de la carpeta del componente.

El `index.ts` del componente DEBE reexportar su API pública, y `src/index.ts`
DEBE reexportar la API pública de la librería. El CSS module DEBE importarse
desde el módulo del componente. El entry de la librería DEBE dejar esos estilos
alcanzables para quien consume el paquete, ya sea por import de efecto en
`src/index.ts` o por una hoja publicada única. El consumidor NO DEBE tener que
conocer una ruta CSS interna.

Rationale: la carpeta única mantiene la API predecible. Sin un entry de estilos,
el tree-shaking entrega el JS y pierde el CSS.

### VIII. Ligereza de runtime

Las dependencias de runtime DEBEN limitarse a `react` y `react-dom`, salvo
enmienda de esta constitución. Storybook, la herramienta de auditoría de
accesibilidad y el test runner PUEDEN ser devDependencies.

El estilo DEBE apoyarse en HTML estándar y CSS moderno: `@layer`, custom
properties, `:focus-visible`, `:has()`, propiedades lógicas, `color-mix()` y
container queries. Sass y cualquier preprocesador NO DEBEN usarse para “hacer
reutilizable” el CSS. Esa reutilización ya la dan las tres capas de tokens.

El inventario por defecto son controles nativos. Un widget no nativo NO DEBE
implementarse desde cero sin una spec que asuma el costo de accesibilidad, o sin
una sola primitiva headless revisada e incorporada por enmienda.

Rationale: una dependencia de build no convierte un valor en token, y una
primitiva headless ilimitada anula el principio de ligereza.

### IX. Documentación viva en Storybook

Un componente NO está terminado sin historias de Storybook, colocadas junto al
componente, que cubran cada variante y cada estado aplicable de su spec.

La auditoría de accesibilidad de esas historias DEBE quedar en cero violaciones,
salvo waivers escritos en la spec. Esa auditoría no sustituye la prueba manual
de teclado del Principio III.

Instalar Storybook y confirmar que construye con el Vite y el TypeScript de este
repo es prerrequisito del primer componente. A partir de esa confirmación, la
auditoría automática bloquea dar por terminado un componente.

Storybook DEBE publicar como páginas de Docs, sin historia de componente, las
directrices de `docs/guidelines/`:

- `brand-identity.md`
- `voice-and-tone.md`
- `accessibility-guidelines.md`
- `patterns-and-layout.md`

Esas páginas DEBEN renderizar el markdown. NO DEBEN copiarlo ni resumirlo. El
texto rector vive en el archivo. Cambiar la guía y no ver el mismo texto en
Storybook incumple este principio.

Rationale: las historias son el contrato visible de cada componente. Las guías
son el contrato visible del sistema. La auditoría automática cubre lo que la
herramienta alcanza, no todo WCAG 2.2 AA.

### X. Versionado semántico del paquete

El paquete DEBE seguir SemVer. Mientras la versión sea `0.y.z`, un breaking
change DEBE subir el minor y DEBE quedar en el changelog. NO DEBE publicarse
como patch. Desde `1.0.0`, un breaking change DEBE subir el major.

Son breaking changes: quitar o renombrar una prop pública, cambiar su tipo de
forma incompatible, cambiar un default que altere el comportamiento, quitar o
renombrar un token Semantic o Component, y quitar un export público. Añadir una
prop opcional, un token opcional o un componente nuevo es un cambio minor. Un
arreglo que conserva el contrato público es un patch.

Un cambio de valor visual de un token Semantic existente DEBE registrarse en el
changelog. Si altera contraste o layout hasta romper a quien consume el paquete,
es un breaking change.

Rationale: en `0.x`, npm permite romper en un minor. El changelog obliga a que
esa ruptura se vea. El contrato no son solo las props: los tokens publicados
también lo son.

## Stack and Foundations

La librería usa React 19, TypeScript con `"strict": true` y Vite en modo
librería. `tsconfig.app.json` DEBE mantener `strict`. El lint DEBE seguir
rechazando `any` explícito.

Las tres capas de tokens viven en:

- `src/foundations/primitives.css` — capa Foundations. Único archivo de valores
  crudos: color hex o `rgb`/`rgba`/`hsl`, y escalas numéricas.
- `src/foundations/semantic.css` — intención. DEBE definir el conjunto claro en
  `:root` y el conjunto oscuro en `[data-theme="dark"]`. PUEDE mapear el
  conjunto oscuro a `prefers-color-scheme: dark` cuando nadie fuerza el tema.
- `src/foundations/component.css` — tokens de componente. Solo alias de tokens
  Semantic.

Ningún otro archivo DEBE introducir un valor crudo de color o de medida, con las
excepciones del Principio II y la excepción de posicionamiento del Principio V.

## Quality Gates

El orden de trabajo es `/speckit-specify`, `/speckit-plan`, `/speckit-tasks` y
`/speckit-implement`. `/speckit-clarify`, `/speckit-checklist` y
`/speckit-analyze` PUEDEN usarse en ese mismo orden relativo. Implementar sin
spec aprobada incumple el Principio VI.

Un componente se da por terminado solo cuando se cumplen a la vez la spec
aprobada, la carpeta del Principio VII, las historias y la auditoría del
Principio IX, y la prueba de teclado que aplique. Un cambio de API o de token
publicado DEBE actualizar el changelog en el mismo cambio.

El primer componente NO DEBE empezar hasta que Storybook construya con el Vite
y el TypeScript ya declarados en este repo. Esa confirmación se registra en la
spec de andamiaje.

Una spec no está aprobada si no declara conformidad con las cuatro directrices
de `docs/guidelines/`. Una decisión marcada como abierta en esas guías NO DEBE
cerrarse dentro de la spec de un componente. Cerrarla exige actualizar la guía.

## Governance

Esta constitución manda sobre prácticas locales que la contradigan. Una enmienda
DEBE actualizar este archivo, subir la versión de la constitución y, si cambia
una obligación, incluir una nota de migración.

El versionado de la constitución es independiente del paquete. MAJOR: se elimina
o se redefine un principio. MINOR: se añade un principio o se amplía una
obligación. PATCH: cambia la redacción sin cambiar lo que se exige.

Toda spec, plan e implementación DEBE revisarse contra estos principios. Las
directrices de `docs/guidelines/` son rectoras para esa misma revisión. Una
spec, un plan o un componente NO DEBE contradecirlas. Si una directriz
contradice esta constitución, manda la constitución y la directriz DEBE
enmendarse.

Nota de migración (1.1.0): no hay specs anteriores a esta obligación. Toda spec
posterior incluye la declaración de conformidad con las cuatro guías. El texto
de esas guías no se duplica en Storybook.

La plantilla inicial (`src/App.tsx`, `src/App.css`, `src/index.css`, `src/main.tsx`)
queda exenta hasta que se retire o se sustituya por el playground de la
librería. Los componentes nuevos NO DEBEN copiar sus colores ni sus medidas
hardcodeadas.

**Version**: 1.1.0 | **Ratified**: 2026-11-25 | **Last Amended**: 2026-12-01
