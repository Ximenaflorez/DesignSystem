import type { ReactNode } from 'react';
import { Markdown } from '@storybook/addon-docs/blocks';
import { formatToken, primitiveName, type Theme } from './tokens';
import './brand-samples.css';

const COLOR_START = '<!-- samples:color:start -->';
const COLOR_END = '<!-- samples:color:end -->';
const STATE_START = '<!-- samples:state:start -->';
const STATE_END = '<!-- samples:state:end -->';
const SHAPE_MARK = '<!-- samples:shape -->';
const TYPE_MARK = '<!-- samples:type -->';

function stepLabel(token: string, theme: Theme): string {
  const b2b = primitiveName(token, theme, 'b2b');
  const b2c = primitiveName(token, theme, 'b2c');
  return b2b === b2c ? b2b : `B2B ${b2b} · B2C ${b2c}`;
}

type ActionRow = {
  token: string;
  textToken: string;
};

type NeutralRow = {
  token: string;
  kind: 'surface' | 'text' | 'border';
};

const actionRows: ActionRow[] = [
  { token: '--color-action-primary', textToken: '--color-text-on-action' },
  { token: '--color-action-primary-hover', textToken: '--color-text-on-action-hover' },
  { token: '--color-action-primary-active', textToken: '--color-text-on-action-active' },
];

const neutralRows: NeutralRow[] = [
  { token: '--color-surface', kind: 'surface' },
  { token: '--color-surface-raised', kind: 'surface' },
  { token: '--color-surface-muted', kind: 'surface' },
  { token: '--color-text', kind: 'text' },
  { token: '--color-text-muted', kind: 'text' },
  { token: '--color-border', kind: 'border' },
];

type StateRow = {
  token: string;
  kind: 'fill' | 'text' | 'surface';
  textToken: string;
};

const focusRow = { token: '--color-focus-ring' };

type ControlRow = {
  token: string;
  kind: 'text' | 'fill' | 'border' | 'focus';
  /** Para los tokens que no apuntan a un paso de una escala. */
  label?: string;
};

const controlRows: ControlRow[] = [
  { token: '--color-border-control', kind: 'border' },
  { token: '--color-border-control-hover', kind: 'border' },
  { token: '--color-action-subtle-hover', kind: 'fill', label: '--color-text al 8%' },
  { token: '--color-action-subtle-active', kind: 'fill', label: '--color-text al 12%' },
  { token: '--color-action-tertiary-text', kind: 'text' },
  { token: '--color-focus-ring-danger', kind: 'focus' },
];

const stateRows: StateRow[] = [
  { token: '--color-danger', kind: 'fill', textToken: '--color-text-on-danger' },
  { token: '--color-danger-hover', kind: 'fill', textToken: '--color-text-on-danger-hover' },
  { token: '--color-danger-active', kind: 'fill', textToken: '--color-text-on-danger-active' },
  { token: '--color-danger-text', kind: 'text', textToken: '--color-danger-text' },
  { token: '--color-danger-surface', kind: 'surface', textToken: '--color-danger-text' },
  { token: '--color-warning', kind: 'fill', textToken: '--color-text-on-warning' },
  { token: '--color-warning-hover', kind: 'fill', textToken: '--color-text-on-warning-hover' },
  { token: '--color-warning-active', kind: 'fill', textToken: '--color-text-on-warning-active' },
  { token: '--color-warning-text', kind: 'text', textToken: '--color-warning-text' },
  { token: '--color-warning-surface', kind: 'surface', textToken: '--color-warning-text' },
  { token: '--color-success', kind: 'fill', textToken: '--color-text-on-success' },
  { token: '--color-success-hover', kind: 'fill', textToken: '--color-text-on-success-hover' },
  { token: '--color-success-active', kind: 'fill', textToken: '--color-text-on-success-active' },
  { token: '--color-success-text', kind: 'text', textToken: '--color-success-text' },
  { token: '--color-success-surface', kind: 'surface', textToken: '--color-success-text' },
];

type ShapeRow = {
  role: string;
  token: string;
  className: string;
  label: string;
};

const shapeRows: ShapeRow[] = [
  { role: 'Control', token: '--radius-control', className: 'brand-shape--control', label: 'Guardar' },
  { role: 'Contenedor', token: '--radius-container', className: 'brand-shape--container', label: 'Tarjeta' },
  { role: 'Píldora', token: '--radius-pill', className: 'brand-shape--pill', label: 'Nuevo' },
];

type TypeRow = {
  role: string;
  family: string;
  weight: string;
  size: string;
  lineHeight: string;
  sample: string;
};

const SAMPLE = 'Ximena Alvarez — Aa Bb Cc 0123';

