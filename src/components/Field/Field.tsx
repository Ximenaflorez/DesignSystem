import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  type ReactElement,
} from 'react';
import { Icon, type IconName } from '../Icon';
import controlStyles from './control.module.css';
import styles from './Field.module.css';

export type FieldSize = 'sm' | 'md' | 'lg';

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
  type?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'aria-invalid'?: boolean | 'true' | 'false';
  'aria-required'?: boolean | 'true' | 'false';
  'aria-describedby'?: string;
};

const NON_CHROME_INPUT_TYPES = new Set([
  'checkbox',
  'radio',
  'range',
  'file',
  'hidden',
  'button',
  'submit',
  'reset',
  'image',
  'color',
]);

/** Controles nativos que comparten la superficie visual de TextField. */
function needsControlChrome(type: unknown, props: ControlProps): boolean {
  if (type === 'select' || type === 'textarea') return true;
  if (type === 'input') {
    return !NON_CHROME_INPUT_TYPES.has(props.type ?? 'text');
  }
  return false;
}

export type FieldProps = OptionalProps & {
  /** Etiqueta visible y nombre accesible del control. */
  label: string;
  /** Ayuda entre la etiqueta y el control. */
  description?: string;
  /** Mensaje de error debajo del control. Si existe, el control queda inválido. */
  error?: string;
  /** Pasa el estado al control y oculta el error. */
  disabled?: boolean;
  /** Altura del control cuando usa la superficie compartida (input, select, textarea). */
  size?: FieldSize;
  /** Icono decorativo al inicio del control. Si no se pasa, no se muestra. */
  slotStart?: IconName;
  /** Icono decorativo al fin del control. Si no se pasa, no se muestra. */
  slotEnd?: IconName;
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
  size = 'md',
  slotStart,
  slotEnd,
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

  const chrome = needsControlChrome(child.type, child.props);
  const withSlots = chrome && Boolean(slotStart || slotEnd);
  const iconSize = size === 'sm' ? 'sm' : 'md';

  const control = cloneElement(child, {
    id: controlId,
    disabled: disabled || undefined,
    required: optional ? undefined : true,
    'aria-required': optional ? undefined : true,
    'aria-invalid': showError || undefined,
    'aria-describedby': describedBy,
    className: [
      !withSlots && styles.control,
      chrome && !withSlots && controlStyles.surface,
      chrome && !withSlots && size !== 'md' && controlStyles[size],
      withSlots && controlStyles.plain,
      child.props.className,
    ]
      .filter(Boolean)
      .join(' '),
  });

  const controlRow = withSlots ? (
    <div
      className={[
        styles.control,
        controlStyles.shell,
        size !== 'md' && controlStyles[size],
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {slotStart ? <Icon name={slotStart} size={iconSize} className={controlStyles.slot} /> : null}
      {control}
      {slotEnd ? <Icon name={slotEnd} size={iconSize} className={controlStyles.slot} /> : null}
    </div>
  ) : (
    control
  );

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
      {controlRow}
      {showError ? (
        <span className={styles.error} id={errorId}>
          <Icon name="circle-alert" size="sm" className={styles.icon} />
          {error}
        </span>
      ) : null}
    </div>
  );
}
