import type { CSSProperties } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { RadioGroup, type RadioOption } from './RadioGroup';

const PAYMENT: RadioOption[] = [
  { value: 'tarjeta', label: 'Tarjeta' },
  { value: 'transferencia', label: 'Transferencia' },
  { value: 'efectivo', label: 'Efectivo' },
];

const meta = preview.meta({
  title: 'Formularios/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    label: 'Forma de pago',
    description: 'Elige cómo quieres pagar esta factura.',
    options: PAYMENT,
    defaultValue: 'tarjeta',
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
    const tarjeta = canvas.getByRole('radio', { name: 'Tarjeta' });
    const dot = tarjeta.nextElementSibling!;
    const after = getComputedStyle(dot, '::after');
    await expect(Math.round(dot.getBoundingClientRect().width)).toBe(20);
    await expect(after.width).toBe('12px');
    await expect(after.height).toBe('12px');
    await expect(after.marginTop).toBe(after.marginBottom);
    await expect(after.marginLeft).toBe(after.marginRight);
    await expect(tarjeta).toBeChecked();
    await userEvent.click(canvas.getByText('Transferencia'));
    await expect(canvas.getByRole('radio', { name: 'Transferencia' })).toBeChecked();
    await expect(tarjeta).not.toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith('transferencia');
  },
});

export const Keyboard = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const tarjeta = canvas.getByRole('radio', { name: 'Tarjeta' });
    tarjeta.focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('radio', { name: 'Transferencia' })).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith('transferencia');
    await userEvent.keyboard('{Escape}');
    await expect(canvas.getByRole('radio', { name: 'Transferencia' })).toBeChecked();
  },
});

export const WithDisabledOption = meta.story({
  name: 'Disabled option',
  args: {
    options: [
      { value: 'tarjeta', label: 'Tarjeta' },
      { value: 'transferencia', label: 'Transferencia', disabled: true },
      { value: 'efectivo', label: 'Efectivo' },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const skipped = canvas.getByRole('radio', { name: 'Transferencia' });
    await expect(skipped).toBeDisabled();
    canvas.getByRole('radio', { name: 'Tarjeta' }).focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('radio', { name: 'Efectivo' })).toBeChecked();
    await expect(skipped).not.toBeChecked();
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    label: 'Frecuencia',
    description: undefined,
    defaultValue: undefined,
    options: [
      { value: 'mes', label: 'Cada mes' },
      { value: 'ano', label: 'Cada año' },
    ],
    error: 'Elige cada cuánto quieres la factura.',
  },
  play: async ({ canvas }) => {
    const month = canvas.getByRole('radio', { name: 'Cada mes' });
    await expect(month).toBeInvalid();
    const alert = canvas.getByText('Elige cada cuánto quieres la factura.').parentElement!.querySelector('svg');
    await expect(alert?.querySelector('circle')).toBeTruthy();
    await expect(alert?.querySelectorAll('line')).toHaveLength(2);
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
    error: 'Esto no debe verse.',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radio', { name: 'Tarjeta' })).toBeDisabled();
    await expect(canvas.getByRole('group', { name: 'Forma de pago' })).toBeDisabled();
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
          <RadioGroup label="Forma de pago" options={PAYMENT} defaultValue="tarjeta" />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const scope of canvasElement.querySelectorAll('[data-stage]')) {
      const dot = scope.querySelector('input:checked')!.nextElementSibling!;
      const after = getComputedStyle(dot, '::after');
      await expect(parseColor(after.backgroundColor).slice(0, 3)).toEqual(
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
        event.currentTarget.dataset.value = String(data.get('pago') ?? '');
      }}
    >
      <RadioGroup label="Forma de pago" name="pago" options={PAYMENT} defaultValue="tarjeta" />
      <div>
        <Button type="submit">Guardar</Button>
      </div>
    </form>
  ),
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }));
    await expect(canvasElement.querySelector('form')).toHaveAttribute('data-value', 'tarjeta');
  },
});
