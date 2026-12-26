// Which offers the shopper's choices keep (L2-016). Choices within one filter combine with OR, filters with AND.
import type { Format, Offer, Species, Store } from './catalog.ts';
import type { Listed } from './leaderboard.ts';

export const SPECIES_CHOICES = {
  atlantic: 'Atlantic', coho: 'Coho', chinook: 'Chinook/King', sockeye: 'Sockeye', pinkPacific: 'Pink and Pacific', steelhead: 'Steelhead',
} as const;
export const CUT_CHOICES = {
  fillet: 'Fillet or side', steak: 'Steak or tail', portion: 'Portion', whole: 'Whole', smoked: 'Smoked', frozen: 'Frozen pack or prepared',
} as const;
export const HARVEST_CHOICES = { wild: 'Wild', farmed: 'Farmed' } as const;
export const STATE_CHOICES = { fresh: 'Fresh', sashimi: 'Sashimi-grade', frozen: 'Frozen', smoked: 'Smoked' } as const;
export const DISTANCES = [2, 5, 8, 10, 15] as const;

export type SpeciesChoice = keyof typeof SPECIES_CHOICES;
export type CutChoice = keyof typeof CUT_CHOICES;
export type Harvest = keyof typeof HARVEST_CHOICES;
export type State = keyof typeof STATE_CHOICES;

export interface Filters {
  species: ReadonlySet<SpeciesChoice>;
  cut: ReadonlySet<CutChoice>;
  harvest: Harvest | null;
  state: State | null;
  maxKm: number | null;
  store: string | null;
}

export const NO_FILTERS: Filters = { species: new Set(), cut: new Set(), harvest: null, state: null, maxKm: null, store: null };

export const SPECIES_GROUP: Record<Species, SpeciesChoice> = {
  atlantic: 'atlantic', coho: 'coho', chinook: 'chinook', sockeye: 'sockeye', steelhead: 'steelhead',
  pink: 'pinkPacific', pinkPacific: 'pinkPacific', pacificUnnamed: 'pinkPacific',
};

export const CUT_GROUP: Record<Format, CutChoice> = {
  fresh_fillet_skin_on: 'fillet', fresh_fillet_skinless: 'fillet', fresh_fillet_unspecified: 'fillet', fresh_side: 'fillet', sashimi_grade_fillet: 'fillet',
  fresh_steak: 'steak', fresh_tail: 'steak', fresh_portion: 'portion', whole_dressed: 'whole', smoked_cold: 'smoked', smoked_chunks: 'smoked',
  frozen_value_pack: 'frozen', frozen_marinated_or_tataki: 'frozen',
};

const FRESHNESS_STATE: Record<Offer['freshness'], State> = {
  fresh: 'fresh', frozen: 'frozen', frozen_or_previously_frozen: 'frozen', smoked_frozen: 'smoked', smoked_chilled: 'smoked',
};

/** A fresh sashimi-grade fillet is both Fresh and Sashimi-grade. */
export function statesOf({ freshness, format }: Pick<Offer, 'freshness' | 'format'>): State[] {
  const states = [FRESHNESS_STATE[freshness]];
  return format === 'sashimi_grade_fillet' ? [...states, 'sashimi'] : states;
}

/** Hundredths of a kilometre, so "2.00 km or less" is exact. */
const within = (km: number, max: number) => Math.round(km * 100) <= max * 100;

export function matches({ offer, store }: Listed, filters: Filters): boolean {
  return (
    (!filters.species.size || filters.species.has(SPECIES_GROUP[offer.species])) &&
    (!filters.cut.size || filters.cut.has(CUT_GROUP[offer.format])) &&
    (!filters.harvest || offer.harvest === filters.harvest) &&
    (!filters.state || statesOf(offer).includes(filters.state)) &&
    (filters.maxKm === null || within(store.drivingKm, filters.maxKm)) &&
    (!filters.store || store.id === filters.store)
  );
}

export const applyFilters = (listed: Listed[], filters: Filters) => listed.filter((entry) => matches(entry, filters));

/** One choice that is on: what to call it, what taking it off leaves, and what to call taking it off. */
export interface ActiveFilter { key: string; label: string; drop: string; without: Filters }

const without = <T>(set: ReadonlySet<T>, value: T) => new Set([...set].filter((other) => other !== value));

/** Every choice that is on, in the order the controls are laid out. */
export function activeFilters(filters: Filters, stores: Store[], storeName: (store: Store) => string): ActiveFilter[] {
  const active: ActiveFilter[] = [];
  const add = (key: string, label: string, rest: Partial<Filters>, drop = `Let go of ${label}`) =>
    active.push({ key, label, drop, without: { ...filters, ...rest } });
  for (const value of filters.species) add(`species-${value}`, SPECIES_CHOICES[value], { species: without(filters.species, value) });
  for (const value of filters.cut) add(`cut-${value}`, CUT_CHOICES[value], { cut: without(filters.cut, value) });
  if (filters.harvest) add('harvest', HARVEST_CHOICES[filters.harvest], { harvest: null });
  if (filters.state) {
    // "Smoked" is a cut as well as a state; with both on, the state says which it is.
    const twice = filters.state === 'smoked' && filters.cut.has('smoked');
    add('state', STATE_CHOICES[filters.state] + (twice ? ' (state)' : ''), { state: null });
  }
  if (filters.maxKm !== null) add('maxKm', `Within ${filters.maxKm} km`, { maxKm: null }, `Drive past ${filters.maxKm} km`);
  const store = stores.find((other) => other.id === filters.store);
  if (store) add('store', storeName(store), { store: null });
  return active;
}

export interface Counts {
  species: Record<SpeciesChoice, number>;
  cut: Record<CutChoice, number>;
  harvest: Record<Harvest, number>;
  state: Record<State, number>;
  maxKm: Record<number, number>;
}

const tally = <K extends string>(keys: K[], of: (entry: Listed) => K[], listed: Listed[]) => {
  const counts = Object.fromEntries(keys.map((key) => [key, 0])) as Record<K, number>;
  for (const entry of listed) for (const key of of(entry)) if (key in counts) counts[key] += 1;
  return counts;
};

const keys = <K extends string>(record: Record<K, unknown>) => Object.keys(record) as K[];

/** How many of the offers each choice would keep on its own; zero disables it (L2-016.4). */
export function optionCounts(listed: Listed[]): Counts {
  return {
    species: tally(keys(SPECIES_CHOICES), (e) => [SPECIES_GROUP[e.offer.species]], listed),
    cut: tally(keys(CUT_CHOICES), (e) => [CUT_GROUP[e.offer.format]], listed),
    harvest: tally(keys(HARVEST_CHOICES), (e) => [e.offer.harvest as Harvest], listed),
    state: tally(keys(STATE_CHOICES), (e) => statesOf(e.offer), listed),
    maxKm: Object.fromEntries(DISTANCES.map((max) => [max, listed.filter((e) => within(e.store.drivingKm, max)).length])),
  };
}
