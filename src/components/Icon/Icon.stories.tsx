import type { CSSProperties, ReactNode } from 'react';
import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { catalog } from './catalog.generated';
import { Icon, type IconSize } from './Icon';
import { iconNames, type IconName } from './names';

const meta = preview.meta({
  title: 'Contenido/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'download' },
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
});

const SIZES: IconSize[] = ['sm', 'md', 'lg'];

function tokenPx(token: string) {
  const probe = document.createElement('div');
  probe.style.inlineSize = `var(${token})`;
  document.body.append(probe);
  const px = probe.getBoundingClientRect().width;
  probe.remove();
  return px;
}

const row: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-8)',
  fontFamily: 'var(--font-reading)',
  fontSize: 'var(--font-size-body-sm)',
  lineHeight: 'var(--line-height-body-sm)',
};

const stage: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-8)',
  padding: 'var(--space-16)',
  borderRadius: 'var(--radius-container)',
  border: 'var(--border-width) solid var(--color-border)',
  background: 'var(--color-surface)',
  color: 'var(--color-text)',
};

const caption: CSSProperties = {
  fontFamily: 'var(--font-reading)',
  fontSize: 'var(--font-size-caption)',
  lineHeight: 'var(--line-height-caption)',
  fontWeight: 'var(--font-weight-semibold)',
  color: 'var(--color-text-muted)',
};

function Panel({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-16)' }}>{children}</div>;
}

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector('svg');
    await expect(svg).toHaveAttribute('aria-hidden', 'true');
    await expect(svg).not.toHaveAttribute('role');
    await expect(svg?.getBoundingClientRect().width).toBe(tokenPx('--icon-size-md'));
  },
});

export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'end', gap: 'var(--space-24)' }}>
      {SIZES.map((size) => (
        <div key={size} style={{ ...row, flexDirection: 'column' }}>
          <Icon {...args} size={size} data-size={size} />
          <span style={caption}>
            {size} · --icon-size-{size}
          </span>
        </div>
      ))}
    </div>
  ),
  args: { name: 'settings' },
  play: async ({ canvasElement }) => {
    for (const size of SIZES) {
      const svg = canvasElement.querySelector(`[data-size="${size}"]`);
      const box = svg?.getBoundingClientRect();
      await expect(box?.width).toBe(tokenPx(`--icon-size-${size}`));
      await expect(box?.height).toBe(tokenPx(`--icon-size-${size}`));
    }
  },
});

export const WithLabel = meta.story({
  args: { name: 'triangle-alert', label: 'Advertencia' },
  play: async ({ canvas }) => {
    const icon = canvas.getByRole('img', { name: 'Advertencia' });
    await expect(icon).not.toHaveAttribute('aria-hidden');
  },
});

const COLOR_ROWS: { token: string; icon: IconName; text: string }[] = [
  { token: '--color-text', icon: 'download', text: 'Texto' },
  { token: '--color-text-muted', icon: 'clock', text: 'Texto apagado' },
  { token: '--color-link', icon: 'arrow-right', text: 'Enlace' },
  { token: '--color-danger-text', icon: 'circle-alert', text: 'Peligro' },
  { token: '--color-success-text', icon: 'circle-check', text: 'Éxito' },
];

const STAGES = [
  { theme: 'light', product: 'b2b' },
  { theme: 'light', product: 'b2c' },
  { theme: 'dark', product: 'b2b' },
  { theme: 'dark', product: 'b2c' },
] as const;

export const InheritsColor = meta.story({
  render: () => (
    <Panel>
      {STAGES.map(({ theme, product }) => (
        <div key={`${theme}-${product}`} data-theme={theme} data-product={product} style={stage}>
          <span style={caption}>
            {theme === 'dark' ? 'Dark' : 'Light'} · {product.toUpperCase()}
          </span>
          {COLOR_ROWS.map(({ token, icon, text }) => (
            <span key={token} style={{ ...row, color: `var(${token})` }}>
              <Icon name={icon} />
              {text}
            </span>
          ))}
        </div>
      ))}
    </Panel>
  ),
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll('svg');
    await expect(icons).toHaveLength(STAGES.length * COLOR_ROWS.length);
    for (const svg of icons) {
      await expect(getComputedStyle(svg).stroke).toBe(getComputedStyle(svg.parentElement!).color);
    }
  },
});

export const RightToLeft = meta.story({
  render: () => (
    <Panel>
      {(['ltr', 'rtl'] as const).map((dir) => (
        <div key={dir} dir={dir} style={stage}>
          <span style={caption}>{dir === 'rtl' ? 'Derecha a izquierda' : 'Izquierda a derecha'}</span>
          <span style={row}>
            Siguiente <Icon name="arrow-right" data-testid={`${dir}-arrow`} />
          </span>
          <span style={row}>
            <Icon name="check" data-testid={`${dir}-check`} /> Listo
          </span>
        </div>
      ))}
    </Panel>
  ),
  play: async ({ canvas }) => {
    const transform = (id: string) => getComputedStyle(canvas.getByTestId(id)).transform;
    await expect(transform('rtl-arrow')).not.toBe('none');
    await expect(transform('rtl-check')).toBe('none');
    await expect(transform('ltr-arrow')).toBe('none');
  },
});

const groups = new Map<string, IconName[]>();
for (const name of iconNames) {
  const group = catalog[name].group;
  groups.set(group, [...(groups.get(group) ?? []), name]);
}

export const Catalog = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
      {[...groups].map(([group, names]) => (
        <section key={group} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          <h3 style={{ ...caption, margin: 0 }}>
            {group} ({names.length})
          </h3>
          <ul
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(var(--size-128), 1fr))',
              gap: 'var(--space-8)',
              margin: 0,
              padding: 0,
              listStyle: 'none',
            }}
          >
            {names.map((name) => (
              <li
                key={name}
                style={{
                  ...row,
                  flexDirection: 'column',
                  padding: 'var(--space-16) var(--space-8)',
                  borderRadius: 'var(--radius-control)',
                  background: 'var(--color-surface)',
                  color: 'var(--color-text)',
                }}
              >
                <Icon name={name} size="lg" />
                <code style={{ fontFamily: 'var(--font-code)', fontSize: 'var(--font-size-caption)' }}>{name}</code>
                {catalog[name].directional && <span style={caption}>Direccional</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const icons = [...canvasElement.querySelectorAll<SVGSVGElement>('li svg')];
    await expect(icons).toHaveLength(41);
    for (const svg of icons) {
      for (const shape of svg.children) {
        const box = (shape as SVGGraphicsElement).getBBox();
        await expect(Math.min(box.x, box.y)).toBeGreaterThanOrEqual(1);
        await expect(Math.max(box.x + box.width, box.y + box.height)).toBeLessThanOrEqual(23);
      }
    }
  },
});
