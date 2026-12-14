import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Field, type FieldSize } from '../Field';
import { Icon, type IconName } from '../Icon';
import styles from './Select.module.css';

export type SelectSize = FieldSize;

export type SelectOption = {
  /** Valor que viaja en el formulario. */
  value: string;
  /** Texto visible de la opción. */
  label: string;
  /** La opción se ve y no se puede elegir. */
  disabled?: boolean;
};

type OptionalProps =
  | {
      optional?: false;
      optionalLabel?: never;
    }
  | {
      /** El campo no es obligatorio. Muestra `optionalLabel` junto a la etiqueta. */
      optional: true;
      /** Texto de la marca, por ejemplo "(opcional)". Obligatorio con `optional`. */
      optionalLabel: string;
    };

export type SelectProps = OptionalProps & {
  /** Etiqueta visible y nombre accesible. */
  label: string;
  /** Ayuda entre la etiqueta y el campo. */
  description?: string;
  /** Mensaje de error debajo del campo. */
  error?: string;
  /** Campo no editable. */
  disabled?: boolean;
  /** Altura mínima de 32, 40 o 48 px. */
  size?: SelectSize;
  /** Nombre del dato en el formulario. */
  name?: string;
  /** Valor elegido. Si se pasa, el componente es controlado. */
  value?: string;
  /** Valor inicial cuando el componente no es controlado. */
  defaultValue?: string;
  /** Se llama con el valor nuevo al elegir una opción. */
  onChange?: (value: string) => void;
  /** Opciones de la lista. */
  options: readonly SelectOption[];
  /** Texto cuando todavía no hay valor. */
  placeholder?: string;
  /** Icono decorativo al inicio. Si no se pasa, no se muestra. */
  slotStart?: IconName;
  className?: string;
};

type Injected = {
  id?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  'aria-invalid'?: boolean | 'true' | 'false';
  'aria-required'?: boolean | 'true' | 'false';
  'aria-describedby'?: string;
};

function measureList(trigger: HTMLElement) {
  const rect = trigger.getBoundingClientRect();
  const border = parseFloat(getComputedStyle(trigger).borderBottomWidth) || 0;
  return { top: rect.bottom - border, left: rect.left, width: rect.width };
}

function themeOf(node: HTMLElement | null, attr: 'data-theme' | 'data-product') {
  return (
    node?.closest(`[${attr}]`)?.getAttribute(attr) ??
    node?.ownerDocument.documentElement.getAttribute(attr) ??
    undefined
  );
}

type ControlProps = Injected & {
  name?: string;
  label: string;
  selected: string;
  options: readonly SelectOption[];
  placeholder?: string;
  size: SelectSize;
  slotStart?: IconName;
  onSelect: (value: string) => void;
};

