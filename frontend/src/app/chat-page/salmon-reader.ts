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
    if (sides) {
      const found = [];
      for (const side of sides) found.push(await this.search({ ...filters, ...side, limit: 1, order: 'price' }, signal));
      const entries = found.flatMap(page => page.entries);
      const missing = found.flatMap((page, i) => page.entries.length ? [] : [i]);
      return { ...await this.compare(entries, found[0].stale, signal), missing, total: entries.length };
    }
    const input = { ...filters, limit: 2, offset: query.skip, order: intent === 'closest' ? 'drive' : 'price' };
    let found = await this.search(single ? { ...input, cut: 'portion' } : input, signal);
    // Frozen packs are filed by pack, whatever the cut inside, so “frozen fillets” has to look past the cut.
    let relaxed = !found.total && (!!single || (state === 'frozen' && (cut === 'fillet' || cut === 'portion')));
    if (relaxed) found = await this.search({ ...input, cut: undefined }, signal);
    // The same goes for “wild fillets”, where the only ones on sale may be in a frozen pack.
    let packs = false;
    if (!found.total && !relaxed && !state && (cut === 'fillet' || cut === 'portion')) {
      const frozen = await this.search({ ...input, cut: undefined, state: 'frozen' }, signal);
      packs = relaxed = frozen.total > 0;
      if (packs) found = frozen;
    }
    const { ids, stale, total } = found;
    if (intent !== 'compare') return { ids: ids.slice(0, 1), stale, total, relaxed, packs };
    return { ...await this.compare(found.entries, stale, signal), total, relaxed, packs };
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
