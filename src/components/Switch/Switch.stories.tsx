import type { CSSProperties } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { Switch } from './Switch';

const meta = preview.meta({
  title: 'Formularios/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    label: 'Notificaciones',
    description: 'El cambio se aplica al momento.',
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

function midY(element: Element) {
  const box = element.getBoundingClientRect();
  return box.top + box.height / 2;
}

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const sw = canvas.getByRole('switch', { name: 'Notificaciones' });
    const track = sw.firstElementChild!;
    const knob = track.firstElementChild!;
    const copy = sw.nextElementSibling!;
    const trackBox = track.getBoundingClientRect();
    const knobBox = knob.getBoundingClientRect();
    const top = Math.round(knobBox.top - trackBox.top);
    const bottom = Math.round(trackBox.bottom - knobBox.bottom);
    const right = Math.round(trackBox.right - knobBox.right);
    await expect(top).toBe(bottom);
    await expect(top).toBe(right);
    await expect(Math.round(midY(track))).toBe(Math.round(midY(copy)));
    await expect(Math.round(copy.getBoundingClientRect().left - trackBox.right)).toBe(12);
    await userEvent.click(canvas.getByText('Notificaciones'));
    await expect(sw).toHaveAttribute('aria-checked', 'false');
    await expect(args.onChange).toHaveBeenCalledWith(false);
    sw.focus();
    await userEvent.keyboard('{Enter}');
    await expect(sw).toHaveAttribute('aria-checked', 'true');
  },
});

export const Off = meta.story({
  args: {
    label: 'Modo oscuro de la vista',
    description: undefined,
    optional: true,
    optionalLabel: '(opcional)',
    defaultChecked: false,
  },
  play: async ({ canvas, userEvent }) => {
    const sw = canvas.getByRole('switch', { name: 'Modo oscuro de la vista (opcional)' });
    const track = sw.firstElementChild!;
    const knob = track.firstElementChild!;
    const trackBox = track.getBoundingClientRect();
    const knobBox = knob.getBoundingClientRect();
    await expect(Math.round(knobBox.top - trackBox.top)).toBe(Math.round(trackBox.bottom - knobBox.bottom));
    await expect(Math.round(knobBox.left - trackBox.left)).toBe(Math.round(knobBox.top - trackBox.top));
    sw.focus();
    await userEvent.keyboard(' ');
    await expect(sw).toHaveAttribute('aria-checked', 'true');
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    label: 'Notificaciones',
    description: undefined,
    defaultChecked: false,
    error: 'Activa las notificaciones para continuar.',
  },
  play: async ({ canvas }) => {
    const sw = canvas.getByRole('switch', { name: 'Notificaciones' });
    await expect(sw).toBeInvalid();
    const alert = canvas.getByText('Activa las notificaciones para continuar.').parentElement!.querySelector('svg');
    await expect(alert?.querySelectorAll('line')).toHaveLength(2);
  },
});

export const Disabled = meta.story({
  args: {
    label: 'Acceso de la organización',
    description: 'Lo define el plan. No se puede cambiar aquí.',
    defaultChecked: true,
    disabled: true,
    error: 'Esto no debe verse.',
  },
  play: async ({ canvas }) => {
    const sw = canvas.getByRole('switch', { name: 'Acceso de la organización' });
    await expect(sw).toBeDisabled();
    await expect(sw).toHaveAttribute('aria-checked', 'true');
    const track = sw.firstElementChild!;
    await expect(parseColor(getComputedStyle(track).backgroundColor).slice(0, 3)).not.toEqual(
      tokenColor(sw, '--color-action-primary').slice(0, 3),
    );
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
          <Switch label="Notificaciones" description="El cambio se aplica al momento." defaultChecked />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const scope of canvasElement.querySelectorAll('[data-stage]')) {
      const track = scope.querySelector('[role="switch"]')!.firstElementChild!;
      await expect(parseColor(getComputedStyle(track).backgroundColor).slice(0, 3)).toEqual(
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
        event.currentTarget.dataset.value = String(data.get('avisos') ?? '');
      }}
    >
      <Switch label="Notificaciones" name="avisos" value="si" defaultChecked />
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
