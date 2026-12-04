// Client-side copy: the Pro layout prints the current language's interactive strings as JSON.
import type { Dict, Lang } from './ui';

type Client = Pick<Dict, 'hero' | 'comandera' | 'highlights' | 'kitchen' | 'demo'> & { lang: Lang };

const el = document.getElementById('i18n-client');
export const L: Client = JSON.parse(el?.textContent || '{}');
export const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
/** Money always in euros; separators follow the page language. */
export const eur = (n: number) =>
  L.lang === 'en'
    ? '€' + new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
    : new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' } as Intl.NumberFormatOptions).format(n) + ' €';
