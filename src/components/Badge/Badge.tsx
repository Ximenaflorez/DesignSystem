import type { ReactNode } from 'react';
import styles from './Badge.module.css';

export type BadgeTone = 'neutral' | 'danger' | 'warning' | 'success' | 'count';

export type BadgeProps = {
  /** Fondo y texto. `count` usa el color de acción del producto. */
  tone?: BadgeTone;
  /** Texto visible. VisuallyHidden dentro completa el nombre sin ensanchar la píldora. */
  children: ReactNode;
  className?: string;
};

/**
 * Estado o conteo corto. Todas las pastillas miden lo mismo de alto.
 */
export function Badge({ tone = 'neutral', children, className }: BadgeProps) {
  return (
    <span className={[styles.badge, styles[tone], className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}
