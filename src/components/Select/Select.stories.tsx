import type { CSSProperties } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { Select, type SelectOption, type SelectSize } from './Select';

const COUNTRIES: SelectOption[] = [
  { value: 'co', label: 'Colombia' },
  { value: 'mx', label: 'México' },
  { value: 'es', label: 'España' },
];

const meta = preview.meta({
  title: 'Formularios/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    label: 'País',
    description: 'Elige el país de facturación.',
    options: COUNTRIES,
    defaultValue: 'co',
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

function listbox(root: ParentNode) {
  const list = root.querySelector<HTMLElement>('[role="listbox"]');
  if (!list) throw new Error('La lista no está en la página');
  return list;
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
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const trigger = canvas.getByRole('combobox', { name: 'País' });
    await userEvent.click(trigger);
    const doc = canvasElement.ownerDocument;
    const list = listbox(doc);
    const triggerBox = trigger.getBoundingClientRect();
    const listBox = list.getBoundingClientRect();
    await expect(Math.round(listBox.width)).toBe(Math.round(triggerBox.width));
    await expect(Math.round(listBox.left)).toBe(Math.round(triggerBox.left));
    await expect(getComputedStyle(trigger).outlineStyle).toBe('none');
    await expect(getComputedStyle(trigger).borderBottomLeftRadius).toBe('0px');
    const chevron = trigger.querySelector('svg');
    await expect(chevron).toBeTruthy();
    await expect(getComputedStyle(chevron!).transform).not.toBe('none');
    const selected = list.querySelector<HTMLElement>('[role="option"][aria-selected="true"]');
    await expect(selected).toBeTruthy();
    await expect(parseColor(getComputedStyle(selected!).backgroundColor).slice(0, 3)).toEqual(
      tokenColor(document.documentElement, '--color-action-primary').slice(0, 3),
    );
    await expect(list.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      Math.round(triggerBox.bottom) - 2,
    );
    await userEvent.click(list.querySelector<HTMLElement>('[role="option"]:not([aria-selected="true"])')!);
    await expect(doc.querySelector('[role="listbox"]')).toBeNull();
    await expect(args.onChange).toHaveBeenCalledWith('mx');
    await expect(trigger).toHaveTextContent('México');
  },
});

export const Placeholder = meta.story({
  args: {
    defaultValue: undefined,
    placeholder: 'Elige un país',
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'País' });
    await expect(trigger).toHaveTextContent('Elige un país');
    await userEvent.click(trigger);
    const option = [...listbox(canvasElement.ownerDocument).querySelectorAll<HTMLElement>('[role="option"]')].find(
      (item) => item.textContent === 'España',
    );
    await userEvent.click(option!);
    await expect(trigger).toHaveTextContent('España');
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    defaultValue: '',
    placeholder: 'Elige un país',
    error: 'Elige un país de la lista.',
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'País' });
    await expect(trigger).toHaveAttribute('aria-invalid', 'true');
    await expect(trigger).toHaveAccessibleDescription(
      'Elige el país de facturación. Elige un país de la lista.',
    );
    await expect(parseColor(getComputedStyle(trigger).borderBlockStartColor).slice(0, 3)).toEqual(
      tokenColor(document.documentElement, '--color-danger').slice(0, 3),
    );
  },
});

export const Disabled = meta.story({
  args: {
    disabled: true,
    error: 'Este error no debe verse.',
  },
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole('combobox', { name: 'País' });
    await expect(trigger).toBeDisabled();
    await expect(canvas.queryByText('Este error no debe verse.')).toBeNull();
    await expect(canvasElement.ownerDocument.querySelector('[role="listbox"]')).toBeNull();
  },
});

export const Sizes = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}>
      {(['sm', 'md', 'lg'] as SelectSize[]).map((size) => (
        <Select key={size} label="País" size={size} options={COUNTRIES} defaultValue="co" />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const triggers = canvas.getAllByRole('combobox', { name: 'País' });
    await expect(triggers[0].getBoundingClientRect().height).toBe(32);
    await expect(triggers[1].getBoundingClientRect().height).toBe(40);
    await expect(triggers[2].getBoundingClientRect().height).toBe(48);
  },
});

export const WithIcon = meta.story({
  name: 'With icon',
  args: {
    slotStart: 'search',
    label: 'País de búsqueda',
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'País de búsqueda' });
    await expect(trigger.querySelectorAll('svg')).toHaveLength(2);
  },
});

export const Keyboard = meta.story({
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const trigger = canvas.getByRole('combobox', { name: 'País' });
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(listbox(canvasElement.ownerDocument)).toBeVisible();
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('{Enter}');
    await expect(canvasElement.ownerDocument.querySelector('[role="listbox"]')).toBeNull();
    await expect(args.onChange).toHaveBeenCalledWith('mx');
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
          <Select
            label="País"
            description="Elige el país de facturación."
            options={COUNTRIES}
            defaultValue="co"
          />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    for (const scope of canvasElement.querySelectorAll('[data-stage]')) {
      const trigger = scope.querySelector('button');
      await expect(trigger).toBeTruthy();
      await userEvent.click(trigger!);
      const option = canvasElement.ownerDocument.querySelector<HTMLElement>(
        '[role="listbox"] [aria-selected="true"]',
      );
      await expect(option).toBeTruthy();
      await expect(parseColor(getComputedStyle(option!).backgroundColor).slice(0, 3)).toEqual(
        tokenColor(scope, '--color-action-primary').slice(0, 3),
      );
      await userEvent.keyboard('{Escape}');
    }
  },
});

export const InForm = meta.story({
  name: 'In form',
  render: () => (
    <form
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)', maxInlineSize: '26rem' }}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        event.currentTarget.dataset.value = String(data.get('pais'));
      }}
    >
      <Select label="País" name="pais" options={COUNTRIES} defaultValue="co" />
      <div>
        <Button type="submit">Guardar</Button>
      </div>
    </form>
  ),
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }));
    await expect(canvasElement.querySelector('form')).toHaveAttribute('data-value', 'co');
  },
});
