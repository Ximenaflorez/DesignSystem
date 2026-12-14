# Research: Checkbox, Switch y RadioGroup

## Decision: casilla y radio nativos

- **Decision**: `<input type="checkbox">` y `<input type="radio">` dentro de su etiqueta. El grupo de radio es un `fieldset` con `legend`.
- **Rationale**: La guía de accesibilidad pide el elemento nativo cuando basta. El teclado de flechas del radio y `Espacio` en la casilla ya vienen con el navegador.
- **Alternatives considered**: Botones con rol, como la previa. Se descartan en la casilla y el radio porque el nativo cubre el teclado.

## Decision: Switch es un botón

- **Decision**: `<button type="button" role="switch" aria-checked>`. Si hay `name`, un input oculto viaja solo cuando está encendido.
- **Rationale**: No existe `<input type="switch">`. En una casilla, `Enter` no cambia la marca; la spec exige que en el Switch sí.
- **Alternatives considered**: Casilla con `role="switch"`. Cumple `Espacio` y falla `Enter`.

## Decision: la perilla cabe en la pista

- **Decision**: La pista es `--size-40` por `--size-24`, con `--space-2` de aire y borde `--border-width`. La perilla mide la altura de la pista menos ese aire y ese borde, a cada lado. Encendida, el borde de la perilla es el mismo color que su fondo.
- **Rationale**: Una perilla de `--size-20` más su borde no cabe en 24 px y se ve corrida, sobre todo en oscuro.
- **Alternatives considered**: Perilla de 20 px sin borde. En reposo desaparece, porque la pista y la perilla usan el mismo fondo.

## Decision: el punto del radio mide 12 px

- **Decision**: `--size-12`, centrado con posición absoluta en el círculo de `--size-20`.
- **Rationale**: `--size-8` se veía pequeño y descentrado. No hay token de 10 px.
- **Alternatives considered**: Seguir en 8 px. La previa lo rechazó.

## Decision: no envolver en Field

- **Decision**: La etiqueta de la opción va al lado. La del grupo de radio va arriba, con el mismo tamaño que la etiqueta de Field. El error usa `circle-alert` a `--icon-size-sm`.
- **Rationale**: Field pone la etiqueta encima del control. Estos tres no.
- **Alternatives considered**: Reusar Field y esconder su etiqueta. Duplicaría el nombre accesible.

## Decision: sin tokens nuevos

- **Decision**: Hover con `--color-border-control-hover`, ya definido para estos controles.
- **Rationale**: La spec lo deja así. El hover no anima y no cambia el relleno de acción ni el borde de peligro.
- **Alternatives considered**: Un token de perilla distinto del fondo. No hace falta: el borde de la perilla la separa.
