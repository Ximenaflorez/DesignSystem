import { useId, useState } from 'react';
import { Icon } from '../Icon';
import styles from './Switch.module.css';

type OptionalProps =
  | {
      optional?: false;
      optionalLabel?: never;
    }
  | {
      /** El ajuste no es obligatorio. Muestra `optionalLabel` junto a la etiqueta. */
      optional: true;
      /** Texto de la marca, por ejemplo "(opcional)". Obligatorio con `optional`. */
      optionalLabel: string;
    };

export type SwitchProps = OptionalProps & {
  /** Etiqueta al lado de la pista. Es el nombre accesible. */
  label: string;
  /** Ayuda debajo de la etiqueta. */
  description?: string;
  /** Mensaje de error debajo de la fila. Si existe, el interruptor queda inválido. */
  error?: string;
  /** No se puede cambiar y oculta el error. */
  disabled?: boolean;
  /** Encendido, si quien lo usa controla el valor. */
  checked?: boolean;
  /** Encendido inicial cuando el interruptor guarda el valor. */
  defaultChecked?: boolean;
  /** Avisa el encendido o apagado nuevo. */
  onChange?: (checked: boolean) => void;
  /** Nombre del dato en el formulario. Viaja solo si está encendido. */
  name?: string;
  /** Valor que viaja si está encendido. */
  value?: string;
  className?: string;
};

/**
 * Activa o desactiva al instante. La pista es una píldora y la perilla
 * cambia de lado. No tiene estado mixto.
 */
export function Switch({
  label,
  description,
  error,
  optional = false,
  optionalLabel,
  disabled = false,
  checked,
  defaultChecked = false,
  onChange,
  name,
  value = 'on',
  className,
}: SwitchProps) {
  const baseId = useId();
  const labelId = `${baseId}-label`;
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const on = isControlled ? checked : uncontrolled;
  const showError = Boolean(error) && !disabled;
  const descriptionId = description ? `${baseId}-description` : undefined;
  const errorId = showError ? `${baseId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  function toggle() {
    if (disabled) return;
    const next = !on;
    if (!isControlled) setUncontrolled(next);
    onChange?.(next);
  }

  return (
    <div className={[styles.root, showError && styles.invalid, className].filter(Boolean).join(' ')}>
      <div className={styles.choice}>
        <button
          type="button"
          role="switch"
          className={styles.switch}
          aria-checked={on}
          aria-labelledby={labelId}
          aria-invalid={showError || undefined}
          aria-describedby={describedBy}
          aria-required={optional ? undefined : true}
          disabled={disabled}
          onClick={toggle}
        >
          <span className={styles.track}>
            <span className={styles.knob} />
          </span>
        </button>
        <span className={styles.copy}>
          <span id={labelId} className={styles.label} onClick={toggle}>
            {label}
            {optional ? (
              <>
                {' '}
                <span className={styles.optional}>{optionalLabel}</span>
              </>
            ) : null}
          </span>
          {description ? (
            <span className={styles.help} id={descriptionId}>
              {description}
            </span>
          ) : null}
        </span>
      </div>
      {name && on && !disabled ? <input type="hidden" name={name} value={value} /> : null}
      {showError ? (
        <span className={styles.error} id={errorId}>
          <Icon name="circle-alert" size="sm" className={styles.icon} />
          {error}
        </span>
      ) : null}
    </div>
  );
}
