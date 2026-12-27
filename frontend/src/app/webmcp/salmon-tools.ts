import { declareExperimentalWebMcpTool, inject } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import { buildComparison } from '../domain/compare';
import { unitPrices } from '../domain/conversion';
import { CUT_CHOICES, CUT_GROUP } from '../domain/filters';
import { board, listOffers, type Ranked } from '../domain/leaderboard';
import { isCatalogStale } from '../domain/offer-status';
import { offerView } from '../offer-row/offer-view';
import { ShortlistStore } from '../shortlist/shortlist-store';
import { CLOCK } from '../time/clock';

const invalid = { status: 'invalid', message: 'Check the arguments against the tool schema.' };
const unavailable = { status: 'unavailable', message: 'Search again for current ranked offers.' };

function fields(input: unknown, allowed: string[]): input is Record<string, unknown> {
  return !!input && typeof input === 'object' && !Array.isArray(input)
    && Object.keys(input).every(key => allowed.includes(key));
}

function isId(id: unknown): id is string {
  return typeof id === 'string' && id.length > 0 && id.trim() === id;
}

function describe(entry: Ranked) {
  const { offer, store, status } = entry;
  const view = offerView(entry, 'kg');
  return {
    offerId: offer.id, product: offer.productName, store: store.name, drivingKm: store.drivingKm,
    species: offer.speciesConfirmed ? offer.species : null, freshness: offer.freshness,
    currency: 'CAD', advertised: view.advertised, prices: unitPrices(offer),
    condition: view.condition, caveat: view.caveat, badges: view.badges.map(badge => badge.text),
    verifiedOn: view.verifiedOn, verifiedAt: offer.verifiedAt, sourceUrl: offer.sourceUrl, window: offer.window,
    expiresAt: new Date(status.expiresAt).toISOString(),
  };
}

// Read the clock and repository at invocation time, including after a failed load and retry.
function currentOffers() {
  const state = inject(CatalogRepository).state();
  if (state.kind !== 'ready') return { status: state.kind } as const;
  const { offers, stores, metadata } = state.catalog;
  const now = inject(CLOCK).now();
  const { ranked } = board(listOffers(offers, stores, now));
  return { status: 'ok', ranked, catalogStale: isCatalogStale(metadata.verifiedDate, offers, now) } as const;
}

function search(input: unknown) {
  if (!fields(input, ['cut', 'maxKm', 'limit', 'offset'])) return invalid;
  const { cut, maxKm, limit = 5, offset = 0 } = input;
  if (cut !== undefined && (typeof cut !== 'string' || !Object.hasOwn(CUT_CHOICES, cut))) return invalid;
  if (maxKm !== undefined && (typeof maxKm !== 'number' || !Number.isFinite(maxKm) || maxKm < 0)) return invalid;
  if (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > 10) return invalid;
  if (typeof offset !== 'number' || !Number.isSafeInteger(offset) || offset < 0) return invalid;
  const result = currentOffers();
  if (result.status !== 'ok') return result;
  const matches = result.ranked.filter(({ offer, store }) =>
    (cut === undefined || CUT_GROUP[offer.format] === cut) && (maxKm === undefined || store.drivingKm <= maxKm));
  return { status: 'ok', catalogStale: result.catalogStale, total: matches.length, offers: matches.slice(offset, offset + limit).map(describe) };
}

function compare(input: unknown) {
  if (!fields(input, ['offerIds'])) return invalid;
  const ids = input['offerIds'];
  if (!Array.isArray(ids) || ids.length < 2 || ids.length > 3 || !ids.every(isId) || new Set(ids).size !== ids.length) return invalid;
  const result = currentOffers();
  if (result.status !== 'ok') return result;
  const entries: Ranked[] = [];
  for (const id of ids) {
    const match = result.ranked.find(entry => entry.offer.id === id);
    if (!match) return unavailable;
    entries.push(match);
  }
  return {
    status: 'ok', catalogStale: result.catalogStale, offers: entries.map(describe),
    cheapestIds: [...buildComparison(entries).cheapestIds],
  };
}

function save(input: unknown, signal: AbortSignal) {
  if (!fields(input, ['offerId']) || !isId(input['offerId'])) return invalid;
  const result = currentOffers();
  if (result.status !== 'ok') return result;
  const entry = result.ranked.find(item => item.offer.id === input['offerId']);
  if (!entry) return unavailable;
  const detail = describe(entry);
  const prompt = ['Add to La Mia Lista?', detail.product, detail.store, detail.advertised, detail.condition, detail.caveat, detail.verifiedOn, ...detail.badges]
    .filter(Boolean).join('\n');
  if (signal.aborted || !window.confirm(prompt) || signal.aborted) return { status: 'cancelled' };
  // A flyer can end while the browser is waiting for the shopper.
  const latest = currentOffers();
  if (latest.status !== 'ok' || !latest.ranked.some(item => item.offer === entry.offer)) return unavailable;
  return { status: inject(ShortlistStore).add(entry.offer.id) };
}

/** L2-060. Angular scopes registration to this page. Optional browser support must never block startup. */
export function registerSalmonTools() {
  const offerId = { type: 'string', minLength: 1, description: 'Exact offerId from search_salmon_offers.' };
  const schema = (properties: object, required: string[] = []) => ({
    type: 'object', properties, required, additionalProperties: false,
  });
  const register = (tool: Parameters<typeof declareExperimentalWebMcpTool>[0]) => {
    // The browser may deny individual tools. Leave the others and ordinary browsing available.
    void declareExperimentalWebMcpTool(tool).catch(() => undefined);
  };
  register({
    name: 'search_salmon_offers',
    description: 'Find current ranked salmon near L5A 4E6, Mississauga, cheapest per kg first. CAD prices, 170 g servings, conditions and sources. Check catalogStale.',
    annotations: { readOnlyHint: true },
    inputSchema: schema({
      cut: { type: 'string', enum: Object.keys(CUT_CHOICES), description: 'Fillet includes sides. Steak includes tails.' },
      maxKm: { type: 'number', minimum: 0, description: 'Maximum driving kilometres from L5A 4E6.' },
      offset: { type: 'integer', minimum: 0, default: 0, description: 'Skip this many matches to get the next page.' },
      limit: { type: 'integer', minimum: 1, maximum: 10, default: 5 },
    }),
    execute: search,
  });
  register({
    name: 'compare_salmon_offers',
    description: 'Compare two or three current offers. cheapestIds includes all ties for the lowest cost per 170 g as bought.',
    annotations: { readOnlyHint: true },
    inputSchema: schema({ offerIds: { type: 'array', items: offerId, minItems: 2, maxItems: 3, uniqueItems: true } }, ['offerIds']),
    execute: compare,
  });
  register({
    name: 'save_salmon_offer',
    description: 'Ask the shopper to confirm adding one current offer to La Mia Lista on this device.',
    annotations: { readOnlyHint: false },
    inputSchema: schema({ offerId }, ['offerId']),
    execute: (input, { signal }) => save(input, signal),
  });
}
