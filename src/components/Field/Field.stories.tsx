import type { CSSProperties } from 'react';
import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Field, type FieldSize } from './Field';

const meta = preview.meta({
  title: 'Formularios/Field',
  component: Field,
  tags: ['autodocs'],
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
  render: () => (
    <Field label="Notas" description="Algo que debemos recordar en la factura.">
      <textarea rows={3} defaultValue="Enviar el viernes." />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('textbox', { name: 'Notas' });
    await expect(control).toHaveValue('Enviar el viernes.');
    await userEvent.click(canvas.getByText('Notas'));
    await expect(control).toHaveFocus();
  },
});

export const WithIcons = meta.story({
  name: 'With icons',
  render: () => (
    <Field label="Correo" description="Te enviaremos la factura a esta dirección." slotStart="mail">
      <input type="email" defaultValue="ana@correo.com" />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('textbox', { name: 'Correo' });
    await expect(control.parentElement?.querySelectorAll('svg')).toHaveLength(1);
    await expect(getComputedStyle(control).paddingInlineStart).toBe('0px');
    await userEvent.click(canvas.getByText('Correo'));
    await expect(control).toHaveFocus();
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  render: () => (
    <Field
      label="Notas"
      description="Algo que debemos recordar en la factura."
      error="Escribe la nota para continuar."
    >
      <textarea rows={3} defaultValue="" />
    </Field>
  ),
  play: async ({ canvas }) => {
    const control = canvas.getByRole('textbox', { name: 'Notas' });
    await expect(control).toHaveAttribute('aria-invalid', 'true');
    await expect(control).toHaveAccessibleDescription(
      'Algo que debemos recordar en la factura. Escribe la nota para continuar.',
    );
  },
});

export const Sizes = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
      {(['sm', 'md', 'lg'] as FieldSize[]).map((size) => (
        <Field key={size} label="Referencia" size={size}>
          <input defaultValue="FAC-204" />
        </Field>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const controls = canvas.getAllByRole('textbox', { name: 'Referencia' });
    await expect(controls[0].getBoundingClientRect().height).toBe(32);
    await expect(controls[1].getBoundingClientRect().height).toBe(40);
    await expect(controls[2].getBoundingClientRect().height).toBe(48);
  },
});

export const Themes = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
      {STAGES.map(({ theme, product }) => (
        <div
          key={`${theme}-${product}`}
          data-theme={theme}
          data-product={product}
          data-stage
          style={stage}
        >
          <span style={caption}>
            {theme === 'dark' ? 'Dark' : 'Light'} · {product.toUpperCase()}
          </span>
          <Field label="Referencia" description="El número que va en la factura.">
            <input defaultValue="FAC-204" />
          </Field>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const scope of canvasElement.querySelectorAll('[data-stage]')) {
      const control = scope.querySelector('input');
      await expect(control).toBeTruthy();
      const border = parseColor(getComputedStyle(control!).borderBlockStartColor);
      const token = tokenColor(scope, '--color-border-control');
      await expect(border.slice(0, 3)).toEqual(token.slice(0, 3));
    }
  },
});
