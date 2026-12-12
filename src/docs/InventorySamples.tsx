import { Markdown } from '@storybook/addon-docs/blocks';
import content from '../../docs/decisions/0003-organizacion-por-funcion.md?raw';
import api from '../api.ts?raw';
import changelog from '../../CHANGELOG.md?raw';
import './brand-samples.css';
import './inventory.css';

type InventoryRow = {
  category: string;
  name: string;
  phase: string;
  description: string;
};

const componentFiles = new Set(Object.keys(import.meta.glob('../components/*/*')));

const specs = Object.entries(
  import.meta.glob<string>('../../specs/*/spec.md', { query: '?raw', import: 'default', eager: true }),
).map(([path, text]) => ({ folder: path.split('/')[3], text }));

function kebab(name: string) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function hasFolder(name: string) {
  return componentFiles.has(`../components/${name}/index.ts`);
}

/** Comprobaciones que esta página puede hacer sola, leyendo el repositorio. */
function specFor(name: string) {
  return specs.find(({ folder, text }) => {
    if (folder.replace(/^\d+-/, '') === kebab(name)) return true;
    const listed = text.match(/^\*\*Componentes\*\*:\s*(.+)$/m)?.[1];
    return listed?.split(',').map((part) => part.trim()).includes(name) ?? false;
  });
}

function missingChecks(name: string): string[] {
  const missing: string[] = [];
  const spec = specFor(name);
  if (!spec || !/^\*\*Status\*\*: Aprobada/m.test(spec.text)) {
    missing.push('spec aprobada');
  }
  const files = [`${name}.tsx`, `${name}.module.css`, `${name}.stories.tsx`, 'index.ts'];
  if (files.some((file) => !componentFiles.has(`../components/${name}/${file}`))) {
    missing.push('los cuatro archivos');
  }
  if (!api.includes(`'./components/${name}'`)) {
    missing.push('export en src/api.ts');
  }
  if (!changelog.includes(`\`${name}\``)) {
    missing.push('entrada en el changelog');
  }
  return missing;
}

function parseInventory(markdown: string): InventoryRow[] {
  const section = decisionSection('Inventario', markdown);
  return section
    .split('\n')
    .filter((line) => line.startsWith('| ') && !line.startsWith('| ---'))
    .slice(1)
    .map((line) => {
      const [category, name, phase, description] = line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim());
      return { category, name, phase, description };
    });
}

/** Texto de una sección `## …` de la decisión 0003, sin su título. */
function decisionSection(heading: string, markdown: string = content): string {
  const section = markdown.split(`\n## ${heading}\n`)[1]?.split('\n## ')[0];
  if (!section) {
    throw new Error(`0003 no tiene la sección "## ${heading}"`);
  }
  return section.trim();
}

const inventory = parseInventory(content);

/** Renderiza una sección de la decisión 0003 sin copiar su texto. */
export function DecisionSection({ heading }: { heading: string }) {
  return <Markdown>{decisionSection(heading)}</Markdown>;
}

function isBuilt(name: string) {
  return hasFolder(name) && missingChecks(name).length === 0;
}

function Status({ name }: { name: string }) {
  if (!hasFolder(name)) {
    return <span className="inventory-status inventory-status--pending">Pendiente</span>;
  }
  const missing = missingChecks(name);
  if (missing.length === 0) {
    return <span className="inventory-status inventory-status--built">Construido</span>;
  }
  return (
    <span className="inventory-progress">
      <span className="inventory-status inventory-status--progress">En construcción</span>
      <span className="inventory-missing">Falta: {missing.join(', ')}</span>
    </span>
  );
}

export function InventorySummary() {
  const done = inventory.filter((row) => isBuilt(row.name)).length;
  return (
    <p className="inventory-summary sb-unstyled">
      {done} de {inventory.length} componentes construidos.
    </p>
  );
}

export function InventoryTable({ category }: { category: string }) {
  const rows = inventory.filter((row) => row.category === category);
  if (rows.length === 0) {
    throw new Error(`0003 no lista componentes en "${category}"`);
  }
  return (
    <table className="brand-table sb-unstyled">
      <thead>
        <tr>
          <th>Componente</th>
          <th>Qué es</th>
          <th>Fase</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <td>
              <code>{row.name}</code>
            </td>
            <td>{row.description}</td>
            <td>{row.phase}</td>
            <td>
              <Status name={row.name} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
