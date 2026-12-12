import { createElement, type ComponentPropsWithRef } from 'react';
import { catalog } from './catalog.generated';
import type { IconName } from './names';
import styles from './Icon.module.css';

export type IconSize = 'sm' | 'md' | 'lg';

export type IconProps = Omit<
  ComponentPropsWithRef<'svg'>,
  'children' | 'width' | 'height' | 'viewBox' | 'fill' | 'stroke' | 'role'
> & {
  /** Icono del catálogo. Si falta uno, se pide agregarlo al catálogo. */
  name: IconName;
  /** Tamaño según la tabla del Manual de marca. */
  size?: IconSize;
  /** Texto alternativo, en el idioma de la interfaz. Sin él, el icono es decorativo y queda oculto al lector de pantalla. */
  label?: string;
};

/**
 * Icono de Lucide en estilo de línea. Toma el color del texto que lo rodea y no agrega relleno ni margen:
 * el espacio alrededor lo define el componente que lo contiene.
 */
export function Icon({ name, size = 'md', label, className, ...rest }: IconProps) {
  const entry = catalog[name];
  const classes = [styles.icon, styles[size], entry.directional && styles.directional, className]
    .filter(Boolean)
    .join(' ');
  const a11y = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true as const };

  return (
    <svg
      {...rest}
      {...a11y}
      className={classes}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {entry.nodes.map(([tag, attributes], index) => createElement(tag, { key: index, ...attributes }))}
    </svg>
  );
}
