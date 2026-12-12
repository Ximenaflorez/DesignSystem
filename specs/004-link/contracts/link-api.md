# Contrato público: Link

## Exports desde `src/index.ts`

| Export | Clase | Descripción |
| --- | --- | --- |
| `Link` | componente | Lleva a otra página, sección o sitio |
| `LinkProps` | tipo | Props de `Link` ([data-model.md](../data-model.md)) |

## Tokens publicados nuevos

Semantic: `--underline-width`, `--underline-width-hover`,
`--underline-offset`.

## Salida en el DOM

Interno:

```html
<a href="/facturas/123" class="…">Ver la factura</a>
```

Externo, con `newTabLabel="se abre en una pestaña nueva"`:

```html
<a href="https://…" target="_blank" rel="noopener noreferrer" class="…">
  lee la guía de <span class="…">accesibilidad<svg role="img" aria-label="se abre en una pestaña nueva" …></svg></span>
</a>
```

Nombre accesible: "lee la guía de accesibilidad se abre en una pestaña
nueva". Las clases y el `<span>` interno no son contrato.

## Cambios

- Agregar la integración con un router como prop opcional: minor.
- Quitar `external`, cambiar su comportamiento o quitar un token: breaking
  (en `0.x` sube el minor y va al changelog).
