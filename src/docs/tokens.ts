const PILL_THRESHOLD_PX = 999;

function rootStyle() {
  return getComputedStyle(document.documentElement);
}

export function readToken(name: string): string {
  const value = rootStyle().getPropertyValue(name).trim();
  if (value === '') {
    throw new Error(`El token ${name} no existe en src/foundations`);
  }
  return value;
}

export function toPx(value: string): number {
  const number = parseFloat(value);
  if (value.endsWith('rem')) {
    return number * parseFloat(rootStyle().fontSize);
  }
  if (value.endsWith('px')) {
    return number;
  }
  throw new Error(`No se puede convertir ${value} a px`);
}

export function formatLength(value: string): string {
  const px = toPx(value);
  if (px >= PILL_THRESHOLD_PX) {
    return `${value} · redondo completo`;
  }
  return value.endsWith('rem') ? `${value} · ${px}px` : value;
}

export function formatToken(name: string): string {
  return formatLength(readToken(name));
}

export const COLOR_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

export const COLOR_SCALES = [
  { name: 'teal', role: 'Marca B2B' },
  { name: 'violet', role: 'Marca B2C' },
  { name: 'neutral', role: 'Superficie y texto' },
  { name: 'red', role: 'Peligro' },
  { name: 'amber', role: 'Advertencia' },
  { name: 'green', role: 'Éxito' },
];

export type Theme = 'light' | 'dark';
export type Product = 'b2b' | 'b2c';

export function readTokenIn(name: string, theme: Theme, product: Product): string {
  const probe = document.createElement('span');
  probe.dataset.product = product;
  if (theme === 'dark') {
    probe.dataset.theme = 'dark';
  }
  document.body.appendChild(probe);
  const value = getComputedStyle(probe).getPropertyValue(name).trim();
  probe.remove();
  if (value === '') {
    throw new Error(`El token ${name} no existe en src/foundations`);
  }
  return value;
}

export function primitiveName(name: string, theme: Theme, product: Product): string {
  const value = readTokenIn(name, theme, product).toLowerCase();
  for (const scale of COLOR_SCALES) {
    for (const step of COLOR_STEPS) {
      if (readToken(`--color-${scale.name}-${step}`).toLowerCase() === value) {
        return `${scale.name} ${step}`;
      }
    }
  }
  throw new Error(`${name} no apunta a un color primitivo (${value})`);
}
