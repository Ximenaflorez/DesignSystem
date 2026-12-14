import type { CSSProperties } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { iconNames } from '../Icon';
import { TextField, type TextFieldSize } from './TextField';

const meta = preview.meta({
  title: 'Formularios/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: {
    label: 'Correo',
    description: 'Te enviaremos la factura a esta dirección.',
    type: 'email',
  },
  argTypes: {
    slotStart: { control: 'select', options: [undefined, ...iconNames] },
    slotEnd: { control: 'select', options: [undefined, ...iconNames] },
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

function luminance([r, g, b]: Rgba) {
  const [lr, lg, lb] = [r, g, b].map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

function contrast(a: Rgba, b: Rgba) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

function tokenColor(scope: Element, token: string): Rgba {
  const probe = document.createElement('span');
  probe.style.backgroundColor = `var(${token})`;
  scope.append(probe);
  const color = parseColor(getComputedStyle(probe).backgroundColor);
  probe.remove();
  return color;
}

function tokenPx(token: string) {
  const probe = document.createElement('div');
  probe.style.inlineSize = `var(${token})`;
  document.body.append(probe);
  const px = probe.getBoundingClientRect().width;
  probe.remove();
  return px;
}

const SURFACES = ['--color-surface', '--color-surface-raised', '--color-surface-muted'];

export const Default = meta.story({
  play: async ({ canvas, userEvent: ue }) => {
    const field = canvas.getByRole('textbox', { name: 'Correo' });
    await expect(field).toHaveAccessibleDescription(
      'Te enviaremos la factura a esta dirección.',
    );
    await expect(field).toBeRequired();
    await ue.click(canvas.getByText('Correo'));
    await expect(field).toHaveFocus();
    await ue.tab();
    await ue.tab({ shift: true });
    await expect(field).toHaveFocus();
  },
});

export const WithIcons = meta.story({
  name: 'With icons',
  args: {
    label: 'Buscar factura',
    description: 'Número, cliente o referencia.',
    type: 'text',
    placeholder: 'Número o cliente',
    slotStart: 'search',
    slotEnd: 'x',
  },
  play: async ({ canvas, userEvent: ue }) => {
    const field = canvas.getByRole('textbox', { name: 'Buscar factura' });
    const shell = field.parentElement;
    await expect(shell?.querySelectorAll('svg')).toHaveLength(2);
    await expect(getComputedStyle(field).borderBlockStartWidth).toBe('0px');
    await expect(parseFloat(getComputedStyle(shell!).paddingInlineStart)).toBe(
      tokenPx('--space-12'),
    );
    await expect(parseFloat(getComputedStyle(shell!).paddingInlineEnd)).toBe(tokenPx('--space-12'));
    await ue.click(canvas.getByText('Buscar factura'));
    await expect(field).toHaveFocus();
  },
});

export const IconsError = meta.story({
  name: 'Icons and error',
  args: {
    label: 'Correo',
    type: 'email',
    slotStart: 'mail',
    error: 'Escribe un correo con @, por ejemplo ana@correo.com.',
    defaultValue: 'ana.correo.com',
  },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Correo' });
    const shell = field.parentElement!;
    await expect(shell.querySelectorAll('svg')).toHaveLength(1);
    await expect(parseColor(getComputedStyle(shell).borderBlockStartColor)).toEqual(
      tokenColor(document.documentElement, '--color-danger'),
    );
    await expect(field).toHaveAttribute('aria-invalid', 'true');
  },
});

export const Optional = meta.story({
  args: {
    label: 'Teléfono',
    description: undefined,
    type: 'tel',
    optional: true,
    optionalLabel: '(opcional)',
  },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Teléfono (opcional)' });
    await expect(field).not.toBeRequired();
    await expect(field).not.toHaveAttribute('aria-required');
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    label: 'Correo',
    error: 'Escribe un correo con @, por ejemplo ana@correo.com.',
    defaultValue: 'ana.correo.com',
  },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Correo' });
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(
      'Te enviaremos la factura a esta dirección. Escribe un correo con @, por ejemplo ana@correo.com.',
    );
    await expect(
      canvas.getByText('Escribe un correo con @, por ejemplo ana@correo.com.'),
    ).toBeVisible();
    const border = getComputedStyle(field).borderBlockStartWidth;
    await expect(parseFloat(border)).toBe(tokenPx('--border-width'));
    await expect(parseColor(getComputedStyle(field).borderBlockStartColor)).toEqual(
      tokenColor(document.documentElement, '--color-danger'),
    );
  },
});

export const Sizes = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
      {(['sm', 'md', 'lg'] as TextFieldSize[]).map((size) => (
        <div
          key={size}
          style={{ display: 'flex', gap: 'var(--space-8)', alignItems: 'flex-end' }}
        >
          <div style={{ flex: 1 }}>
            <TextField label="Buscar factura" size={size} />
          </div>
          <Button size={size}>Buscar</Button>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const fields = canvas.getAllByRole('textbox', { name: 'Buscar factura' });
    const buttons = canvas.getAllByRole('button', { name: 'Buscar' });
    for (let i = 0; i < 3; i += 1) {
      await expect(fields[i].getBoundingClientRect().height).toBe(
        buttons[i].getBoundingClientRect().height,
      );
    }
  },
});

