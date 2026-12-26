// What one row says. Every word comes from the catalog or a calculation on it (L2-035).
import type { Format, Offer, Species, Store } from '../domain/catalog.ts';
import { formatCad, unitPrices } from '../domain/conversion.ts';
import type { Unit } from '../core/codecs.ts';
import { UNIT_NAMES } from '../units/unit-names.ts';
import { isAnomaly, type Listed } from '../domain/leaderboard.ts';
import { isCurrent, torontoDate, type OfferStatus } from '../domain/offer-status.ts';

const SPECIES: Record<Species, string> = {
  atlantic: 'Atlantic', coho: 'Coho', chinook: 'Chinook', sockeye: 'Sockeye', pink: 'Pink', pinkPacific: 'Pink Pacific', pacificUnnamed: 'Pacific', steelhead: 'Steelhead',
};

const CUTS: Record<Format, string> = {
  fresh_fillet_skin_on: 'skin-on fillet', fresh_fillet_skinless: 'skinless fillet', fresh_fillet_unspecified: 'fillet', fresh_portion: 'portion',
  fresh_side: 'side', fresh_steak: 'steak', fresh_tail: 'tail', frozen_marinated_or_tataki: 'marinated or tataki', frozen_value_pack: 'frozen value pack',
  sashimi_grade_fillet: 'sashimi-grade fillet', smoked_chunks: 'smoked chunks', smoked_cold: 'cold-smoked', whole_dressed: 'whole dressed',
};

const FRESHNESS: Record<Offer['freshness'], string> = {
  fresh: 'fresh', frozen: 'frozen', frozen_or_previously_frozen: 'frozen or previously frozen', smoked_chilled: 'smoked, chilled', smoked_frozen: 'smoked, frozen',
};

const HARVEST: Record<Offer['harvest'], string> = { farmed: 'farmed', wild: 'wild', unspecified: 'Unspecified harvest' };

const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-CA', { ...options, timeZone: 'UTC' });
const short = format({ month: 'short', day: 'numeric' });
const long = format({ month: 'short', day: 'numeric', year: 'numeric' });
export const shortDate = (date: string) => short.format(Date.parse(date));
export const longDate = (date: string) => long.format(Date.parse(date));

const money = (dollars: number) => formatCad({ num: BigInt(Math.round(dollars * 100)), den: 1n });
const capital = (text: string) => text[0].toUpperCase() + text.slice(1);

/** "Metro (Iona Plaza / Mississauga Valley)" is a name and a branch. */
export function storeName(store: Store): { name: string; branch: string } {
  const [, name, branch = ''] = /^([^(]*?)\s*(?:\((.*)\))?\s*$/.exec(store.name) ?? [];
  return name ? { name, branch: branch.split(';')[0] } : { name: store.name, branch: '' };
}

export interface Badge { tone: 'good' | 'warn' | 'danger'; text: string; icon?: boolean }

function statusBadge(offer: Offer, status: OfferStatus): Badge {
  const verified = torontoDate(Date.parse(offer.verifiedAt));
  switch (status.kind) {
    case 'expired': return { tone: 'danger', text: `Expired ${shortDate(offer.window!.to)}`, icon: true };
    case 'stale': return { tone: 'danger', text: `Stale — verified ${longDate(verified)}`, icon: true };
    case 'endsToday': return { tone: 'warn', text: 'Ends tonight' };
    default:
      return { tone: 'good', text: offer.window ? `Ends ${shortDate(offer.window.to)}` : `Counter price, verified ${shortDate(verified)}` };
  }
}

export type OfferView = ReturnType<typeof offerView>;

const IN_UNIT = { lb: 'perLb', kg: 'perKg', '100g': 'per100g' } as const;

export function offerView({ offer, store, status }: Listed, rank: number | null, unit: Unit) {
  const units = unitPrices(offer);
  const loyalty = offer.loyaltyPrice ? unitPrices({ ...offer, price: offer.loyaltyPrice }) : null;
  const { name, branch } = storeName(store);
  const verified = torontoDate(Date.parse(offer.verifiedAt));
  const harvest = HARVEST[offer.harvest];
  const freshness = FRESHNESS[offer.freshness];
  const advertised = `Advertised ${money(offer.price)} per ${offer.advertisedUnit.replace(/\s*\(.*\)$/, '')}`;
  // A flyer offer can stay current past seven days; its age is then said outright (L2-033).
  const age = isCurrent(status) && status.ageDays > 7 ? `Verified ${status.ageDays} days ago` : null;
  const badges: Badge[] = [statusBadge(offer, status)];
  if (isAnomaly(offer)) badges.push({ tone: 'warn', text: 'Online anomaly — confirm in store' });
  if (offer.basis === 'unweighed') badges.push({ tone: 'warn', text: 'Weight varies — check counter label' });
  if (offer.species === 'steelhead') badges.push({ tone: 'warn', text: 'Steelhead (trout family)' });
  if (!offer.speciesConfirmed) badges.push({ tone: 'warn', text: 'Species not confirmed' });
  if (!store.inMississauga) badges.push({ tone: 'warn', text: 'Outside Mississauga' });
  const weights = offer.packageGrams;
  return {
    id: offer.id,
    rank,
    store: name,
    branch,
    product: offer.productName,
    what: `${SPECIES[offer.species]} ${CUTS[offer.format]}, ${freshness}, ${harvest} · ${store.drivingKm.toFixed(1)} km`,
    facts: `${capital(harvest)} · ${capital(freshness)} · Origin: ${offer.origin ?? 'Not stated'}`,
    badges,
    verified: age ?? `Verified ${shortDate(verified)}`,
    verifiedOn: [`Verified on ${longDate(verified)}`, age].filter(Boolean).join(' · '),
    sourceUrl: offer.sourceUrl,
    sourceLabel: `Source for ${offer.productName} at ${name}`,
    advertised,
    serving: units && `${units.perServing} for a 170g serving`,
    detailFacts: [advertised, units && `${units.perServing} / 170g`, `${store.drivingKm} km drive`].filter(Boolean).join(' · '),
    amount: units?.[IN_UNIT[unit]] ?? money(offer.price),
    per: UNIT_NAMES[unit].per,
    weighed: !!units,
    condition: offer.memberCondition ?? null,
    loyalty: loyalty && `With points: ${loyalty[IN_UNIT[unit]]}/${unit}`,
    packRange: weights && weights.min !== weights.max ? `Pack weight ${weights.min}–${weights.max} g` : null,
    caveat: offer.caveat ?? null,
  };
}
