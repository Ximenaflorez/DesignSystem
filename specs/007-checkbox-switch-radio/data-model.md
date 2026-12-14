# Data model: Checkbox, Switch y RadioGroup

## Marca de Checkbox

| Campo | Regla |
| --- | --- |
| `checked` | Sí o no. Si llega por prop, quien lo usa manda. Si no, empieza en `defaultChecked` (no). |
| `indeterminate` | Señal visual. No viaja en el formulario. Si sigue en true, el cuadro sigue con la raya aunque el input quede marcado. |
| `name` + `value` | Viajan solo si está marcado. `value` por defecto `"on"`. |

Transición: sin marcar → marcado, y al revés. Mixto, al pulsarlo, pide marcado. Quien lo usa quita `indeterminate`.

## Encendido de Switch

| Campo | Regla |
| --- | --- |
| `checked` | Encendido o apagado. Misma regla de control que Checkbox. |
| `name` + `value` | Viajan solo si está encendido y no está deshabilitado. |

No hay estado mixto.

## Opción y elección de RadioGroup

| Campo | Regla |
| --- | --- |
| `options[].value` | Dato que viaja. Único dentro del grupo. |
| `options[].label` | Texto visible y nombre de esa opción. |
| `options[].disabled` | Se ve y no se elige. Las flechas la saltan. |
| `value` | La elección. Vacía si nadie está marcado. Si llega por prop, quien lo usa manda. |

Transición: como máximo una opción marcada. Elegir otra apaga la anterior. Pulsar la elegida no la vacía.

## Error y deshabilitado

Si `disabled` está en el control o en todo el grupo, `error` no se muestra. Si no, el borde pasa a peligro y el texto queda descrito después de la ayuda.
