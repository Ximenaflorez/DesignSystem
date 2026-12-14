import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { VisuallyHidden } from './VisuallyHidden';

const meta = preview.meta({
  title: 'Contenido/VisuallyHidden',
  component: VisuallyHidden,
  tags: ['autodocs'],
  args: {
    children: 'Cerrar',
  },
});

export const Default = meta.story({
  render: (args) => (
    <p>
      El botón solo muestra la X. El lector oye <VisuallyHidden>{args.children}</VisuallyHidden>
      el nombre.
    </p>
  ),
  play: async ({ canvas }) => {
    const hidden = canvas.getByText('Cerrar');
    const box = hidden.getBoundingClientRect();
    await expect(box.width).toBeLessThanOrEqual(1);
    await expect(box.height).toBeLessThanOrEqual(1);
  },
});

export const InsideBadge = meta.story({
  name: 'Inside a badge',
  render: () => (
    <Badge tone="count">
      3<VisuallyHidden> facturas por revisar</VisuallyHidden>
    </Badge>
  ),
  play: async ({ canvas }) => {
    const hidden = canvas.getByText('facturas por revisar');
    const badge = hidden.parentElement!;
    await expect(badge).toHaveTextContent('3 facturas por revisar');
    await expect(hidden.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    await expect(Math.round(badge.getBoundingClientRect().height)).toBe(24);
    await expect(Math.round(badge.getBoundingClientRect().width)).toBe(24);
  },
});
