# Quickstart: Checkbox, Switch y RadioGroup

## Verlos

```sh
npm run storybook
```

En Formularios: Checkbox, Switch y RadioGroup.

## Comprobar

```sh
npx storybook tools test run src/components/Checkbox/Checkbox.stories.tsx src/components/Switch/Switch.stories.tsx src/components/RadioGroup/RadioGroup.stories.tsx
npx tsc -b --pretty false
```

## Qué tiene que cumplirse

- Switch "Notificaciones": la pista queda a la mitad del título y la ayuda.
- La perilla no se sale de la pista, encendida ni apagada.
- El radio elegido tiene un punto de 12 px en el centro.
- El error muestra `circle-alert` completo.
- El cuadro marcado, la pista encendida y el punto usan el color de acción en Light, Dark, B2B y B2C.