const typeRows: TypeRow[] = [
  { role: 'Caption / Badges', family: '--font-reading', weight: '--font-weight-regular', size: '--font-size-caption', lineHeight: '--line-height-caption', sample: SAMPLE },
  { role: 'Body Small / UI Controls', family: '--font-reading', weight: '--font-weight-regular', size: '--font-size-body-sm', lineHeight: '--line-height-body-sm', sample: SAMPLE },
  { role: 'Body Base', family: '--font-reading', weight: '--font-weight-regular', size: '--font-size-body', lineHeight: '--line-height-body', sample: SAMPLE },
  { role: 'Heading SM', family: '--font-title', weight: '--font-weight-semibold', size: '--font-size-heading-sm', lineHeight: '--line-height-heading-sm', sample: SAMPLE },
  { role: 'Heading MD', family: '--font-title', weight: '--font-weight-semibold', size: '--font-size-heading-md', lineHeight: '--line-height-heading-md', sample: SAMPLE },
  { role: 'Heading LG', family: '--font-title', weight: '--font-weight-semibold', size: '--font-size-heading-lg', lineHeight: '--line-height-heading-lg', sample: SAMPLE },
  { role: 'Display', family: '--font-title', weight: '--font-weight-semibold', size: '--font-size-display', lineHeight: '--line-height-display', sample: SAMPLE },
  { role: 'Código', family: '--font-code', weight: '--font-weight-regular', size: '--font-size-body', lineHeight: '--line-height-body', sample: 'const marca = "Ximena Alvarez";' },
];

function splitOnce(text: string, marker: string): [string, string] {
  const index = text.indexOf(marker);
  if (index === -1) {
    throw new Error(`Falta el marcador ${marker} en docs/guidelines/brand-identity.md`);
  }
  return [text.slice(0, index), text.slice(index + marker.length)];
}

function Stage({ theme, children }: { theme: Theme; children: ReactNode }) {
  return (
    <span className="brand-stage" data-theme={theme === 'dark' ? 'dark' : undefined}>
      {children}
    </span>
  );
}

function ActionCell({ row, theme }: { row: ActionRow; theme: Theme }) {
  return (
    <td>
      <Stage theme={theme}>
        {(['b2b', 'b2c'] as const).map((product) => (
          <span key={product} className="brand-item" data-product={product}>
            <span
              className="brand-chip"
              style={{ background: `var(${row.token})`, color: `var(${row.textToken})` }}
            >
              Aa
            </span>
            <span className="brand-label">{product.toUpperCase()}</span>
          </span>
        ))}
      </Stage>
      <div className="brand-step">{stepLabel(row.token, theme)}</div>
    </td>
  );
}

function NeutralCell({ row, theme }: { row: NeutralRow; theme: Theme }) {
  const chip =
    row.kind === 'text' ? (
      <span className="brand-chip" style={{ color: `var(${row.token})` }}>
        Aa
      </span>
    ) : (
      <span
        className="brand-chip brand-chip--outlined"
        style={{
          background: row.kind === 'surface' ? `var(${row.token})` : 'var(--color-surface)',
          boxShadow: row.kind === 'border' ? `inset 0 0 0 var(--size-4) var(${row.token})` : undefined,
        }}
      />
    );

  return (
    <td>
      <Stage theme={theme}>{chip}</Stage>
      <div className="brand-step">{stepLabel(row.token, theme)}</div>
    </td>
  );
}

function FocusCell({ theme }: { theme: Theme }) {
  return (
    <td>
      <Stage theme={theme}>
        {(['b2b', 'b2c'] as const).map((product) => (
          <span key={product} className="brand-item" data-product={product}>
            <span className="brand-chip brand-chip--focus" />
            <span className="brand-label">{product.toUpperCase()}</span>
          </span>
        ))}
      </Stage>
      <div className="brand-step">{stepLabel(focusRow.token, theme)}</div>
    </td>
  );
}

function ControlCell({ row, theme }: { row: ControlRow; theme: Theme }) {
  const style = {
    text: { color: `var(${row.token})` },
    fill: { background: `var(${row.token})`, color: 'var(--color-text)' },
    border: { boxShadow: `inset 0 0 0 var(--border-width) var(${row.token})` },
    focus: { outlineColor: `var(${row.token})` },
  }[row.kind];

  return (
    <td>
      <Stage theme={theme}>
        {(['b2b', 'b2c'] as const).map((product) => (
          <span key={product} className="brand-item" data-product={product}>
            <span className={`brand-chip${row.kind === 'focus' ? ' brand-chip--focus' : ''}`} style={style}>
              {row.kind === 'border' || row.kind === 'focus' ? null : 'Aa'}
            </span>
            <span className="brand-label">{product.toUpperCase()}</span>
          </span>
        ))}
      </Stage>
      <div className="brand-step">{row.label ?? stepLabel(row.token, theme)}</div>
    </td>
  );
}

