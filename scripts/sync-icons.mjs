// Copia los iconos de catalog.json desde lucide-static y genera catalog.generated.ts.
// Uso: node scripts/sync-icons.mjs
import { readFile, writeFile } from 'node:fs/promises';

const iconDir = new URL('../src/components/Icon/', import.meta.url);
const GROUPS = [
  'Acción',
  'Dirección',
  'Navegación y menú',
  'Persona y comunicación',
  'Tiempo y archivo',
  'Visibilidad y seguridad',
  'Estado',
];
const ELEMENTS = new Set(['path', 'circle', 'line', 'rect', 'polyline', 'polygon', 'ellipse']);

const catalog = JSON.parse(await readFile(new URL('catalog.json', iconDir), 'utf8'));
const base = `https://unpkg.com/${catalog.source}@${catalog.version}`;

const seen = new Set();
for (const icon of catalog.icons) {
  if (seen.has(icon.name)) throw new Error(`Icono repetido: ${icon.name}`);
  if (!GROUPS.includes(icon.group)) throw new Error(`Grupo desconocido en ${icon.name}: ${icon.group}`);
  if (typeof icon.directional !== 'boolean') throw new Error(`Falta "directional" en ${icon.name}`);
  seen.add(icon.name);
}

const toReactAttr = (name) => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function parseNodes(name, svg) {
  const body = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>'));
  const nodes = [];
  for (const [, tag, attrs] of body.matchAll(/<([a-z]+)\s([^>]*?)\/>/g)) {
    if (!ELEMENTS.has(tag)) throw new Error(`Elemento no soportado <${tag}> en ${name}`);
    const props = {};
    const pairs = [...attrs.matchAll(/([a-zA-Z][a-zA-Z0-9-]*)="([^"]*)"/g)];
    if (pairs.length !== (attrs.match(/=/g) ?? []).length) throw new Error(`Atributo sin leer en <${tag}> de ${name}`);
    for (const [, key, value] of pairs) props[toReactAttr(key)] = value;
    nodes.push([tag, props]);
  }
  const leftover = body.replace(/<!--[\s\S]*?-->/g, '').replace(/<[a-z]+\s[^>]*?\/>/g, '').trim();
  if (nodes.length === 0 || leftover) throw new Error(`No se pudo leer el SVG de ${name}`);
  return nodes;
}

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} al descargar ${url}`);
  return response.text();
}

const entries = [];
for (const icon of catalog.icons) {
  const svg = await fetchText(`${base}/icons/${icon.name}.svg`);
  entries.push({ ...icon, nodes: parseNodes(icon.name, svg) });
}
const license = await fetchText(`${base}/LICENSE`);

const body = entries
  .map(
    ({ name, group, directional, nodes }) =>
      `  ${JSON.stringify(name)}: {\n    group: ${JSON.stringify(group)},\n    directional: ${directional},\n    nodes: [\n${nodes
        .map(([tag, props]) => `      [${JSON.stringify(tag)}, ${JSON.stringify(props)}],`)
        .join('\n')}\n    ],\n  },`,
  )
  .join('\n');

const generated = `// Generado por scripts/sync-icons.mjs desde ${catalog.source}@${catalog.version}. No editar a mano.

export type IconNode = readonly [tag: string, attributes: Readonly<Record<string, string>>];

export type IconEntry = {
  readonly group: string;
  readonly directional: boolean;
  readonly nodes: readonly IconNode[];
};

export const catalog = {
${body}
} as const satisfies Record<string, IconEntry>;
`;

const notice = `Iconos de Lucide (${catalog.source}@${catalog.version}), https://lucide.dev
Copiados en catalog.generated.ts por scripts/sync-icons.mjs. Iconos: ${entries
  .map((entry) => entry.name)
  .join(', ')}.

${license}`;

await writeFile(new URL('catalog.generated.ts', iconDir), generated);
await writeFile(new URL('LICENSE-lucide.txt', iconDir), notice);
console.log(`${entries.length} iconos de ${catalog.source}@${catalog.version}`);
