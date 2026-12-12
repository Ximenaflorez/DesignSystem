import type { ComponentPropsWithRef } from 'react';
import { Icon } from '../Icon';
import styles from './Link.module.css';

type ExternalProps =
  | {
      external?: false;
      newTabLabel?: never;
    }
  | {
      /** Abre el destino en una pestaña nueva, muestra el icono y anuncia `newTabLabel`. */
      external: true;
      /** Aviso para el lector de pantalla, en minúscula: "se abre en una pestaña nueva". Obligatorio con `external`. */
      newTabLabel: string;
    };

export type LinkProps = Omit<ComponentPropsWithRef<'a'>, 'children' | 'href' | 'target' | 'rel'> &
  ExternalProps & {
    /** Destino: otra página, una sección (`#detalles`) u otro sitio. */
    href: string;
    /** Texto que nombra el destino, como "Ver la factura". Nunca "haz clic aquí". */
    children: string;
  };

function splitLastWord(text: string): [string, string] {
  const index = text.lastIndexOf(' ');
  return index < 0 ? ['', text] : [text.slice(0, index + 1), text.slice(index + 1)];
}

/**
 * Lleva a otra página, a una sección o a otro sitio. Siempre subrayado y con la letra del texto que lo
 * rodea. Para ejecutar una acción en la vista actual, usa Button.
 */
export function Link({ href, children, external = false, newTabLabel, className, ...rest }: LinkProps) {
  const classes = [styles.link, className].filter(Boolean).join(' ');

  if (!external) {
    return (
      <a {...rest} href={href} className={classes}>
        {children}
      </a>
    );
  }

  const [head, last] = splitLastWord(children);
  return (
    <a {...rest} href={href} className={classes} target="_blank" rel="noopener noreferrer">
      {head}
      <span className={styles.tail}>
        {last}
        <Icon name="external-link" size="sm" label={newTabLabel} className={styles.icon} />
      </span>
    </a>
  );
}
