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

/** How many offers each list may hold (L2-024.2, L2-026.6). */
export const COMPARE_LIMIT = 3;
export const LISTA_LIMIT = 30;

/** One saved offer: an id and when it was saved. Prices are never stored, so the ticket shows current facts. */
export interface ListaEntry {
  id: string;
  addedAt: string;
}

const ID = /^[a-z0-9][a-z0-9-]{0,127}$/;
const TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

export const isOfferId = (value: unknown): value is string => typeof value === 'string' && ID.test(value);

function toEntry(value: unknown): ListaEntry | null {
  if (!value || typeof value !== 'object' || !('id' in value) || !('addedAt' in value)) return null;
  const { id, addedAt } = value;
  return isOfferId(id) && typeof addedAt === 'string' && TIMESTAMP.test(addedAt) ? { id, addedAt } : null;
}

/** A list keeps its valid entries, each id once, up to its limit (L2-041.3). */
function list<T>(key: string, name: string, limit: number, entry: (value: unknown) => T | null, id: (entry: T) => string): Codec<T[]> {
  return {
    key,
    name,
    reset: 'it is empty',
    fallback: [],
    decode: (value) => {
      if (!Array.isArray(value)) return undefined;
      const kept = new Map<string, T>();
      for (const raw of value) {
        const valid = entry(raw);
        if (valid !== null && !kept.has(id(valid))) kept.set(id(valid), valid);
      }
      return [...kept.values()].slice(0, limit);
    },
  };
}

export const compareCodec = list('filet.v1.compare', 'comparison selection', COMPARE_LIMIT, (value) => (isOfferId(value) ? value : null), (id) => id);
export const listaCodec = list('filet.v1.lista', 'La Mia Lista', LISTA_LIMIT, toEntry, (entry) => entry.id);

export const CODECS: Codec<unknown>[] = [unitCodec, themeCodec, compareCodec, listaCodec];