export const Themes = meta.story({
  render: (args) => (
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
          <TextField {...args} error="Escribe tu nombre para continuar." defaultValue="" />
        </div>
      ))}
    </div>
  ),
  args: {
    label: 'Nombre',
    description: 'Como aparece en la factura.',
    type: 'text',
  },
  play: async ({ canvasElement }) => {
    for (const scope of canvasElement.querySelectorAll('[data-stage]')) {
      const label = tokenColor(scope, '--color-text');
      const muted = tokenColor(scope, '--color-text-muted');
      const danger = tokenColor(scope, '--color-danger-text');
      const border = tokenColor(scope, '--color-border-control');
      const borderHover = tokenColor(scope, '--color-border-control-hover');
      const dangerBorder = tokenColor(scope, '--color-danger');
      const focus = tokenColor(scope, '--color-focus-ring');
      for (const surfaceToken of SURFACES) {
        const surface = tokenColor(scope, surfaceToken);
        await expect(contrast(label, surface)).toBeGreaterThanOrEqual(4.5);
        await expect(contrast(muted, surface)).toBeGreaterThanOrEqual(4.5);
        await expect(contrast(danger, surface)).toBeGreaterThanOrEqual(4.5);
        await expect(contrast(border, surface)).toBeGreaterThanOrEqual(3);
        await expect(contrast(borderHover, surface)).toBeGreaterThanOrEqual(3);
        await expect(contrast(dangerBorder, surface)).toBeGreaterThanOrEqual(3);
        await expect(contrast(focus, surface)).toBeGreaterThanOrEqual(3);
      }
      const raised = tokenColor(scope, '--color-surface-raised');
      await expect(contrast(border, raised)).toBeGreaterThanOrEqual(3);
      await expect(contrast(borderHover, raised)).toBeGreaterThanOrEqual(3);
      await expect(contrast(dangerBorder, raised)).toBeGreaterThanOrEqual(3);
    }
  },
});

export const Hover = meta.story({
  args: {
    label: 'Nombre',
    description: undefined,
    type: 'text',
    defaultValue: 'Ana Pérez',
  },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Nombre' });
    const sheet = [...document.styleSheets].flatMap((s) => {
      try {
        return [...s.cssRules];
      } catch {
        return [];
      }
    });
    const hoverRule = sheet.find(
      (rule): rule is CSSStyleRule =>
        rule instanceof CSSStyleRule &&
        rule.selectorText.includes(':hover') &&
        rule.style.borderColor.includes('border-control-hover'),
    );
    await expect(hoverRule).toBeTruthy();
    const rest = getComputedStyle(field).borderBlockStartWidth;
    field.style.borderColor = 'var(--color-border-control-hover)';
    await expect(getComputedStyle(field).borderBlockStartWidth).toBe(rest);
  },
});

export const Disabled = meta.story({
  args: {
    label: 'Correo de la cuenta',
    description: 'El correo de la cuenta lo cambia quien la administra.',
    disabled: true,
    defaultValue: 'ana@correo.com',
    error: 'Este error no debe verse.',
  },
  play: async ({ canvas, userEvent: ue }) => {
    const field = canvas.getByRole('textbox', { name: 'Correo de la cuenta' });
    await expect(field).toBeDisabled();
    await expect(canvas.queryByText('Este error no debe verse.')).toBeNull();
    await ue.tab();
    await expect(field).not.toHaveFocus();
  },
});

export const ReadOnly = meta.story({
  name: 'Read only',
  args: {
    label: 'Número de cliente',
    description: undefined,
    type: 'text',
    readOnly: true,
    defaultValue: 'CL-20481',
  },
  play: async ({ canvas, userEvent: ue }) => {
    const field = canvas.getByRole('textbox', { name: 'Número de cliente' });
    await expect(field).toHaveAttribute('readOnly');
    await ue.click(field);
    await expect(field).toHaveFocus();
  },
});

export const InForm = meta.story({
  name: 'In form',
  render: () => (
    <form
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-24)',
        maxInlineSize: '26rem',
      }}
      onSubmit={(event) => {
        event.preventDefault();
        fn()(new FormData(event.currentTarget));
      }}
    >
      <TextField label="Nombre" name="nombre" autoComplete="name" />
      <TextField
        label="Correo"
        name="correo"
        type="email"
        description="Te enviaremos la factura a esta dirección."
        autoComplete="email"
      />
      <TextField
        label="Teléfono"
        name="telefono"
        type="tel"
        optional
        optionalLabel="(opcional)"
        autoComplete="tel"
      />
      <div>
        <Button type="submit">Guardar</Button>
      </div>
    </form>
  ),
});

export const RightToLeft = meta.story({
  name: 'Right to left',
  decorators: [
    (Story) => (
      <div dir="rtl" lang="ar">
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'البريد الإلكتروني',
    description: 'سنرسل الفاتورة إلى هذا العنوان.',
    error: 'اكتب بريدًا إلكترونيًا يحتوي على @.',
    type: 'email',
  },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox');
    await expect(getComputedStyle(field).textAlign).toBe('start');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
  },
});
