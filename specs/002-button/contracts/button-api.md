# Contrato público: Button

## Exports desde `src/index.ts`

| Export | Clase | Descripción |
| --- | --- | --- |
| `Button` | componente | Ejecuta una acción en la vista actual |
| `ButtonProps` | tipo | Props de `Button` ([data-model.md](../data-model.md)) |
| `ButtonVariant` | tipo | `'primary' \| 'secondary' \| 'tertiary' \| 'danger'` |
| `ButtonSize` | tipo | `'sm' \| 'md' \| 'lg'` |

Se suma a los exports de Icon. La hoja `styles.css` incluye los estilos de
Button y los tokens nuevos.

## Tokens publicados nuevos

Semantic: `--color-border-control`, `--color-action-subtle-hover`,
`--color-action-subtle-active`, `--color-action-tertiary-text`,
`--color-focus-ring-danger`, `--duration-spin`.

Foundations: `--opacity-8`, `--opacity-12`, `--duration-800`.

## Salida en el DOM

Reposo, con icono de fin:

```html
<button type="button" class="…">
  <span class="…"><span>Siguiente</span><svg aria-hidden="true" …></svg></span>
</button>
```

En carga, con `loadingLabel="Guardando"`:

```html
<button type="button" aria-disabled="true" aria-busy="true" class="…">
  <span class="…">…Guardar cambios…</span>  <!-- visibility: hidden -->
  <span class="…"><svg aria-hidden="true" …></svg><span>Guardando</span></span>
</button>
```

La cara oculta tiene `visibility: hidden` por CSS. Nombre accesible:
"Guardando".

Los nombres de clase salen del CSS module y no son contrato. La estructura
interna de las caras tampoco.

## Cambios

- Agregar una variante, un tamaño o una prop opcional: minor.
- Quitar o renombrar una variante, una prop, un token o un export, o cambiar
  el default de `type`, `variant` o `size`: breaking (en `0.x` sube el minor
  y va al changelog).
