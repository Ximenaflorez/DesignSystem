import type { ComponentPropsWithRef, MouseEvent } from 'react';
import { Icon, type IconName } from '../Icon';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

type LoadingProps =
  | {
      loading?: false;
      loadingLabel?: string;
    }
  | {
      /** Acción en curso: no se ejecuta otra vez, conserva el foco y anuncia `loadingLabel`. */
      loading: boolean;
      /** Texto visible y anunciado durante la carga, por ejemplo "Guardando". Obligatorio con `loading`. */
      loadingLabel: string;
    };

export type ButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children' | 'type' | 'disabled'> &
  LoadingProps & {
    /** Etiqueta visible, en infinitivo y mayúscula de frase. Va siempre en una sola línea. */
    children: string;
    /** Jerarquía: `primary` es la acción principal de la vista; `danger` destruye algo. */
    variant?: ButtonVariant;
    /** Altura mínima de 32, 40 o 48 px. */
    size?: ButtonSize;
    /** Icono decorativo antes de la etiqueta. */
    slotStart?: IconName;
    /** Icono decorativo después de la etiqueta. */
    slotEnd?: IconName;
    /** Acción no disponible. Explica el motivo junto al botón. */
    disabled?: boolean;
    /** Igual que en el `<button>` nativo, pero no envía el formulario si no se indica. */
    type?: 'button' | 'submit' | 'reset';
  };

/**
 * Ejecuta una acción en la vista actual: guardar, crear, enviar, eliminar. No navega (eso es Link) y
 * siempre tiene etiqueta visible. Varios botones juntos van en Cluster.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  slotStart,
  slotEnd,
  disabled = false,
  loading = false,
  loadingLabel,
  type = 'button',
  className,
  onClick,
  ...rest
}: ButtonProps) {
  const busy = loading && !disabled;
  const iconSize = size === 'sm' ? 'sm' : 'md';
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ');

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (busy) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  return (
    <button
      {...rest}
      type={type}
      className={classes}
      disabled={disabled}
      aria-disabled={busy || undefined}
      aria-busy={busy || undefined}
      onClick={handleClick}
    >
      <span className={[styles.face, busy && styles.hidden].filter(Boolean).join(' ')}>
        {slotStart && <Icon name={slotStart} size={iconSize} />}
        <span>{children}</span>
        {slotEnd && <Icon name={slotEnd} size={iconSize} />}
      </span>
      {loadingLabel && (
        <span className={[styles.face, !busy && styles.hidden].filter(Boolean).join(' ')}>
          <Icon name="loader-circle" size={iconSize} className={styles.spinner} />
          <span>{loadingLabel}</span>
        </span>
      )}
    </button>
  );
}
