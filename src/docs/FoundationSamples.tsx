import { COLOR_SCALES, COLOR_STEPS, formatToken, readToken } from './tokens';
import './brand-samples.css';
import './foundation-samples.css';

const SCALE_STEPS = [1, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128];

export function ScaleTable() {
  return (
    <table className="brand-table sb-unstyled">
      <thead>
        <tr>
          <th scope="col">Primitivo</th>
          <th scope="col">Semantic</th>
          <th scope="col">Valor</th>
          <th scope="col">Muestra</th>
        </tr>
      </thead>
      <tbody>
        {SCALE_STEPS.map((step) => (
          <tr key={step}>
            <th scope="row">
              <code>--scale-{step}</code>
            </th>
            <td>
              <code>--space-{step}</code> / <code>--size-{step}</code>
            </td>
            <td>{formatToken(`--scale-${step}`)}</td>
            <td>
              <span className="foundation-bar" style={{ inlineSize: `var(--scale-${step})` }} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

type ShapeRow = {
  token: string;
  source: string;
  sample: 'stroke' | 'radius' | 'focus';
};

const shapePrimitives: ShapeRow[] = [
  { token: '--radius-full', source: 'Radio de píldora', sample: 'radius' },
];

const shapeSemantic: ShapeRow[] = [
  { token: '--border-width', source: '--scale-1', sample: 'stroke' },
  { token: '--focus-ring-width', source: '--scale-2', sample: 'focus' },
  { token: '--focus-ring-offset', source: '--scale-2', sample: 'focus' },
  { token: '--underline-width', source: '--scale-1', sample: 'stroke' },
  { token: '--underline-width-hover', source: '--scale-2', sample: 'stroke' },
  { token: '--underline-offset', source: '--scale-2', sample: 'stroke' },
  { token: '--radius-control', source: '--scale-8', sample: 'radius' },
  { token: '--radius-container', source: '--scale-16', sample: 'radius' },
  { token: '--radius-pill', source: '--radius-full', sample: 'radius' },
];

function ShapeSample({ row }: { row: ShapeRow }) {
  if (row.sample === 'stroke') {
    return <span className="foundation-stroke" style={{ blockSize: `var(${row.token})` }} />;
  }
  if (row.sample === 'focus') {
    return <span className="foundation-shape foundation-shape--focus" />;
  }
  return <span className="foundation-shape" style={{ borderRadius: `var(${row.token})` }} />;
}

function ShapeTable({ rows, sourceLabel }: { rows: ShapeRow[]; sourceLabel: string }) {
  return (
    <table className="brand-table sb-unstyled">
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">{sourceLabel}</th>
          <th scope="col">Valor</th>
          <th scope="col">Muestra</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.token}>
            <th scope="row">
              <code>{row.token}</code>
            </th>
            <td>{row.source.startsWith('--') ? <code>{row.source}</code> : row.source}</td>
            <td>{formatToken(row.token)}</td>
            <td>
              <ShapeSample row={row} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ShapePrimitives() {
  return <ShapeTable rows={shapePrimitives} sourceLabel="Qué es" />;
}

export function ShapeSemantic() {
  return <ShapeTable rows={shapeSemantic} sourceLabel="Sale de" />;
}

const ELEVATION_LEVELS = [
  { name: 'Elevado', shadow: '--shadow-raised', surface: '--color-surface-raised', use: 'Tarjeta que se separa del fondo' },
  { name: 'Flotante', shadow: '--shadow-floating', surface: '--color-surface-floating', use: 'Menú, popover, tooltip' },
  { name: 'Modal', shadow: '--shadow-modal', surface: '--color-surface-modal', use: 'Diálogo, panel lateral' },
];

export function ElevationSamples() {
  return (
    <div className="foundation-elevation-list sb-unstyled">
      {(['light', 'dark'] as const).map((theme) => (
        <div
          key={theme}
          className="foundation-elevation-stage"
          data-theme={theme === 'dark' ? 'dark' : undefined}
        >
          <div className="brand-step">{theme === 'dark' ? 'Dark' : 'Light'}</div>
          <div className="foundation-elevation-row">
            {ELEVATION_LEVELS.map((level) => (
              <div
                key={level.shadow}
                className="foundation-elevation-card"
                style={{ background: `var(${level.surface})`, boxShadow: `var(${level.shadow})` }}
              >
                <span className="foundation-elevation-name">{level.name}</span>
                <span className="brand-step">{level.use}</span>
                <code>{level.shadow}</code>
                <code>{level.surface}</code>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ElevationTable() {
  return (
    <table className="brand-table sb-unstyled">
      <thead>
        <tr>
          <th scope="col">Primitivo</th>
          <th scope="col">Valor</th>
        </tr>
      </thead>
      <tbody>
        {ELEVATION_LEVELS.flatMap((level) =>
          (['light', 'dark'] as const).map((theme) => {
            const token = `${level.shadow}-${theme}`;
            return (
              <tr key={token}>
                <th scope="row">
                  <code>{token}</code>
                </th>
                <td>
                  <code>{readToken(token)}</code>
                </td>
              </tr>
            );
          }),
        )}
      </tbody>
    </table>
  );
}

const ICON_SIZES = [
  { token: '--icon-size-sm', name: 'Pequeño', fontSize: '--font-size-body-sm', lineHeight: '--line-height-body-sm' },
  { token: '--icon-size-md', name: 'Medio', fontSize: '--font-size-body', lineHeight: '--line-height-body' },
  { token: '--icon-size-lg', name: 'Grande', fontSize: '--font-size-heading-sm', lineHeight: '--line-height-heading-sm' },
];

export function IconSizes() {
  return (
    <table className="brand-table sb-unstyled">
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">Valor</th>
          <th scope="col">Área del icono junto a su texto</th>
        </tr>
      </thead>
      <tbody>
        {ICON_SIZES.map((size) => (
          <tr key={size.token}>
            <th scope="row">
              <code>{size.token}</code>
            </th>
            <td>{formatToken(size.token)}</td>
            <td>
              <span
                className="foundation-icon-pair"
                style={{ fontSize: `var(${size.fontSize})`, lineHeight: `var(${size.lineHeight})` }}
              >
                <span
                  className="foundation-icon-box"
                  style={{ inlineSize: `var(${size.token})`, blockSize: `var(${size.token})` }}
                  aria-hidden="true"
                />
                {size.name}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const FAMILIES = ['--font-family-fira-sans', '--font-family-fira-code'];
const WEIGHTS = ['--font-weight-400', '--font-weight-600'];
const TYPE_STEPS = [
  { size: 12, lineHeight: 16 },
  { size: 14, lineHeight: 20 },
  { size: 16, lineHeight: 24 },
  { size: 20, lineHeight: 28 },
  { size: 24, lineHeight: 32 },
  { size: 32, lineHeight: 40 },
  { size: 40, lineHeight: 48 },
];
const SAMPLE = 'Ximena Alvarez';

export function FontFamilies() {
  return (
    <table className="brand-table sb-unstyled">
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">Valor</th>
          <th scope="col">Muestra</th>
        </tr>
      </thead>
      <tbody>
        {FAMILIES.map((token) => (
          <tr key={token}>
            <th scope="row">
              <code>{token}</code>
            </th>
            <td>
              <code>{readToken(token)}</code>
            </td>
            <td className="foundation-type-sample" style={{ fontFamily: `var(${token})` }}>
              {SAMPLE}
            </td>
          </tr>
        ))}
        {WEIGHTS.map((token) => (
          <tr key={token}>
            <th scope="row">
              <code>{token}</code>
            </th>
            <td>{readToken(token)}</td>
            <td className="foundation-type-sample" style={{ fontWeight: `var(${token})` }}>
              {SAMPLE}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function TypeScale() {
  return (
    <table className="brand-table sb-unstyled">
      <thead>
        <tr>
          <th scope="col">Tamaño</th>
          <th scope="col">Valor</th>
          <th scope="col">Interlineado</th>
          <th scope="col">Valor</th>
          <th scope="col">Muestra</th>
        </tr>
      </thead>
      <tbody>
        {TYPE_STEPS.map(({ size, lineHeight }) => (
          <tr key={size}>
            <th scope="row">
              <code>--font-size-{size}</code>
            </th>
            <td>{formatToken(`--font-size-${size}`)}</td>
            <td>
              <code>--line-height-{lineHeight}</code>
            </td>
            <td>{formatToken(`--line-height-${lineHeight}`)}</td>
            <td
              className="foundation-type-sample"
              style={{ fontSize: `var(--font-size-${size})`, lineHeight: `var(--line-height-${lineHeight})` }}
            >
              Aa
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

function labelToken(hex: string): string {
  const onDark = contrast(hex, readToken('--color-neutral-50'));
  const onLight = contrast(hex, readToken('--color-neutral-950'));
  return onDark >= onLight ? '--color-neutral-50' : '--color-neutral-950';
}

export function ColorScales() {
  return (
    <div className="foundation-color-list sb-unstyled">
      {COLOR_SCALES.map((scale) => (
        <section key={scale.name} className="foundation-color-scale" aria-label={`${scale.name}, ${scale.role}`}>
          <div className="brand-step">
            <code>--color-{scale.name}-*</code> · {scale.role}
          </div>
          <div className="foundation-swatches">
            {COLOR_STEPS.map((step) => {
              const token = `--color-${scale.name}-${step}`;
              const hex = readToken(token);
              return (
                <div
                  key={step}
                  className="foundation-swatch"
                  style={{ background: `var(${token})`, color: `var(${labelToken(hex)})` }}
                >
                  <span className="foundation-swatch-step">{step}</span>
                  <span className="foundation-swatch-hex">{hex}</span>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
