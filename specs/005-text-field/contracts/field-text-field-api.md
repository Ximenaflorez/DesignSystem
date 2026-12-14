# Contrato público: Field y TextField

## Exports desde `src/index.ts`

| Export | Clase | Descripción |
| --- | --- | --- |
| `Field` | componente | Etiqueta, ayuda y error alrededor de un control |
| `FieldProps` | tipo | Props de `Field` ([data-model.md](../data-model.md)) |
| `TextField` | componente | Campo de texto de una línea |
| `TextFieldProps` | tipo | Props de `TextField` |
| `TextFieldSize` | tipo | `'sm' \| 'md' \| 'lg'` |

## Tokens publicados nuevos

Semantic: `--color-border-control-hover` (Light y Dark).

## Salida en el DOM

TextField (obligatorio, con ayuda y error):

```html
<div class="…">
  <label for="…">Correo</label>
  <span id="…-d">Te enviaremos la factura a esta dirección.</span>
  <input id="…" type="email" aria-invalid="true" aria-required="true"
    aria-describedby="…-d …-e" class="…" />
  <span id="…-e"><svg …></svg>Escribe un correo con @, por ejemplo ana@correo.com.</span>
</div>
```

Las clases y los ids generados no son contrato. El orden etiqueta → ayuda →
campo → error sí lo es.

## Slots

`slotStart` y `slotEnd` son opcionales (`IconName`). Sin ellos, el control no
lleva icono. Con alguno, la superficie pasa a un contenedor y el control
queda sin borde propio. Son decorativos (`aria-hidden`).

## Cambios

- Añadir slots dentro del campo (icono, botón): minor. Hecho en `0.6.0`
  (`slotStart` / `slotEnd`). Un botón dentro del campo sigue pendiente.
- Quitar `optional` / `optionalLabel` o cambiar el gap: breaking en `0.x`
  (sube el minor y va al changelog).
