import type { ReactNode } from 'react';
import styles from './VisuallyHidden.module.css';

export type VisuallyHiddenProps = {
  /** Texto que oye el lector y no se pinta. */
  children: ReactNode;
};

/**
 * Deja un texto en la página para el lector de pantalla y no lo muestra.
 * No sustituye el `label` de IconButton.
 */
export function VisuallyHidden({ children }: VisuallyHiddenProps) {
  if (children == null || children === '') return null;
  return <span className={styles.hidden}>{children}</span>;
}
