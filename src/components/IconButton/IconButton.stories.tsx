import { useState, type CSSProperties, type ReactNode } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { iconNames } from '../Icon';
import { IconButton, type IconButtonProps, type IconButtonSize, type IconButtonVariant } from './IconButton';

const meta = preview.meta({
  title: 'Acciones/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  args: { icon: 'x', label: 'Cerrar', onClick: fn() },
  argTypes: {
    icon: { control: 'select', options: iconNames },
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
});

const VARIANTS: { variant: IconButtonVariant; icon: IconButtonProps['icon']; label: string }[] = [
  { variant: 'tertiary', icon: 'pencil', label: 'Editar proyecto' },
  { variant: 'secondary', icon: 'ellipsis-vertical', label: 'Abrir opciones' },
  { variant: 'primary', icon: 'plus', label: 'Crear proyecto' },
  { variant: 'danger', icon: 'trash-2', label: 'Eliminar fila' },
];

const SIZES: IconButtonSize[] = ['sm', 'md', 'lg'];

const STAGES = [
  { theme: 'light', product: 'b2b' },
  { theme: 'light', product: 'b2c' },
  { theme: 'dark', product: 'b2b' },
  { theme: 'dark', product: 'b2c' },
] as const;

const cluster: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--space-12)',
};

const stage: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-12)',
  inlineSize: 'max-content',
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

const note: CSSProperties = {
  margin: 0,
  fontFamily: 'var(--font-reading)',
  fontSize: 'var(--font-size-body-sm)',
  lineHeight: 'var(--line-height-body-sm)',
  color: 'var(--color-text-muted)',
};

const panelHeader: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 'var(--space-24)',
  inlineSize: 'max-content',
  paddingBlock: 'var(--space-8)',
  paddingInline: 'var(--space-16)',
  borderRadius: 'var(--radius-container)',
  border: 'var(--border-width) solid var(--color-border)',
  background: 'var(--color-surface-raised)',
  color: 'var(--color-text)',
  fontFamily: 'var(--font-reading)',
  fontWeight: 'var(--font-weight-semibold)',
};

function Stack({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>{children}</div>;
}

function tokenPx(token: string) {
  const probe = document.createElement('div');
  probe.style.inlineSize = `var(${token})`;
  document.body.append(probe);
  const px = probe.getBoundingClientRect().width;
  probe.remove();
  return px;
}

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

function over(top: Rgba, bottom: Rgba): Rgba {
  const [r, g, b, a] = top;
  return [r * a + bottom[0] * (1 - a), g * a + bottom[1] * (1 - a), b * a + bottom[2] * (1 - a), 1];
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

/** Lee el color de un token dentro de `scope`, para que responda a su tema y producto. */
function tokenColor(scope: Element, token: string): Rgba {
  const probe = document.createElement('span');
  probe.style.backgroundColor = `var(${token})`;
  scope.append(probe);
  const color = parseColor(getComputedStyle(probe).backgroundColor);
  probe.remove();
  return color;
}

const ICON_PAIRS: { icon: string[]; fill: (string | null)[] }[] = [
  {
    icon: ['--color-text-on-action', '--color-text-on-action-hover', '--color-text-on-action-active'],
    fill: ['--color-action-primary', '--color-action-primary-hover', '--color-action-primary-active'],
  },
  {
    icon: ['--color-text-on-danger', '--color-text-on-danger-hover', '--color-text-on-danger-active'],
    fill: ['--color-danger', '--color-danger-hover', '--color-danger-active'],
  },
  {
    icon: ['--color-text', '--color-text', '--color-text'],
    fill: [null, '--color-action-subtle-hover', '--color-action-subtle-active'],
  },
  {
    icon: ['--color-action-tertiary-text', '--color-action-tertiary-text', '--color-action-tertiary-text'],
    fill: [null, '--color-action-subtle-hover', '--color-action-subtle-active'],
  },
];

const SURFACES = ['--color-surface', '--color-surface-raised', '--color-surface-muted'];

export const Default = meta.story({
  render: (args) => (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.dataset.submitted = 'true';
      }}
    >
      <IconButton {...args} />
    </form>
  ),
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Cerrar' });
    await expect(button).toHaveAttribute('type', 'button');
    await expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    await expect(parseColor(getComputedStyle(button).color)).toEqual(
      tokenColor(document.documentElement, '--color-action-tertiary-text'),
    );

    await userEvent.click(button);
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(3);
    await expect(canvasElement.querySelector('form')).not.toHaveAttribute('data-submitted');

    button.blur();
    await userEvent.tab();
    await expect(button).toHaveFocus();
  },
});

