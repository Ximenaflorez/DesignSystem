import type { CSSProperties } from 'react';
import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { VisuallyHidden } from '../VisuallyHidden';
import { Badge } from './Badge';

const meta = preview.meta({
  title: 'Feedback/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Borrador',
    tone: 'neutral',
  },
});

const STAGES = [
  { theme: 'light', product: 'b2b' },
  { theme: 'light', product: 'b2c' },
  { theme: 'dark', product: 'b2b' },
  { theme: 'dark', product: 'b2c' },
] as const;

const stage: CSSProperties = {
  display: 'flex',
  gap: 'var(--space-8)',
  alignItems: 'center',
  padding: 'var(--space-16)',
  borderRadius: 'var(--radius-container)',
  border: 'var(--border-width) solid var(--color-border)',
  background: 'var(--color-surface)',
  color: 'var(--color-text)',
};

type Rgba = [number, number, number, number];

function parseColor(value: string): Rgba {
  const numbers = value.match(/[\d.]+/g)?.map(Number) ?? [];
  if (value.startsWith('color(srgb')) {
    const [r, g, b, a = 1] = numbers;
    return [r * 255, g * 255, b * 255, a];
  }
  const [r, g, b, a = 1] = numbers;
  return [r, g, b, a];
}

function tokenColor(scope: Element, token: string): Rgba {
  const probe = document.createElement('span');
  probe.style.backgroundColor = `var(${token})`;
  scope.append(probe);
  const color = parseColor(getComputedStyle(probe).backgroundColor);
  probe.remove();
  return color;
}

export const Neutral = meta.story({
  play: async ({ canvas }) => {
    const badge = canvas.getByText('Borrador');
    await expect(Math.round(badge.getBoundingClientRect().height)).toBe(24);
  },
});

export const Statuses = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-8)', alignItems: 'center' }}>
      <Badge tone="success">Pagada</Badge>
      <Badge tone="warning">Vence pronto</Badge>
      <Badge tone="danger">Vencida</Badge>
      <Badge tone="neutral">Borrador</Badge>
      <Badge tone="count">
        3<VisuallyHidden> facturas por revisar</VisuallyHidden>
      </Badge>
    </div>
  ),
  play: async ({ canvas }) => {
    const warning = canvas.getByText('Vence pronto');
    const count = canvas.getByText('facturas por revisar').parentElement!;
    await expect(Math.round(warning.getBoundingClientRect().height)).toBe(
      Math.round(count.getBoundingClientRect().height),
    );
    await expect(Math.round(count.getBoundingClientRect().height)).toBe(24);
    await expect(count).toHaveTextContent('3 facturas por revisar');
  },
});

export const Themes = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
      {STAGES.map(({ theme, product }) => (
        <div key={`${theme}-${product}`} data-theme={theme} data-product={product} data-stage style={stage}>
          <Badge tone="count">3</Badge>
          <Badge tone="success">Pagada</Badge>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const scope of canvasElement.querySelectorAll('[data-stage]')) {
      const count = scope.querySelector('span')!;
      await expect(parseColor(getComputedStyle(count).backgroundColor).slice(0, 3)).toEqual(
        tokenColor(scope, '--color-action-primary').slice(0, 3),
      );
    }
  },
});
