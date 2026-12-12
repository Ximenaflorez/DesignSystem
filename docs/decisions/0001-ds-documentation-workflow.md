# 0001. Contratos de uso para agentes con DS Documentation Workflow

Estado: diferida. Registrada el 2026-12-04.

Esta decisión no es rectora mientras siga diferida. No obliga a ninguna spec y
no cambia la constitución.

## Herramienta

[DS Documentation Workflow](https://github.com/johanvillalbab/ds-documentation-workflow/blob/main/README.es.md),
de Johan Villalba. Licencia MIT para el código y CC BY 4.0 para el contenido
escrito.

Es un workflow multiagente que lee el código de los componentes y genera dos
salidas por componente:

- `index.md`, la documentación para personas.
- `usage.yml`, un contrato para agentes de IA que construyen UI: cuándo usar
  el componente, alternativas, reglas verificables, composición y guía de props.

Cada afirmación lleva una etiqueta de evidencia. Un validador sin LLM
(`scripts/validate-output.mjs`) bloquea la publicación si la salida no pasa.

## Por qué interesa

- Lee React y TypeScript, el stack de este repo.
- Escribe en español con `language: es`.
- `usage.yml` cubre algo que Storybook no da: un contrato consultable para
  agentes.
- Vive en su propio repo y apunta a este con `ds_repo_path`. No añade
  dependencias al paquete, así que respeta el Principio VIII.

## Por qué se difiere

1. Todavía no hay componentes. Solo existen Foundations y las guías.
2. Está pensado para Claude Code (`.claude/agents`, comando `/ds-batch`). No se
   ha probado en Cursor.
3. Genera una carpeta `output/` de markdown. El Principio IX dice que Storybook
   es la documentación viva y que las guías no se copian. `index.md` sería una
   segunda fuente.
4. Su capa de uso sale de sus propios playbooks (`training/`), no de
   `docs/guidelines/`. Sin adaptarla, contradiría las guías rectoras.

## Cuándo retomarla

Se retoma cuando existan al menos cinco componentes en `src/components/` con
sus historias de Storybook.

## Cómo se adoptaría

Al retomarla, la adopción propuesta es:

1. Clonar la herramienta en un repo aparte y apuntar `ds_repo_path` a este
   repo, con `language: es`.
2. Usar solo `usage.yml`. La documentación para personas sigue siendo
   Storybook, y `index.md` no se publica.
3. Reescribir `training/` para que cite `docs/guidelines/` en lugar de los
   playbooks genéricos. Las guías mandan sobre cualquier regla de uso
   `pattern-derived`.
4. Comprobar que corre en Cursor, o decidir con qué agente se corre.
5. Enmendar el Principio IX para declarar que `usage.yml` es un contrato para
   agentes y no una segunda documentación. Es un cambio minor de la
   constitución.
6. Exigir que `node scripts/validate-output.mjs --out output` salga con 0 antes
   de dar un contrato por bueno. Toda afirmación `needs_validation` es una
   pregunta para diseño, no una norma.
