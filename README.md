# Ximena Alvarez — Design System

Librería de componentes UI reutilizables para la marca **Ximena Alvarez**.
React 19, TypeScript estricto, tokens CSS en tres capas y Storybook 11 como
documentación viva.

**Storybook público:** https://ximenaflorez.github.io/DesignSystem/

Versión actual del paquete: **0.9.4** (ver `CHANGELOG.md`).

## Qué es este repo

No es una app de producto. Es la fuente de la librería:

- Componentes en `src/components/<Nombre>/` (TSX, CSS module, stories, index)
- API pública en `src/api.ts` / `src/index.ts`
- Tokens en `src/foundations/`
- Guías rectoras en `docs/guidelines/`
- Specs Spec Kit en `specs/`
- Constitución en `.specify/memory/constitution.md`

La autoridad es: constitución → guías → decisiones ADR → tokens semánticos →
componentes. No se inventan tokens ni se copia Material o shadcn.

## Cómo se construye un componente

1. Vista previa visual (fuera de Storybook) y cambios con la usuaria.
2. Spec aprobada (`Status: Aprobada`) bajo `specs/NNN-…`.
3. Implementación en Storybook + export + changelog.
4. Comprobaciones del inventario (historias, teclado, auditoría pendiente
   hasta corrida real de axe, contraste, `tsc`, lint, build).

Cada componente lleva sección de accesibilidad. HTML nativo cuando basta;
ARIA solo cuando hace falta. Los widgets compuestos nombran el patrón APG.

## Qué hay construido (hasta 0.9.3)

### Foundations y guías

- Escala, forma, sombras, tipografía, color, iconos (Lucide)
- Manual de marca, voz y tono, accesibilidad (HTML nativo y ARIA), patrones
- Inventario por categoría y fase (`docs/decisions/0003-…`)

### Acciones

| Componente | Notas |
| --- | --- |
| Button | Etiqueta visible obligatoria; carga con `loadingLabel` |
| IconButton | Solo icono; `label` obligatorio |
| Link | Subrayado; externo anuncia pestaña nueva |

### Formularios

| Componente | Notas |
| --- | --- |
| Field | Etiqueta, ayuda y error alrededor del control |
| TextField | Texto de una línea; slots de icono opcionales |
| Select | Combobox + listbox APG; opciones sin semántica de botón |
| Checkbox | Nativo; estado mixto visual |
| Switch | `button` + `role="switch"` |
| RadioGroup | Grupo nativo |

### Feedback

| Componente | Notas |
| --- | --- |
| Alert | Peligro / advertencia / éxito / neutro |
| Badge | Estado o conteo (24 px) |

### Contenido

| Componente | Notas |
| --- | --- |
| Icon | Lucide; decorativo u `aria-label` |
| VisuallyHidden | Texto para el lector sin pintarlo |

### Siguiente en el inventario (fase 2, formularios)

TextArea, PasswordField, SearchField, NumberField. Layout (Stack, Inline,
Cluster…) y el resto siguen las fases de la decisión 0003.

## Arranque local

```sh
npm install
npm run storybook
```

Storybook en http://localhost:6006. El menú lateral muestra **Ximena Alvarez**.

Otros scripts:

```sh
npm run build              # paquete de la librería
npm run build-storybook    # estático para Pages
npm run lint
```

## Publicación

El push a `main` dispara `.github/workflows/deploy-storybook.yml` y actualiza
GitHub Pages.

```sh
git push origin main
```

## Estructura útil

```
src/components/     # un folder por componente
src/foundations/    # tokens crudos y semánticos
src/docs/           # páginas MDX de Storybook (guías, inventario)
docs/guidelines/    # fuente markdown de las guías
docs/decisions/     # ADR
specs/              # specs Spec Kit numeradas
.specify/           # constitución y feature actual
.storybook/         # main, preview, manager (marca)
```

## Accesibilidad (resumen)

- Nivel: WCAG 2.2 AA
- Nativo primero; ARIA cuando no hay control HTML o hay que anunciar estado
- Anillo de foco único por tokens
- axe en Storybook en modo error; **no se documenta «cero violaciones» sin
  una corrida real** (specs 001–008 e inventario alineados)

## Marca

Nombre: **Ximena Alvarez** (mayúscula en nombre y apellido, sin tilde en
Alvarez). Detalle en `docs/guidelines/brand-identity.md`.
