import type { CSSProperties } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { Checkbox } from './Checkbox';

const meta = preview.meta({
  title: 'Formularios/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: {
    label: 'Factura por correo',
    description: 'Te la enviamos cuando se emita.',
    defaultChecked: true,
    onChange: fn(),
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
  flexDirection: 'column',
  gap: 'var(--space-16)',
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

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole('checkbox', { name: 'Factura por correo' });
    const mark = input.nextElementSibling;
    const copy = input.parentElement!.nextElementSibling!;
    await expect(mark).toBeTruthy();
    await expect(Math.round(mark!.getBoundingClientRect().width)).toBe(20);
    const markBox = mark!.getBoundingClientRect();
    const copyBox = copy.getBoundingClientRect();
    await expect(Math.round(markBox.top + markBox.height / 2)).toBe(
      Math.round(copyBox.top + copyBox.height / 2),
    );
    await expect(input).toBeChecked();
    await userEvent.click(canvas.getByText('Factura por correo'));
    await expect(input).not.toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith(false);
    input.focus();
    await userEvent.keyboard('{Enter}');
    await expect(input).not.toBeChecked();
    await userEvent.keyboard(' ');
    await expect(input).toBeChecked();
  },
});

export const Optional = meta.story({
  args: {
    label: 'Avisos del producto',
    description: undefined,
    optional: true,
    optionalLabel: '(opcional)',
    defaultChecked: false,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('checkbox', { name: 'Avisos del producto (opcional)' });
    await expect(input).not.toBeChecked();
    await expect(input).not.toBeRequired();
  },
});

export const Mixed = meta.story({
  args: {
    label: 'Seleccionar facturas',
    description: 'Algunas de la lista están marcadas.',
    defaultChecked: false,
    indeterminate: true,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('checkbox', { name: 'Seleccionar facturas' }) as HTMLInputElement;
    await expect(input.indeterminate).toBe(true);
    const mark = input.nextElementSibling!;
    const [check, minus] = [...mark.querySelectorAll('svg')];
    await expect(getComputedStyle(check).display).toBe('none');
    await expect(getComputedStyle(minus).display).not.toBe('none');
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    label: 'Acepto las condiciones',
    description: undefined,
    defaultChecked: false,
    error: 'Acepta las condiciones para continuar.',
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('checkbox', { name: 'Acepto las condiciones' });
    await expect(input).toBeInvalid();
    const alert = canvas.getByText('Acepta las condiciones para continuar.').parentElement!.querySelector('svg');
    await expect(alert?.querySelector('circle')).toBeTruthy();
    await expect(alert?.querySelectorAll('line')).toHaveLength(2);
    await expect(alert).toHaveAttribute('stroke-linecap', 'round');
  },
});

export const Disabled = meta.story({
  args: {
    label: 'Cuenta verificada',
    description: 'Lo cambia quien administra la cuenta.',
    defaultChecked: true,
    disabled: true,
    error: 'Esto no debe verse.',
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('checkbox', { name: 'Cuenta verificada' });
    await expect(input).toBeDisabled();
    await expect(input).toBeChecked();
    await expect(canvas.queryByText('Esto no debe verse.')).toBeNull();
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
          <Checkbox label="Factura por correo" defaultChecked />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const scope of canvasElement.querySelectorAll('[data-stage]')) {
      const mark = scope.querySelector('input')!.nextElementSibling!;
      await expect(parseColor(getComputedStyle(mark).backgroundColor).slice(0, 3)).toEqual(
        tokenColor(scope, '--color-action-primary').slice(0, 3),
      );
    }
  },
});

export const InForm = meta.story({
  name: 'In form',
  render: () => (
    <form
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', maxInlineSize: '26rem' }}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        event.currentTarget.dataset.value = String(data.get('factura') ?? '');
      }}
    >
      <Checkbox label="Factura por correo" name="factura" value="si" defaultChecked />
      <div>
        <Button type="submit">Guardar</Button>
      </div>
    </form>
  ),
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }));
    await expect(canvasElement.querySelector('form')).toHaveAttribute('data-value', 'si');
  },
});
