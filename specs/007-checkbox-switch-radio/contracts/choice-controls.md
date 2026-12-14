# Contract: Checkbox, Switch y RadioGroup

Contrato público. Los tipos concretos están en la spec, sección API de props.

## Checkbox

- Casilla nativa. Nombre accesible: la etiqueta, con `optionalLabel` si aplica.
- `Espacio` cambia la marca. `Enter` no.
- `indeterminate` pinta `minus`. No es un valor de envío.
- Clic en la etiqueta cambia la marca. La ayuda no forma parte del nombre.

## Switch

- Botón con `role="switch"` y `aria-checked` `true` o `false`.
- `Espacio` y `Enter` cambian el encendido. Las flechas y `Escape` no.
- Con título y ayuda, el centro vertical de la pista coincide con el del bloque de texto.
- La perilla queda con el mismo aire arriba, abajo y en el lado cercano, apagada y encendida.

## RadioGroup

- `fieldset` y `legend`. Cada opción es un radio nativo con el mismo `name`.
- `Tab` entra y sale. Las flechas mueven la marca y saltan las opciones `disabled`.
- El punto elegido mide `--size-12` y está centrado en el círculo de `--size-20`.
- Clic en la leyenda no cambia la marca.

## Los tres

- Sin `Field` alrededor.
- `error` oculto si `disabled`.
- Icono de error: `circle-alert`, con círculo, palito y punto.
- Sin cadenas fijas y sin tokens nuevos.
