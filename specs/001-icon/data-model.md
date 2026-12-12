# Data Model: Icon

## Catálogo revisado (`catalog.json`)

Es la fuente que se revisa al agregar un icono. Lo edita una persona.

| Campo | Tipo | Regla |
| --- | --- | --- |
| `source` | texto | Siempre `lucide-static` |
| `version` | texto | Versión fijada de Lucide, por ejemplo `1.89.0` |
| `icons` | lista | Ordenada por grupo y luego alfabéticamente |
| `icons[].name` | texto | Nombre exacto del archivo en Lucide, en kebab-case. Único |
| `icons[].group` | texto | Uno de: Acción, Dirección, Navegación y menú, Persona y comunicación, Tiempo y archivo, Visibilidad y seguridad, Estado |
| `icons[].directional` | booleano | `true` si apunta en el sentido de lectura |

Validación del script: rechaza nombres repetidos, grupos fuera de la lista y
un nombre que Lucide no tenga en esa versión. Si falla, no escribe nada.

## Catálogo generado (`catalog.generated.ts`)

Lo escribe el script. No se edita a mano; lleva un encabezado que lo dice.

| Campo | Tipo | Regla |
| --- | --- | --- |
| clave | nombre del icono | Las claves forman la unión `IconName` |
| `group` | texto | Copiado de `catalog.json` |
| `directional` | booleano | Copiado de `catalog.json` |
| `nodes` | lista de `[etiqueta, atributos]` | Solo `path`, `circle`, `line`, `rect`, `polyline`, `polygon`, `ellipse`. Los atributos se copian tal cual, con nombres de React |

## Relaciones

- `Icon` lee `catalog.generated.ts`; nunca `catalog.json`.
- `iconNames` (export público) es la lista de claves, en el orden del catálogo.
  La historia del catálogo la usa para mostrar los 40 iconos.

## Transiciones

Agregar un icono: editar `catalog.json` → ejecutar el script → revisar el
diff de `catalog.generated.ts` → anotar en `CHANGELOG.md` (minor). Quitar o
renombrar: mismo camino, y es breaking change.