function StateCell({ row, theme }: { row: StateRow; theme: Theme }) {
  const style =
    row.kind === 'text'
      ? { color: `var(${row.token})` }
      : { background: `var(${row.token})`, color: `var(${row.textToken})` };

  return (
    <td>
      <Stage theme={theme}>
        <span className="brand-chip" style={style}>
          Aa
        </span>
      </Stage>
      <div className="brand-step">{stepLabel(row.token, theme)}</div>
    </td>
  );
}

function ColorSamples() {
  return (
    <table className="brand-table sb-unstyled">
      <thead>
        <tr>
          <th scope="col">Rol Semantic</th>
          <th scope="col">Light</th>
          <th scope="col">Dark</th>
        </tr>
      </thead>
      <tbody>
        {actionRows.map((row) => (
          <tr key={row.token}>
            <th scope="row">
              <code>{row.token}</code>
            </th>
            <ActionCell row={row} theme="light" />
            <ActionCell row={row} theme="dark" />
          </tr>
        ))}
        {neutralRows.map((row) => (
          <tr key={row.token}>
            <th scope="row">
              <code>{row.token}</code>
            </th>
            <NeutralCell row={row} theme="light" />
            <NeutralCell row={row} theme="dark" />
          </tr>
        ))}
        <tr>
          <th scope="row">
            <code>{focusRow.token}</code>
          </th>
          <FocusCell theme="light" />
          <FocusCell theme="dark" />
        </tr>
        {controlRows.map((row) => (
          <tr key={row.token}>
            <th scope="row">
              <code>{row.token}</code>
            </th>
            <ControlCell row={row} theme="light" />
            <ControlCell row={row} theme="dark" />
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function StateSamples() {
  return (
    <table className="brand-table sb-unstyled">
      <thead>
        <tr>
          <th scope="col">Rol Semantic</th>
          <th scope="col">Light</th>
          <th scope="col">Dark</th>
        </tr>
      </thead>
      <tbody>
        {stateRows.map((row) => (
          <tr key={row.token}>
            <th scope="row">
              <code>{row.token}</code>
            </th>
            <StateCell row={row} theme="light" />
            <StateCell row={row} theme="dark" />
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ShapeSamples() {
  return (
    <div className="brand-shape-list sb-unstyled">
      {shapeRows.map((row) => (
        <div key={row.token} className="brand-shape-item">
          <div className="brand-shape-stages">
            {(['light', 'dark'] as const).map((theme) => (
              <Stage key={theme} theme={theme}>
                <span className={`brand-shape ${row.className}`} style={{ borderRadius: `var(${row.token})` }}>
                  {row.label}
                </span>
              </Stage>
            ))}
          </div>
          <div className="brand-step">
            {row.role} · <code>{row.token}</code> · {formatToken(row.token)}
          </div>
        </div>
      ))}
    </div>
  );
}

function TypeSamples() {
  return (
    <div className="brand-type-list sb-unstyled">
      {typeRows.map((row) => (
        <div key={row.role} className="brand-type">
          <div className="brand-step">
            {row.role} · {formatToken(row.size)} / {formatToken(row.lineHeight)}
          </div>
          <div
            style={{
              fontFamily: `var(${row.family})`,
              fontWeight: `var(${row.weight})`,
              fontSize: `var(${row.size})`,
              lineHeight: `var(${row.lineHeight})`,
            }}
          >
            {row.sample}
          </div>
        </div>
      ))}
    </div>
  );
}

export function BrandIdentityPage({ content }: { content: string }) {
  const [intro, colorAndRest] = splitOnce(content, COLOR_START);
  const [, afterColor] = splitOnce(colorAndRest, COLOR_END);
  const [beforeState, stateAndRest] = splitOnce(afterColor, STATE_START);
  const [, afterState] = splitOnce(stateAndRest, STATE_END);
  const [beforeShape, afterShape] = splitOnce(afterState, SHAPE_MARK);
  const [beforeType, afterType] = splitOnce(afterShape, TYPE_MARK);

  return (
    <>
      <Markdown>{intro}</Markdown>
      <ColorSamples />
      <Markdown>{beforeState}</Markdown>
      <StateSamples />
      <Markdown>{beforeShape}</Markdown>
      <ShapeSamples />
      <Markdown>{beforeType}</Markdown>
      <TypeSamples />
      <Markdown>{afterType}</Markdown>
    </>
  );
}
