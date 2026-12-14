import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import { Icon } from '../Icon';
import styles from './Checkbox.module.css';

type OptionalProps =
  | {
      optional?: false;
      optionalLabel?: never;
    }
  | {
      /** La casilla no es obligatoria. Muestra `optionalLabel` junto a la etiqueta. */
      optional: true;
      /** Texto de la marca, por ejemplo "(opcional)". Obligatorio con `optional`. */
      optionalLabel: string;
    };

export type CheckboxProps = OptionalProps & {
  /** Etiqueta al lado del cuadro. Es el nombre accesible. */
  label: string;
  /** Ayuda debajo de la etiqueta. No entra en el nombre. */
  description?: string;
  /** Mensaje de error debajo de la fila. Si existe, la casilla queda inválida. */
  error?: string;
  /** No se puede cambiar y oculta el error. */
  disabled?: boolean;
  /** Marca, si quien lo usa controla el valor. */
  checked?: boolean;
  /** Marca inicial cuando la casilla guarda el valor. */
  defaultChecked?: boolean;
  /** Muestra la raya. No es un tercer valor del formulario. */
  indeterminate?: boolean;
  /** Avisa el sí o no nuevo. */
  onChange?: (checked: boolean) => void;
  /** Nombre del dato en el formulario. */
  name?: string;
  /** Valor que viaja si está marcado. */
  value?: string;
  className?: string;
};

/**
 * Sí o no, o una de varias. El cuadro va al lado de la etiqueta.
 * La raya dice que algunas de una lista están marcadas.
 */
export function Checkbox({
  label,
  description,
  error,
  optional = false,
  optionalLabel,
  disabled = false,
  checked,
  defaultChecked = false,
  indeterminate = false,
  onChange,
  name,
  value = 'on',
  className,
}: CheckboxProps) {
  const baseId = useId();
  const inputId = `${baseId}-input`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const on = isControlled ? checked : uncontrolled;
  const showError = Boolean(error) && !disabled;
  const descriptionId = description ? `${baseId}-description` : undefined;
  const errorId = showError ? `${baseId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate, on]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.checked;
    if (!isControlled) setUncontrolled(next);
    onChange?.(next);
  }

  return (
    <div className={[styles.root, showError && styles.invalid, className].filter(Boolean).join(' ')}>
      <div className={styles.choice}>
        <span className={styles.hit}>
          <input
            ref={inputRef}
            id={inputId}
            className={styles.input}
            type="checkbox"
            name={name}
            value={value}
            checked={on}
            disabled={disabled}
            required={optional ? undefined : true}
            aria-required={optional ? undefined : true}
            aria-invalid={showError || undefined}
            aria-describedby={describedBy}
            onChange={handleChange}
          />
          <span className={styles.mark} aria-hidden="true">
            <Icon name="check" size="sm" className={styles.check} />
            <Icon name="minus" size="sm" className={styles.minus} />
          </span>
        </span>
        <span className={styles.copy}>
          <label className={styles.label} htmlFor={inputId}>
            {label}
            {optional ? (
              <>
                {' '}
                <span className={styles.optional}>{optionalLabel}</span>
              </>
            ) : null}
          </label>
          {description ? (
            <span className={styles.help} id={descriptionId}>
              {description}
            </span>
          ) : null}
        </span>
      </div>
      {showError ? (
        <span className={styles.error} id={errorId}>
          <Icon name="circle-alert" size="sm" className={styles.icon} />
          {error}
        </span>
      ) : null}
    </div>
  );
}
