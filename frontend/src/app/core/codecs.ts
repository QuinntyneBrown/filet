// What each stored key may hold (L2-039, L2-041). Stored text is untrusted: only these shapes are accepted.

export interface Codec<T> {
  key: string;
  /** How a notice names it, and what it says happened. */
  name: string;
  reset: string;
  fallback: T;
  /** The value, or undefined when it is not one this key may hold. */
  decode(value: unknown): T | undefined;
}

export const UNITS = ['lb', 'kg', '100g'] as const;
export type Unit = (typeof UNITS)[number];
export type Theme = 'light' | 'dark';

export const unitCodec: Codec<Unit> = {
  key: 'filet.v1.unit',
  name: 'price unit',
  reset: 'it is back to $/kg',
  fallback: 'kg',
  decode: (value) => UNITS.find((unit) => unit === value),
};

/** Null follows the system theme. */
export const themeCodec: Codec<Theme | null> = {
  key: 'filet.v1.theme',
  name: 'theme',
  reset: 'it follows your system again',
  fallback: null,
  decode: (value) => (value === 'light' || value === 'dark' || value === null ? value : undefined),
};

// Entries are checked by the views that own them (#040, #042).
const list = (key: string, name: string): Codec<unknown[]> => ({
  key,
  name,
  reset: 'it is empty',
  fallback: [],
  decode: (value) => (Array.isArray(value) ? value : undefined),
});

export const compareCodec = list('filet.v1.compare', 'comparison selection');
export const listaCodec = list('filet.v1.lista', 'La Mia Lista');

export const CODECS: Codec<unknown>[] = [unitCodec, themeCodec, compareCodec, listaCodec];
