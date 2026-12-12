import type { CSSProperties, MouseEvent } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Link } from './Link';

const meta = preview.meta({
  title: 'Acciones/Link',
  component: Link,
  tags: ['autodocs'],
  args: { href: '#detalles', children: 'Ver la factura' },
  decorators: [
    (Story) => (
      <div
        style={{
          fontFamily: 'var(--font-reading)',
          fontSize: 'var(--font-size-body)',
          lineHeight: 'var(--line-height-body)',
          color: 'var(--color-text)',
        }}
      >
        <Story />
      </div>
    ),
  ],
});

const STAGES = [
  { theme: 'light', product: 'b2b' },
  { theme: 'light', product: 'b2c' },
  { theme: 'dark', product: 'b2b' },
  { theme: 'dark', product: 'b2c' },
] as const;

const paragraph: CSSProperties = {
  margin: 0,
  maxInlineSize: '40rem',
  fontFamily: 'var(--font-reading)',
  fontSize: 'var(--font-size-body)',
  lineHeight: 'var(--line-height-body)',
  color: 'var(--color-text)',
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

const SURFACES = ['--color-surface', '--color-surface-raised', '--color-surface-muted'];

export const Default = meta.story({
  args: { onClick: fn((event: MouseEvent<HTMLAnchorElement>) => event.preventDefault()) },
  play: async ({ canvas, userEvent, args }) => {
    const link = canvas.getByRole('link', { name: 'Ver la factura' });
    await expect(link).toHaveAttribute('href', '#detalles');
    await expect(link).not.toHaveAttribute('target');

    const style = getComputedStyle(link);
    await expect(style.textDecorationLine).toBe('underline');
    await expect(parseFloat(style.textDecorationThickness)).toBe(tokenPx('--underline-width'));
    await expect(parseColor(style.color)).toEqual(tokenColor(document.documentElement, '--color-link'));

    await userEvent.tab();
    await expect(link).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(link);
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
});

export const InParagraph = meta.story({
  name: 'In paragraph',
  render: (args) => (
    <p style={paragraph}>
      Tu pago de diciembre ya está registrado. <Link {...args} /> o revisa los movimientos del mes.
    </p>
  ),
  play: async ({ canvas, canvasElement }) => {
    const link = canvas.getByRole('link', { name: 'Ver la factura' });
    const own = getComputedStyle(link);
    const parent = getComputedStyle(canvasElement.querySelector('p')!);
    for (const property of ['fontSize', 'fontWeight', 'fontFamily', 'lineHeight'] as const) {
      await expect(own[property]).toBe(parent[property]);
    }
    await expect(own.marginInlineStart).toBe('0px');
    await expect(own.paddingInlineStart).toBe('0px');
  },
});

export const Themes = meta.story({
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
      {STAGES.map(({ theme, product }) => (
        <div key={`${theme}-${product}`} data-theme={theme} data-product={product} data-stage style={stage}>
          <span style={caption}>
            {theme === 'dark' ? 'Dark' : 'Light'} · {product.toUpperCase()}
          </span>
          <p style={paragraph}>
            Tu pago de diciembre ya está registrado. <Link {...args} /> o revisa los movimientos del mes.
          </p>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const stages = canvasElement.querySelectorAll('[data-stage]');
    await expect(stages).toHaveLength(STAGES.length);
    for (const scope of stages) {
      for (const surfaceToken of SURFACES) {
        const surface = tokenColor(scope, surfaceToken);
        await expect(contrast(tokenColor(scope, '--color-link'), surface)).toBeGreaterThanOrEqual(4.5);
        await expect(contrast(tokenColor(scope, '--color-focus-ring'), surface)).toBeGreaterThanOrEqual(3);
      }
      const link = scope.querySelector('a')!;
      await expect(parseColor(getComputedStyle(link).color)).toEqual(tokenColor(scope, '--color-link'));
    }
  },
});

export const Hover = meta.story({
  render: (args) => (
    <p style={paragraph}>
      Tu pago de diciembre ya está registrado. <Link {...args} /> o revisa los movimientos del mes.
    </p>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Ver la factura' });
    const before = link.getBoundingClientRect();

    // Un evento sintético no activa :hover; se lee la regla y se aplica su valor.
    const linkClass = link.classList[0];
    const hoverRule = [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules])
      .filter((rule): rule is CSSStyleRule => rule instanceof CSSStyleRule)
      .find((rule) => rule.selectorText.includes(`.${linkClass}:hover`))!;
    await expect(hoverRule.selectorText).toContain(`.${linkClass}:active`);
    await expect(hoverRule.style.color).toBe('');

    link.style.textDecorationThickness = hoverRule.style.textDecorationThickness;
    await expect(parseFloat(getComputedStyle(link).textDecorationThickness)).toBe(
      tokenPx('--underline-width-hover'),
    );
    const after = link.getBoundingClientRect();
    link.style.textDecorationThickness = '';
    await expect([after.x, after.y, after.width, after.height]).toEqual([
      before.x,
      before.y,
      before.width,
      before.height,
    ]);
  },
});

export const External = meta.story({
  args: {
    href: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
    children: 'Leer la guía de accesibilidad',
    external: true,
    newTabLabel: 'se abre en una pestaña nueva',
  },
  render: (args) => (
    <p style={paragraph}>
      Antes de publicar, <Link {...args} />.
    </p>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', {
      name: 'Leer la guía de accesibilidad se abre en una pestaña nueva',
    });
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    const icon = canvas.getByRole('img', { name: 'se abre en una pestaña nueva' });
    await expect(getComputedStyle(icon).stroke).toBe(getComputedStyle(link).color);
  },
});

export const LongText = meta.story({
  name: 'Long text',
  args: {
    href: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
    children: 'lee la guía completa de accesibilidad del equipo',
    external: true,
    newTabLabel: 'se abre en una pestaña nueva',
  },
  render: (args) => (
    <p style={{ ...paragraph, maxInlineSize: 'var(--size-128)' }}>
      Para conocer los requisitos, <Link {...args} /> antes de enviar.
    </p>
  ),
  play: async ({ canvas }) => {
    const icon = canvas.getByRole('img', { name: 'se abre en una pestaña nueva' });
    const word = icon.parentElement!;
    const range = document.createRange();
    range.selectNodeContents(word.firstChild!);
    const wordBox = range.getBoundingClientRect();
    const iconBox = icon.getBoundingClientRect();
    await expect(Math.abs(iconBox.top + iconBox.height / 2 - (wordBox.top + wordBox.height / 2))).toBeLessThan(
      wordBox.height / 2,
    );
  },
});

export const RightToLeft = meta.story({
  args: {
    href: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
    children: 'اقرأ دليل الوصول',
    external: true,
    newTabLabel: 'يفتح في علامة تبويب جديدة',
  },
  render: (args) => (
    <p dir="rtl" lang="ar" style={paragraph}>
      قبل النشر، <Link {...args} />.
    </p>
  ),
  play: async ({ canvas }) => {
    const icon = canvas.getByRole('img', { name: 'يفتح في علامة تبويب جديدة' });
    const word = icon.parentElement!;
    const range = document.createRange();
    range.selectNodeContents(word.firstChild!);
    await expect(icon.getBoundingClientRect().right).toBeLessThanOrEqual(range.getBoundingClientRect().left + 1);
    await expect(getComputedStyle(icon).transform).not.toBe('none');
  },
});