function SelectControl({
  id,
  className,
  disabled,
  'aria-invalid': ariaInvalid,
  'aria-required': ariaRequired,
  'aria-describedby': ariaDescribedBy,
  name,
  label,
  selected,
  options,
  placeholder,
  size,
  slotStart,
  onSelect,
}: ControlProps) {
  const [open, setOpen] = useState(false);
  const [frame, setFrame] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const current = options.find((option) => option.value === selected);
  const iconSize = size === 'sm' ? 'sm' : 'md';

  function close(focusTrigger = false) {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
  }

  function choose(value: string) {
    onSelect(value);
    close(true);
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
    }
  }

  const place = open && triggerRef.current ? measureList(triggerRef.current) : null;
  void frame;

  useLayoutEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    if (!trigger) return;
    const doc = trigger.ownerDocument;
    const reposition = () => setFrame((value) => value + 1);
    doc.addEventListener('scroll', reposition, true);
    doc.defaultView?.addEventListener('resize', reposition);
    return () => {
      doc.removeEventListener('scroll', reposition, true);
      doc.defaultView?.removeEventListener('resize', reposition);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const current =
      listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]') ??
      listRef.current?.querySelector<HTMLElement>('[role="option"]:not([aria-disabled="true"])');
    current?.focus();
  }, [open]);

  function enabledOptions() {
    return [
      ...(listRef.current?.querySelectorAll<HTMLElement>(
        '[role="option"]:not([aria-disabled="true"])',
      ) ?? []),
    ];
  }

  function onListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const target = event.target;
    if (!(target instanceof HTMLElement) || target.getAttribute('role') !== 'option') return;
    if (target.getAttribute('aria-disabled') === 'true') return;
    const items = enabledOptions();
    const index = items.indexOf(target);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[Math.min(index + 1, items.length - 1)]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[Math.max(index - 1, 0)]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const value = target.dataset.value;
      if (value) choose(value);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    }
  }

  return (
    <div
      ref={rootRef}
      className={[styles.root, className].filter(Boolean).join(' ')}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && (rootRef.current?.contains(next) || listRef.current?.contains(next))) {
          return;
        }
        const doc = rootRef.current?.ownerDocument;
        doc?.defaultView?.setTimeout(() => {
          const active = doc.activeElement;
          if (
            (active && rootRef.current?.contains(active)) ||
            (active && listRef.current?.contains(active))
          ) {
            return;
          }
          close();
        }, 0);
      }}
    >
      {name ? <input type="hidden" name={name} value={selected} /> : null}
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        id={id}
        className={[
          styles.trigger,
          size === 'sm' && styles.sm,
          size === 'lg' && styles.lg,
          open && styles.open,
        ]
          .filter(Boolean)
          .join(' ')}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-invalid={ariaInvalid}
        aria-required={ariaRequired}
        aria-describedby={ariaDescribedBy}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={onTriggerKeyDown}
      >
        {slotStart ? <Icon name={slotStart} size={iconSize} className={styles.slot} /> : null}
        <span className={current ? styles.value : styles.placeholder}>
          {current ? current.label : placeholder}
        </span>
        <Icon name="chevron-down" size={iconSize} className={styles.chevron} />
      </button>
      {open && place
        ? createPortal(
        <ul
          ref={listRef}
          id={listId}
          className={[styles.list, ariaInvalid && styles.listInvalid].filter(Boolean).join(' ')}
          style={{ top: place.top, left: place.left, width: place.width }}
          role="listbox"
          aria-label={label}
          onMouseDown={(event) => event.preventDefault()}
          data-theme={themeOf(triggerRef.current, 'data-theme')}
          data-product={themeOf(triggerRef.current, 'data-product')}
          onKeyDown={onListKeyDown}
        >
          {options.map((option) => (
            <li key={option.value} role="none">
              <div
                role="option"
                className={styles.option}
                data-value={option.value}
                aria-selected={option.value === selected}
                aria-disabled={option.disabled || undefined}
                tabIndex={option.disabled ? -1 : 0}
                onClick={() => {
                  if (!option.disabled) choose(option.value);
                }}
              >
                {option.label}
              </div>
            </li>
          ))}
        </ul>,
        triggerRef.current?.ownerDocument.body ?? document.body,
      )
        : null}
    </div>
  );
}

/**
 * Una opción de una lista. La lista sale del campo, con el mismo ancho y
 * la flecha que gira al abrir. Para texto libre usa TextField.
 */
export function Select({
  label,
  description,
  error,
  optional = false,
  optionalLabel,
  disabled = false,
  size = 'md',
  name,
  value,
  defaultValue = '',
  onChange,
  options,
  placeholder,
  slotStart,
  className,
}: SelectProps) {
  const [internal, setInternal] = useState(defaultValue);
  const selected = value !== undefined ? value : internal;

  function onSelect(next: string) {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  }

  return (
    <Field
      className={className}
      label={label}
      description={description}
      error={error}
      disabled={disabled}
      size={size}
      {...(optional
        ? { optional: true as const, optionalLabel: optionalLabel as string }
        : { optional: false as const })}
    >
      <SelectControl
        name={name}
        label={label}
        selected={selected}
        options={options}
        placeholder={placeholder}
        size={size}
        slotStart={slotStart}
        onSelect={onSelect}
      />
    </Field>
  );
}
