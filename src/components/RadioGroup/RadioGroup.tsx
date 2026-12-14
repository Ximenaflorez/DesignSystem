import { useId, useState } from 'react';
import { Icon } from '../Icon';
import styles from './RadioGroup.module.css';

type OptionalProps =
  | {
      optional?: false;
      optionalLabel?: never;
    }
  | {
      /** El grupo no es obligatorio. Muestra `optionalLabel` junto a la etiqueta. */
      optional: true;
      /** Texto de la marca, por ejemplo "(opcional)". Obligatorio con `optional`. */
      optionalLabel: string;
    };

export type RadioOption = {
  /** Dato que viaja si esta opción queda elegida. */
  value: string;
  /** Texto visible y nombre de la opción. */
  label: string;
  /** Se ve y no se elige. */
  disabled?: boolean;
};

export type RadioGroupProps = OptionalProps & {
  /** Etiqueta del grupo, arriba de las opciones. */
  label: string;
  /** Ayuda del grupo, antes de las opciones. */
  description?: string;
  /** Mensaje de error debajo del grupo. Si existe, el grupo queda inválido. */
  error?: string;
  /** Deshabilita todas las opciones y oculta el error. */
  disabled?: boolean;
  /** Nombre compartido. Si falta, el grupo genera uno. */
  name?: string;
  /** Opciones. Solo una puede quedar marcada. */
  options: RadioOption[];
  /** Valor elegido, si quien lo usa controla la elección. */
  value?: string;
  /** Valor inicial cuando el grupo guarda la elección. */
  defaultValue?: string;
  /** Recibe el valor de la opción elegida. */
  onChange?: (value: string) => void;
  className?: string;
};

/**
 * Una opción de una lista corta. La etiqueta del grupo va arriba.
 * El punto marca la elegida.
 */
export function RadioGroup({
  label,
  description,
  error,
  optional = false,
  optionalLabel,
  disabled = false,
  name,
  options,
  value,
  defaultValue,
  onChange,
  className,
}: RadioGroupProps) {
  const baseId = useId();
  const groupName = name ?? baseId;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const isControlled = value !== undefined;
  const selected = isControlled ? value : uncontrolled;
  const showError = Boolean(error) && !disabled;
  const descriptionId = description ? `${baseId}-description` : undefined;
  const errorId = showError ? `${baseId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <fieldset
      className={[styles.group, showError && styles.invalid, className].filter(Boolean).join(' ')}
      disabled={disabled}
      aria-describedby={describedBy}
      aria-invalid={showError || undefined}
      aria-required={optional ? undefined : true}
    >
      <legend className={styles.legend}>
        {label}
        {optional ? (
          <>
            {' '}
            <span className={styles.optional}>{optionalLabel}</span>
          </>
        ) : null}
      </legend>
      {description ? (
        <span className={styles.help} id={descriptionId}>
          {description}
        </span>
      ) : null}
      <div className={styles.stack}>
        {options.map((option) => {
          const inputId = `${baseId}-${option.value}`;
          return (
            <div className={styles.choice} key={option.value}>
              <span className={styles.hit}>
                <input
                  id={inputId}
                  className={styles.input}
                  type="radio"
                  name={groupName}
                  value={option.value}
                  checked={selected === option.value}
                  disabled={disabled || option.disabled}
                  required={optional ? undefined : true}
                  aria-invalid={showError || undefined}
                  aria-describedby={describedBy}
                  onChange={() => {
                    if (!isControlled) setUncontrolled(option.value);
                    onChange?.(option.value);
                  }}
                />
                <span className={styles.dot} aria-hidden="true" />
              </span>
              <label className={styles.label} htmlFor={inputId}>
                {option.label}
              </label>
            </div>
          );
        })}
      </div>
      {showError ? (
        <span className={styles.error} id={errorId}>
          <Icon name="circle-alert" size="sm" className={styles.icon} />
          {error}
        </span>
      ) : null}
    </fieldset>
  );
}