export const Variants = meta.story({
  render: (args) => (
    <div style={cluster}>
      {VARIANTS.map(({ variant, icon, label }) => (
        <IconButton key={variant} {...args} variant={variant} icon={icon} label={label} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const style = (name: string) => getComputedStyle(canvas.getByRole('button', { name }));
    const root = document.documentElement;
    await expect(parseColor(style('Crear proyecto').backgroundColor)).toEqual(
      tokenColor(root, '--color-action-primary'),
    );
    await expect(parseColor(style('Eliminar fila').backgroundColor)).toEqual(tokenColor(root, '--color-danger'));
    await expect(parseColor(style('Abrir opciones').borderTopColor)).toEqual(
      tokenColor(root, '--color-border-control'),
    );
    await expect(parseColor(style('Editar proyecto').color)).toEqual(
      tokenColor(root, '--color-action-tertiary-text'),
    );
    for (const { label } of VARIANTS) {
      const button = canvas.getByRole('button', { name: label });
      await expect(getComputedStyle(button.querySelector('svg')!).stroke).toBe(getComputedStyle(button).color);
    }
  },
});

export const Themes = meta.story({
  render: (args) => (
    <Stack>
      {STAGES.map(({ theme, product }) => (
        <div key={`${theme}-${product}`} data-theme={theme} data-product={product} data-stage style={stage}>
          <span style={caption}>
            {theme === 'dark' ? 'Dark' : 'Light'} · {product.toUpperCase()}
          </span>
          <div style={cluster}>
            {VARIANTS.map(({ variant, icon, label }) => (
              <IconButton key={variant} {...args} variant={variant} icon={icon} label={label} />
            ))}
          </div>
        </div>
      ))}
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const stages = canvasElement.querySelectorAll('[data-stage]');
    await expect(stages).toHaveLength(STAGES.length);
    for (const scope of stages) {
      for (const surfaceToken of SURFACES) {
        const surface = tokenColor(scope, surfaceToken);
        for (const { icon, fill } of ICON_PAIRS) {
          for (let state = 0; state < icon.length; state++) {
            const fillToken = fill[state];
            const background = fillToken ? over(tokenColor(scope, fillToken), surface) : surface;
            await expect(contrast(tokenColor(scope, icon[state]), background)).toBeGreaterThanOrEqual(3);
          }
        }
        for (const token of ['--color-border-control', '--color-focus-ring', '--color-focus-ring-danger']) {
          await expect(contrast(tokenColor(scope, token), surface)).toBeGreaterThanOrEqual(3);
        }
      }
    }
  },
});

export const Sizes = meta.story({
  args: { icon: 'download', label: 'Descargar', variant: 'secondary' },
  render: (args) => (
    <div style={cluster}>
      {SIZES.map((size) => (
        <div key={size} style={cluster}>
          <IconButton {...args} size={size} data-size={size} />
          <Button size={size} variant="secondary" slotStart="download" data-button-size={size}>
            Descargar
          </Button>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const expected = {
      sm: ['--size-32', '--icon-size-sm'],
      md: ['--size-40', '--icon-size-md'],
      lg: ['--size-48', '--icon-size-lg'],
    };
    for (const size of SIZES) {
      const button = canvasElement.querySelector<HTMLElement>(`[data-size="${size}"]`)!;
      const [side, iconSide] = expected[size];
      const box = button.getBoundingClientRect();
      await expect(box.width).toBe(tokenPx(side));
      await expect(box.height).toBe(tokenPx(side));
      await expect(button.querySelector('svg')!.getBoundingClientRect().width).toBe(tokenPx(iconSide));
      const sibling = canvasElement.querySelector<HTMLElement>(`[data-button-size="${size}"]`)!;
      await expect(sibling.getBoundingClientRect().height).toBe(box.height);
    }
  },
});

export const RightToLeft = meta.story({
  args: { icon: 'arrow-left', label: 'Volver', variant: 'secondary' },
  render: (args) => (
    <div dir="rtl" style={cluster}>
      <IconButton {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Volver' });
    await expect(getComputedStyle(button.querySelector('svg')!).transform).not.toBe('none');
    await expect(button.getBoundingClientRect().width).toBe(button.getBoundingClientRect().height);
  },
});

function DownloadOnClick(props: IconButtonProps) {
  const [downloading, setDownloading] = useState(false);
  return (
    <IconButton
      {...props}
      loading={downloading}
      loadingLabel="Descargando"
      onClick={(event) => {
        props.onClick?.(event);
        setDownloading(true);
      }}
    />
  );
}

export const Loading = meta.story({
  args: { icon: 'download', label: 'Descargar', variant: 'secondary' },
  render: (args) => <DownloadOnClick {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Descargar' });
    const box = button.getBoundingClientRect();

    await userEvent.click(button);
    await expect(button).toHaveAccessibleName('Descargando');
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).not.toBeDisabled();
    await expect(button).toHaveFocus();
    await expect(button.getBoundingClientRect().width).toBe(box.width);
    await expect(button.getBoundingClientRect().height).toBe(box.height);

    await userEvent.click(button);
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

export const Disabled = meta.story({
  args: { disabled: true, icon: 'download', label: 'Descargar', variant: 'secondary' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
      <IconButton {...args} />
      <p style={note}>El informe estará listo al cerrar el mes.</p>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Descargar' });
    await expect(button).toBeDisabled();
    await userEvent.tab();
    await expect(button).not.toHaveFocus();
  },
});

export const InContext = meta.story({
  name: 'In context',
  render: (args) => (
    <Stack>
      <div style={panelHeader}>
        <span>Detalles del proyecto</span>
        <IconButton {...args} size="sm" />
      </div>
      <div role="group" aria-label="Acciones de la fila" style={{ ...cluster, gap: 'var(--space-4)' }}>
        <IconButton {...args} icon="pencil" label="Editar proyecto" />
        <IconButton {...args} icon="copy" label="Copiar enlace" />
        <IconButton {...args} icon="download" label="Descargar" />
        <IconButton {...args} icon="trash-2" label="Eliminar fila" variant="danger" />
      </div>
    </Stack>
  ),
  play: async ({ canvas }) => {
    const buttons = canvas.getAllByRole('button');
    await expect(buttons).toHaveLength(5);
    for (const button of buttons) {
      await expect(button.getAttribute('aria-label')?.trim()).toBeTruthy();
    }
  },
});
