import { Injector, inject, runInInjectionContext } from '@angular/core';
import { buildComparison } from '../domain/compare';
import type { Ranked } from '../domain/leaderboard';
import { salmonReads, searchPage } from '../webmcp/salmon-tools';
import type { Query } from './query';

export interface Result {
  ids: string[];
  stale: boolean;
  total: number;
  cheapestIds?: string[];
  /** Nothing in the asked cut was current, so any cut was searched. */
  relaxed?: boolean;
  /** Only frozen packs were left to search, though the shopper did not ask for frozen. */
  packs?: boolean;
  /** Where the first offer from a store not yet shown starts. */
  moved?: Pick<Query, 'intent' | 'skip'>;
  /** No store beyond those already shown has a current offer. */
  alone?: boolean;
  /** Which sides of a comparison have no current offer. */
  missing?: number[];
}

/** No model-selected code, URLs or arbitrary arguments cross this boundary. */
export class SalmonReader {
  private readonly injector = inject(Injector);

  private async call(name: keyof typeof salmonReads, input: object, signal: AbortSignal) {
    const context = document.modelContext;
    signal.throwIfAborted();
    if (!context?.getTools || !context.executeTool) {
      return runInInjectionContext(this.injector, () => salmonReads[name](input));
    }
    const tools = await context.getTools();
    // Chrome 160 renamed the descriptor’s window field to source.
    const tool = tools.find(t => t.name === name && t.annotations?.readOnlyHint === true
      && t.origin === window.origin && ('source' in t ? t.source : t.window) === window);
    if (!tool) throw new Error('Read tool unavailable');
    signal.throwIfAborted();
    const response = await context.executeTool(tool, input, { signal });
    return typeof response === 'string' ? JSON.parse(response) : response;
  }

  /** Validate membership, ordering and freshness before forwarding any IDs to another tool. */
  private async search(wanted: object, signal: AbortSignal) {
    const input = Object.fromEntries(Object.entries(wanted).filter(([, value]) => value !== undefined));
    const found = await this.call('search_salmon_offers', input, signal);
    signal.throwIfAborted();
    const ids = offerIds(found);
    const expected = runInInjectionContext(this.injector, () => searchPage(input));
    if (!('entries' in expected) || expected.total !== found.total || expected.catalogStale !== found.catalogStale
      || expected.entries.length !== ids.length || expected.entries.some((entry, i) => entry.offer.id !== ids[i])) {
      throw new Error('Invalid search result');
    }
    return { ids, entries: expected.entries, total: expected.total, stale: expected.catalogStale };
  }

