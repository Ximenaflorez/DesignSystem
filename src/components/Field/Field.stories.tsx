import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Field } from './Field';

const meta = preview.meta({
  title: 'Formularios/Field',
  component: Field,
  tags: ['autodocs'],
});

export const WithSelect = meta.story({
  name: 'With select',
  render: () => (
    <Field
      label="País"
      description="Elige el país de facturación."
      error="Elige un país de la lista."
    >
      <select defaultValue="">
        <option value="" disabled>
          Elige un país
        </option>
        <option value="co">Colombia</option>
        <option value="mx">México</option>
        <option value="es">España</option>
      </select>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('combobox', { name: 'País' });
    await expect(control).toHaveAttribute('aria-invalid', 'true');
    await expect(control).toHaveAccessibleDescription(
      'Elige el país de facturación. Elige un país de la lista.',
    );
    await userEvent.click(canvas.getByText('País'));
    await expect(control).toHaveFocus();
  },
});
