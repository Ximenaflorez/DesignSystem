# Voz, tono y UX writing

Estado: rector. Una decisión marcada como abierta no es un valor por defecto.

Autoridad: esta guía obliga a las specs, a los planes y a la implementación.
Si entra en conflicto con `.specify/memory/constitution.md`, manda la constitución
y esta guía debe enmendarse.

## Para qué existe

La voz es la forma en que el sistema habla. El tono es cómo se ajusta esa voz
al momento (un error no suena como un estado vacío). Una spec que muestre texto
visible, un nombre accesible o un mensaje de estado define esa redacción aquí,
no en el componente a última hora.

## Reglas ya vigentes

- El texto de la interfaz se escribe en la spec: etiqueta visible, nombre
  accesible, ayuda, vacío, carga y error, cuando esos estados aplican.
- El nombre accesible contiene la etiqueta visible (WCAG 2.5.3). Si no puede,
  la spec explica la razón y el nombre completo.
- Un control con acción usa un verbo en la etiqueta (`Guardar`, `Cerrar`).
  No usa `OK` ni `Click aquí` como texto final.
- Un error dice qué pasó y qué puede hacer la persona. No usa solo "Error" o
  "Algo salió mal".
- El estado `loading` visible usa un texto o un nombre accesible. Un spinner
  sin nombre no cumple.
- El estado vacío dice qué falta y, si existe una acción, cuál es.
- No se publica lorem ipsum, texto de plantilla de Vite ni una broma como
  única instrucción para completar la tarea.
- La redacción no es una imagen de texto.

## Decisiones cerradas

Se cerraron el 2026-12-06. Una spec de componente no las cambia: las usa.

### Personalidad de voz

La voz tiene tres rasgos. Salen de la personalidad de marca de
`brand-identity.md`.

| Rasgo | Atributo de marca | Qué significa | Sí | No |
| --- | --- | --- | --- | --- |
| Consistente | Sistémica | La misma acción, el mismo dato o el mismo estado se nombran igual en todo el sistema. | «Eliminar» en el botón, en el diálogo y en el aviso. | «Eliminar» en el botón, «Borrar» en el diálogo y «Quitar» en el aviso. |
| Orientadora | Empática | El texto anticipa la duda y dice el siguiente paso. Nunca culpa a la persona. | «La fecha debe ser posterior a hoy. Elige otra fecha.» | «Fecha incorrecta.» |
| Cercana | Empática | Habla como una persona, con calidez, sin ser informal ni hacer chistes. | «Aún no tienes proyectos. Crea el primero para empezar.» | «¡Ups! Por aquí no hay nada, jeje.» |

Cercana no relaja a las otras dos. Un texto cálido que no dice el siguiente
paso no cumple.

### Tratamiento

Se trata de **tú** a la persona, en B2B y en B2C: «Revisa tu correo», «Tus
cambios se guardaron».

La etiqueta de un control va en **infinitivo**: `Guardar`, `Crear proyecto`,
`Cerrar`. No se escribe `Guarda` ni `Guarde`. Así la etiqueta no depende del
trato y coincide con el nombre de la acción en todo el sistema.

No se alterna tú, usted y forma impersonal dentro de una misma vista.

### Idioma de la interfaz

El idioma por defecto es **español**. **Inglés** es el segundo idioma.

- La spec escribe cada cadena en español y su versión en inglés.
- Un componente no trae texto fijo que la persona vea o escuche sin poder
  reemplazarlo. Si necesita un texto por defecto, por ejemplo el nombre
  accesible de un botón de cerrar, lo recibe por prop o por `children`, y la
  spec lista el valor en los dos idiomas.
- Un texto en inglés no se mezcla dentro de una interfaz en español. Se escribe
  `Enviar`, no `Submit`, y `Cargando`, no `Loading`.
- El `lang` del documento sigue siendo una decisión abierta de
  `accessibility-guidelines.md`.

### Mayúsculas

Se usa **mayúscula de frase** en botones, títulos, etiquetas, pestañas y
menús: solo la primera palabra y los nombres propios. «Guardar cambios», no
«Guardar Cambios» ni «GUARDAR CAMBIOS». Es la norma del español y también se
aplica a la versión en inglés: «Save changes».

No se usa `text-transform: uppercase` para imitar mayúsculas sostenidas.

### Vocabulario prohibido

Esta es la lista base. Se amplía editando este archivo, no dentro de una spec.

| No se escribe | Por qué | Se escribe |
| --- | --- | --- |
| `OK`, `Aceptar` como única acción | No dice qué pasa al pulsar. | El verbo de la acción: `Guardar`, `Eliminar proyecto`. |
| «Haz clic aquí», «Click aquí» | El enlace no dice adónde lleva y excluye a quien no usa ratón. | Un texto de enlace que nombre el destino: «Ver la factura». |
| «Algo salió mal», «Error» a secas | No dice qué pasó ni qué hacer. | Qué falló y el siguiente paso: «No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.» |
| «Simplemente», «solo», «fácil», «obviamente» | Da por hecho que la tarea es sencilla. Si no lo es, la persona se siente torpe. | Se quita la palabra. |
| «Ups», «Oops», «¡Vaya!» | Es un chiste en un momento de fallo. Contradice Cercana. | Decir qué pasó. |
| «Inválido», «incorrecto» sobre lo que escribió la persona | Culpa y no orienta. | El formato que se espera: «Escribe un correo con @, por ejemplo ana@correo.com.» |
| «Usuario» para hablarle a la persona | Se le habla de tú, no en tercera persona. | «Tú», «tu cuenta». |
| «Abortar», «Ejecutar», «Submit» | Jerga técnica o en inglés en una interfaz en español. | `Cancelar`, `Iniciar`, `Enviar`. |

## Decisiones abiertas

Cerrarlas exige editar este archivo.

No queda ninguna abierta.

## Tono por estado

Cuando el estado aplica, la spec incluye un ejemplo de texto:

| Estado | El texto debe |
| --- | --- |
| default | Nombrar la acción o el dato, no el componente. |
| focus | No depender de una frase para que el foco se entienda. El foco es visual. |
| disabled | Decir por qué está inactivo si la razón no es obvia en el contexto. |
| loading | Indicar que el sistema trabaja y, si se conoce, sobre qué. |
| error | Nombrar el fallo y el siguiente paso. No culpa a la persona. |
| vacío | Explicar la ausencia y la acción disponible. |

`hover` y `active` no cambian la redacción. Si un componente no tiene alguno
de estos estados, la spec lo dice, igual que exige la constitución.

## Qué debe declarar una spec

1. Cada cadena visible y su nombre accesible, si difieren, en español y en
   inglés.
2. El ejemplo de texto de cada estado que aplique.
3. Qué texto recibe el componente por prop o `children`, y su valor por
   defecto en los dos idiomas si lo tiene.

## Conformidad

Una spec cumple esta guía cuando:

- El texto de interfaz está escrito en español y en inglés, y es accionable en
  los controles.
- Trata de tú, usa infinitivo en los controles y mayúscula de frase.
- No usa ninguna palabra de la lista de vocabulario prohibido.
- Cumple los tres rasgos de voz. Un error que no dice el siguiente paso no
  cumple Orientadora.
