// What one store's dossier holds, taken from the catalog and nowhere else (L2-021).
import type { Catalog, Store } from './catalog.ts';
import { board, unpricedStores, type Listed, type Unpriced } from './leaderboard.ts';

export interface StoreNote { id: string; title: string; text: string }

export interface Dossier {
  store: Store;
  current: Listed[];
  upcoming: Listed[];
  /** Expired or stale. */
  lapsed: Listed[];
  /** Why there is no price to show, when there is none. */
  unpriced: Unpriced | null;
  notes: StoreNote[];
}

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** A regional or closure note belongs to its chain's stores, or to whatever now stands at the address it names. */
export function notesFor(store: Store, notes: Catalog['notes']): StoreNote[] {
  return notes
    .filter((note) => {
      const street = /\(([^,&)]+)/.exec(note.storeName)?.[1];
      return note.storeId === store.id || note.id === slug(store.chain) || (!!street && store.address.includes(street));
    })
    .map((note) => ({ id: note.id, title: note.storeName.replace(/\s*\(.*$/, ''), text: note.text }));
}

/** `listed` is every offer in the catalog; null for a store that is not in it. */
export function dossierFor(catalog: Catalog, listed: Listed[], id: string): Dossier | null {
  const store = catalog.stores.find((candidate) => candidate.id === id);
  if (!store) return null;
  const own = listed.filter((entry) => entry.store.id === id);
  const { ranked, unranked, lapsed, upcoming } = board(own);
  return {
    store,
    current: [...ranked, ...unranked],
    upcoming,
    lapsed,
    unpriced: unpricedStores(own, [store])[0] ?? null,
    notes: notesFor(store, catalog.notes),
  };
}
