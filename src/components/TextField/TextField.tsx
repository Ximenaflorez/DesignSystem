import type { ComponentPropsWithRef } from 'react';
import { Field, type FieldSize } from '../Field';
import type { IconName } from '../Icon';

export type TextFieldSize = FieldSize;
export type TextFieldType = 'text' | 'email' | 'tel' | 'url';

type OptionalProps =
  | {
      optional?: false;
      optionalLabel?: never;
    }
  | {
      /** El campo no es obligatorio. Muestra `optionalLabel` junto a la etiqueta. */
      optional: true;
      /** Texto de la marca, por ejemplo "(opcional)". Obligatorio con `optional`. */
      optionalLabel: string;
    };

export type TextFieldProps = Omit<
  ComponentPropsWithRef<'input'>,
  'children' | 'type' | 'disabled' | 'readOnly' | 'size'
> &
  OptionalProps & {
    /** Etiqueta visible y nombre accesible. */
    label: string;
    /** Ayuda entre la etiqueta y el campo. */
    description?: string;
    /** Mensaje de error debajo del campo. */
    error?: string;
    /** Campo no editable. */
    disabled?: boolean;
    /** Altura mínima de 32, 40 o 48 px. */
    size?: TextFieldSize;
    /** Tipo de dato; cambia el teclado en el teléfono. */
    type?: TextFieldType;
    /** Se puede enfocar y copiar; no se puede cambiar. */
    readOnly?: boolean;
    /** Icono decorativo al inicio. Si no se pasa, no se muestra. */
    slotStart?: IconName;
    /** Icono decorativo al fin. Si no se pasa, no se muestra. */
    slotEnd?: IconName;
  };

/**
 * Campo de texto de una línea con etiqueta, ayuda y error. Para una acción en
 * la vista actual usa Button; para ir a otra página, Link.
 */
export function TextField({
  label,
  description,
  error,
  optional = false,
  optionalLabel,
  disabled = false,
  size = 'md',
  type = 'text',
  readOnly = false,
  slotStart,
  slotEnd,
  className,
  ...rest
}: TextFieldProps) {
  return (
    <Field
      label={label}
      description={description}
      error={error}
      disabled={disabled}
      size={size}
      slotStart={slotStart}
      slotEnd={slotEnd}
      {...(optional
        ? { optional: true as const, optionalLabel: optionalLabel as string }
        : { optional: false as const })}
    >
      <input
        {...rest}
        type={type}
        readOnly={readOnly || undefined}
        className={className}
      />
    </Field>
  );
}
