import type { ComponentPropsWithRef, MouseEvent } from 'react';
import type { ButtonSize, ButtonVariant } from '../Button';
import buttonStyles from '../Button/Button.module.css';
import { Icon, type IconName } from '../Icon';
import styles from './IconButton.module.css';

export type IconButtonVariant = ButtonVariant;
export type IconButtonSize = ButtonSize;

type LoadingProps =
  | {
      loading?: false;
      loadingLabel?: string;
    }
  | {
      /** Acción en curso: no se ejecuta otra vez, conserva el foco y anuncia `loadingLabel`. */
      loading: boolean;
      /** Nombre anunciado durante la carga, por ejemplo "Descargando". Obligatorio con `loading`. */
      loadingLabel: string;
    };

export type IconButtonProps = Omit<
  ComponentPropsWithRef<'button'>,
  'children' | 'type' | 'disabled' | 'aria-label' | 'aria-labelledby'
> &
  LoadingProps & {
    /** Icono del catálogo. Debe entenderse sin texto; si no, usa Button con icono. */
    icon: IconName;
    /** Nombre del botón para el lector de pantalla, con verbo: "Cerrar", "Copiar enlace". Será el texto del tooltip. */
    label: string;
    /** Jerarquía, igual que en Button. Por defecto `tertiary`, para acciones de herramienta. */
    variant?: IconButtonVariant;
    /** Cuadrado de 32, 40 o 48 px, con icono sm, md o lg. */
    size?: IconButtonSize;
    /** Acción no disponible. Explica el motivo junto al botón. */
    disabled?: boolean;
    /** Igual que en el `<button>` nativo, pero no envía el formulario si no se indica. */
    type?: 'button' | 'submit' | 'reset';
  };

/**
 * Ejecuta una acción en la vista actual con un icono en lugar de texto: cerrar, editar, copiar.
 * El nombre es obligatorio porque no hay etiqueta visible. Si el icono no se entiende solo, usa Button.
 */
export function IconButton({
  icon,
  label,
  variant = 'tertiary',
  size = 'md',
  disabled = false,
  loading = false,
  loadingLabel,
  type = 'button',
  className,
  onClick,
  ...rest
}: IconButtonProps) {
  const busy = loading && !disabled;
  const classes = [buttonStyles.button, buttonStyles[variant], styles.iconButton, styles[size], className]
    .filter(Boolean)
    .join(' ');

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
      aria-label={busy ? loadingLabel : label}
      aria-disabled={busy || undefined}
      aria-busy={busy || undefined}
      onClick={handleClick}
    >
      {busy ? (
        <Icon name="loader-circle" size={size} className={buttonStyles.spinner} />
      ) : (
        <Icon name={icon} size={size} />
      )}
    </button>
  );
}
