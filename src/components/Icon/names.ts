import { catalog } from './catalog.generated';

export type IconName = keyof typeof catalog;

export const iconNames = Object.keys(catalog) as IconName[];
