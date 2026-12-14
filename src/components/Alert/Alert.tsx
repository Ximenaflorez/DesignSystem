import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon';
import styles from './Alert.module.css';

export type AlertStatus = 'danger' | 'warning' | 'success' | 'neutral';

const ICONS: Record<AlertStatus, IconName> = {
  danger: 'circle-alert',
  warning: 'triangle-alert',
  success: 'circle-check',
  neutral: 'circle-help',
};

export type AlertProps = {
  /** Elige fondo, texto, línea, icono y si interrumpe al lector. */
  status: AlertStatus;
  /** Primera línea del aviso. */
  title: string;
  /** Detalle. Si falta, solo se ve el título. */
  children?: ReactNode;
  className?: string;
};

/**
 * Mensaje de estado dentro de la vista. No es un diálogo y no se cierra solo.
 */
export function Alert({ status, title, children, className }: AlertProps) {
  return (
    <div
      className={[styles.alert, styles[status], className].filter(Boolean).join(' ')}
      role={status === 'danger' ? 'alert' : 'status'}
    >
      <Icon name={ICONS[status]} size="sm" className={styles.icon} />
      <div className={styles.copy}>
        <strong className={styles.title}>{title}</strong>
        {children != null && children !== '' ? <p className={styles.detail}>{children}</p> : null}
      </div>
    </div>
  );
}