  /** `shown` holds the offers of the last answer, which a question about “it” describes again. */
  async read(query: Query, signal: AbortSignal, shown: string[] = []): Promise<Result> {
    const { intent, species, cut, harvest, state, storeId, maxKm, sides, single } = query;
    if (intent === 'guide' || intent === 'scope') return { ids: [], stale: false, total: 0 };
    if (intent === 'detail') return { ids: query.aboutStore ? [] : query.pick === undefined ? shown : shown.slice(query.pick, query.pick + 1), stale: false, total: 0 };
    const filters = { species, cut, harvest, state, storeId, maxKm };
    const byPrice = query.highest ? 'price-high' : 'price';
    if (sides) {
      const found = [];
      for (const side of sides) found.push(await this.search({ ...filters, limit: 1, order: byPrice, ...side }, signal));
      // One offer can be both the lowest and the highest.
      const entries = [...new Map(found.flatMap(page => page.entries).map(entry => [entry.offer.id, entry])).values()];
      const missing = found.flatMap((page, i) => page.entries.length ? [] : [i]);
      return { ...await this.compare(entries, found[0].stale, signal), missing, total: entries.length };
    }
    // Below a limit the list starts partway down, so the next offer is the one after what is on screen.
    const skip = query.highest && query.limit && query.skip !== undefined ? await this.placeOf(shown.at(-1), { ...filters, order: byPrice }, signal) ?? query.skip : query.skip;
    const input = { ...filters, limit: 2, offset: skip, order: intent === 'closest' ? 'drive' : byPrice };
    let used: object = single ? { ...input, cut: 'portion' } : input;
    let found = await this.search(used, signal);
    // Frozen packs are filed by pack, whatever the cut inside, so “frozen fillets” has to look past the cut.
    let relaxed = !found.total && (!!single || (state === 'frozen' && (cut === 'fillet' || cut === 'portion')));
    if (relaxed) found = await this.search(used = { ...input, cut: undefined }, signal);
    // The same goes for “wild fillets”, where the only ones on sale may be in a frozen pack.
    let packs = false;
    if (!found.total && !relaxed && !state && (cut === 'fillet' || cut === 'portion')) {
      const inPacks = { ...input, cut: undefined, state: 'frozen' };
      const frozen = await this.search(inPacks, signal);
      packs = relaxed = frozen.total > 0;
      if (packs) {
        found = frozen;
        used = inPacks;
      }
    }
    if (query.away && !found.stale) {
      const named = query.away === true ? undefined : query.away;
      const next = await this.otherStore(used, named ? -1 : skip ?? 0, named, signal);
      if (next === undefined) return { ids: shown.slice(-1), stale: false, total: found.total, relaxed, packs, alone: true, moved: { intent: 'price', skip: undefined } };
      if (!next) return { ids: found.ids.slice(0, 1), stale: false, total: found.total, relaxed, packs, moved: { intent: 'price', skip: undefined } };
      const page = await this.search({ ...used, offset: next - 1 }, signal);
      return { ...await this.compare(page.entries, page.stale, signal), total: page.total, relaxed, packs, moved: { intent: 'compare', skip: next - 1 } };
    }
    const { ids, stale, total } = found;
    if (intent !== 'compare') return { ids: ids.slice(0, 1), stale, total, relaxed, packs };
    return { ...await this.compare(found.entries, stale, signal), total, relaxed, packs };
  }

  /** How far down the list an offer is. */
  private async placeOf(id: string | undefined, filters: object, signal: AbortSignal): Promise<number | undefined> {
    for (let offset = 0; id; offset += 10) {
      const { ids, total } = await this.search({ ...filters, limit: 10, offset }, signal);
      if (ids.includes(id)) return offset + ids.indexOf(id);
      if (offset + 10 >= total) break;
    }
    return undefined;
  }

  /** The place of the first offer after `at` from a store that the offers up to `at` did not name. */
  private async otherStore(filters: object, at: number, named: string | undefined, signal: AbortSignal): Promise<number | undefined> {
    const seen = new Set(named ? [named] : []);
    for (let offset = 0; ; offset += 10) {
      const { entries, total } = await this.search({ ...filters, limit: 10, offset }, signal);
      for (const [i, { store }] of entries.entries()) {
        if (offset + i <= at) seen.add(store.id);
        else if (!seen.has(store.id)) return offset + i;
      }
      if (offset + 10 >= total) return undefined;
    }
  }

  private async compare(entries: Ranked[], stale: boolean, signal: AbortSignal): Promise<Omit<Result, 'total'>> {
    const ids = entries.map(entry => entry.offer.id);
    if (ids.length < 2 || stale) return { ids: ids.slice(0, 1), stale };
    const comparison = await this.call('compare_salmon_offers', { offerIds: ids }, signal);
    const compared = offerIds(comparison);
    const cheapest = comparison.cheapestIds;
    const { cheapestIds } = buildComparison(entries);
    if (compared.length !== ids.length || compared.some((id, i) => ids[i] !== id)
      || !Array.isArray(cheapest) || cheapest.length !== cheapestIds.size || ![...cheapestIds].every(id => cheapest.includes(id))) {
      throw new Error('Invalid comparison');
    }
    return { ids, stale: comparison.catalogStale, cheapestIds: cheapest };
  }
}

function offerIds(result: { status: string; catalogStale: boolean; offers: { offerId: string }[] }): string[] {
  if (result?.status !== 'ok' || !Array.isArray(result.offers) || typeof result.catalogStale !== 'boolean') {
    throw new Error('Read failed');
  }
  const ids = result.offers.map(offer => offer.offerId);
  if (new Set(ids).size !== ids.length || ids.some(id => typeof id !== 'string' || !id)) throw new Error('Invalid offer IDs');
  return ids;
}
