import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  type ReactElement,
} from 'react';
import { Icon } from '../Icon';
import styles from './Field.module.css';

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

type ControlProps = {
  id?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'aria-invalid'?: boolean | 'true' | 'false';
  'aria-required'?: boolean | 'true' | 'false';
  'aria-describedby'?: string;
};

export type FieldProps = OptionalProps & {
  /** Etiqueta visible y nombre accesible del control. */
  label: string;
  /** Ayuda entre la etiqueta y el control. */
  description?: string;
  /** Mensaje de error debajo del control. Si existe, el control queda inválido. */
  error?: string;
  /** Pasa el estado al control y oculta el error. */
  disabled?: boolean;
  /** Un solo control: input, select u otro. */
  children: ReactElement<ControlProps>;
  className?: string;
};

/**
 * Pone alrededor de un control la etiqueta, la ayuda y el error, y los conecta
 * con el lector de pantalla sin que quien lo usa escriba ids.
 */
export function Field({
  label,
  description,
  error,
  optional = false,
  optionalLabel,
  disabled = false,
  children,
  className,
}: FieldProps) {
  const baseId = useId();
  const controlId = `${baseId}-control`;
  const descriptionId = description ? `${baseId}-description` : undefined;
  const showError = Boolean(error) && !disabled;
  const errorId = showError ? `${baseId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  const child = Children.only(children);
  if (!isValidElement<ControlProps>(child)) {
    throw new Error('Field espera un único control como children');
  }

  const control = cloneElement(child, {
    id: controlId,
    disabled: disabled || undefined,
    required: optional ? undefined : true,
    'aria-required': optional ? undefined : true,
    'aria-invalid': showError || undefined,
    'aria-describedby': describedBy,
    className: [styles.control, child.props.className].filter(Boolean).join(' '),
  });

  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      <label className={styles.label} htmlFor={controlId}>
        {label}
        {optional ? (
          <>
            {' '}
            <span className={styles.optional}>{optionalLabel}</span>
          </>
        ) : null}
      </label>
      {description ? (
        <span className={styles.description} id={descriptionId}>
          {description}
        </span>
      ) : null}
      {control}
      {showError ? (
        <span className={styles.error} id={errorId}>
          <Icon name="circle-alert" size="sm" className={styles.icon} />
          {error}
        </span>
      ) : null}
    </div>
  );
}
