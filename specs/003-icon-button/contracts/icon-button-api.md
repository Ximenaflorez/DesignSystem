# Contrato público: IconButton

## Exports desde `src/index.ts`

| Export | Clase | Descripción |
| --- | --- | --- |
| `IconButton` | componente | Ejecuta una acción en la vista actual con un icono |
| `IconButtonProps` | tipo | Props de `IconButton` ([data-model.md](../data-model.md)) |
| `IconButtonVariant` | tipo | `'primary' \| 'secondary' \| 'tertiary' \| 'danger'` |
| `IconButtonSize` | tipo | `'sm' \| 'md' \| 'lg'` |

Se suma a los exports de Icon y Button. La hoja `styles.css` incluye los
estilos de IconButton. Sin tokens nuevos.

## Salida en el DOM

Reposo:

```html
<button type="button" aria-label="Cerrar" class="…">
  <svg aria-hidden="true" …></svg>
</button>
```

En carga, con `loadingLabel="Descargando"`:

```html
<button type="button" aria-label="Descargando" aria-disabled="true" aria-busy="true" class="…">
  <svg aria-hidden="true" class="…"></svg>  <!-- loader-circle -->
</button>
```

Los nombres de clase salen de los CSS modules y no son contrato.

## Cambios

- Agregar una variante, un tamaño o una prop opcional: minor.
- Mostrar `label` en un Tooltip (fase 3): minor, sin cambio de props.
- Quitar o renombrar una variante, una prop o un export, o cambiar el
  default de `type`, `variant` o `size`: breaking (en `0.x` sube el minor y
  va al changelog).
