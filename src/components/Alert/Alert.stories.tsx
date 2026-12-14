import type { CSSProperties } from 'react';
import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Alert, type AlertStatus } from './Alert';

const meta = preview.meta({
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: {
    status: 'danger',
    title: 'No se guardó la factura',
    children: 'Revisa la conexión e inténtalo de nuevo.',
  },
});

const STAGES = [
  { theme: 'light', product: 'b2b' },
  { theme: 'light', product: 'b2c' },
  { theme: 'dark', product: 'b2b' },
  { theme: 'dark', product: 'b2c' },
] as const;

const stage: CSSProperties = {
  padding: 'var(--space-16)',
  borderRadius: 'var(--radius-container)',
  border: 'var(--border-width) solid var(--color-border)',
  background: 'var(--color-surface)',
  color: 'var(--color-text)',
};

const caption: CSSProperties = {
  display: 'block',
  marginBlockEnd: 'var(--space-8)',
  fontFamily: 'var(--font-reading)',
  fontSize: 'var(--font-size-caption)',
  lineHeight: 'var(--line-height-caption)',
  fontWeight: 'var(--font-weight-semibold)',
  color: 'var(--color-text-muted)',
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

const COPY: Record<AlertStatus, { title: string; detail: string }> = {
  danger: {
    title: 'No se guardó la factura',
    detail: 'Revisa la conexión e inténtalo de nuevo.',
  },
  warning: {
    title: 'Esta factura vence mañana',
    detail: 'Págala hoy para evitar recargos.',
  },
  success: {
    title: 'La factura se guardó',
    detail: 'Ya puedes enviarla.',
  },
  neutral: {
    title: 'El plan incluye 3 usuarios',
    detail: 'Puedes invitarlos desde el equipo.',
  },
};

export const Danger = meta.story({
  play: async ({ canvas }) => {
    const alert = canvas.getByRole('alert');
    const title = canvas.getByText(COPY.danger.title);
    const detail = canvas.getByText(COPY.danger.detail);
    const gap = detail.getBoundingClientRect().top - title.getBoundingClientRect().bottom;
    await expect(Math.round(gap)).toBe(0);
    await expect(getComputedStyle(alert).borderTopStyle).toBe('solid');
    await expect(parseColor(getComputedStyle(alert).borderTopColor).slice(0, 3)).toEqual(
      tokenColor(alert, '--color-danger').slice(0, 3),
    );
    await expect(alert.querySelector('svg')).toBeTruthy();
  },
});

export const Warning = meta.story({
  args: { status: 'warning', title: COPY.warning.title, children: COPY.warning.detail },
  play: async ({ canvas }) => {
    const alert = canvas.getByRole('status');
    await expect(parseColor(getComputedStyle(alert).borderTopColor).slice(0, 3)).toEqual(
      tokenColor(alert, '--color-warning').slice(0, 3),
    );
  },
});

export const Success = meta.story({
  args: { status: 'success', title: COPY.success.title, children: COPY.success.detail },
  play: async ({ canvas }) => {
    const alert = canvas.getByRole('status');
    await expect(parseColor(getComputedStyle(alert).borderTopColor).slice(0, 3)).toEqual(
      tokenColor(alert, '--color-success').slice(0, 3),
    );
  },
});

export const Neutral = meta.story({
  args: { status: 'neutral', title: COPY.neutral.title, children: COPY.neutral.detail },
  play: async ({ canvas }) => {
    const alert = canvas.getByRole('status');
    await expect(parseColor(getComputedStyle(alert).borderTopColor).slice(0, 3)).toEqual(
      tokenColor(alert, '--color-border').slice(0, 3),
    );
  },
});

export const TitleOnly = meta.story({
  name: 'Title only',
  args: { status: 'success', title: 'La factura se guardó', children: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('La factura se guardó');
    await expect(canvas.queryByText('Ya puedes enviarla.')).toBeNull();
  },
});

export const Themes = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
      {STAGES.map(({ theme, product }) => (
        <div key={`${theme}-${product}`} data-theme={theme} data-product={product} data-stage style={stage}>
          <span style={caption}>
            {theme === 'dark' ? 'Dark' : 'Light'} · {product.toUpperCase()}
          </span>
          <Alert status="success" title={COPY.success.title}>
            {COPY.success.detail}
          </Alert>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const scope of canvasElement.querySelectorAll('[data-stage]')) {
      const alert = scope.querySelector('[role="status"]')!;
      await expect(parseColor(getComputedStyle(alert).borderTopColor).slice(0, 3)).toEqual(
        tokenColor(scope, '--color-success').slice(0, 3),
      );
    }
  },
});
