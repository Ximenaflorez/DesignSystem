# 0002. Fuente única de tokens: CSS hoy, JSON DTCG al conectar Figma

Estado: aceptada para hoy, con migración diferida. Registrada el 2026-12-10.

## Decisión vigente

La única fuente de verdad de los tokens son los archivos CSS de
`src/foundations/`:

- `primitives.css` guarda cada valor crudo: hex, `rem`, px, familias y pesos.
- `semantic.css` dice qué primitivo usa cada rol, por tema y por línea de
  producto.

Todo lo demás lee de ahí y no repite el valor:

- Los componentes consumen `var(--token)`.
- Storybook lee el valor en vivo con `getComputedStyle`, en Foundations y en
  las muestras del Manual de marca (`src/docs/tokens.ts`).
- Las guías de `docs/guidelines/` nombran el token y la regla, no el valor.

Cambiar un token es editar una sola línea de `src/foundations/`.

## Por qué CSS y no otro formato

- El navegador lo lee sin compilar. No hay un archivo generado que pueda
  desincronizarse.
- Cumple el Principio II (valores crudos solo en Foundations, variables CSS
  como mecanismo de reutilización) y el Principio VIII (cero dependencias de
  más).
- Los temas ya funcionan con `data-theme` y `data-product`.

El sistema es solo web y todavía no sincroniza con Figma. Un formato
intermedio con paso de build no se justifica.

## Cuándo migrar

Se migra cuando el design system se conecte con un archivo de Figma por medio
del MCP de Figma para mantener las variables de Figma y los tokens de código
iguales. También se migra si los tokens tienen que servir a otra plataforma
(iOS, Android).

Conectar el MCP de Figma para ese fin exige hacer esta migración en el mismo
cambio. No se mantienen a mano dos copias, una en Figma y otra en CSS.

## Cómo migrar

1. Pasar `primitives.css` y `semantic.css` a archivos JSON con el formato
   W3C Design Tokens (DTCG), por ejemplo `src/foundations/tokens/*.json`. Los
   nombres de los tokens se conservan: `--color-teal-600` pasa a
   `color.teal.600`, `--space-16` a `space.16`. Los temas Light, Dark, B2B y
   B2C pasan a ser modos.
2. Generar `primitives.css` y `semantic.css` desde esos JSON con una
   herramienta de build, por ejemplo Style Dictionary, como dependencia de
   desarrollo. Los CSS generados no se editan a mano.
3. Sincronizar los JSON con las variables de Figma por medio del MCP de Figma.
   Se decide en ese momento quién manda si los dos lados difieren.
4. Comprobar que Storybook, que ya lee los valores en vivo del CSS, no necesita
   cambios.
5. Enmendar la constitución: el Principio II pasa a decir que los valores
   crudos viven en los JSON de tokens, no en `primitives.css`. Es un cambio
   minor.
6. Actualizar esta decisión a "aplicada".
