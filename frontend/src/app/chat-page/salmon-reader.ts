import { Injector, inject, runInInjectionContext } from '@angular/core';
import { buildComparison } from '../domain/compare';
import { salmonReads, searchPage } from '../webmcp/salmon-tools';
import type { Query } from './query';

export interface Result {
  ids: string[];
  stale: boolean;
  total: number;
  cheapestIds?: string[];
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

  async read(query: Query, signal: AbortSignal): Promise<Result> {
    const { intent, people, topic, ...filters } = query;
    if (intent === 'guide' || intent === 'scope') return { ids: [], stale: false, total: 0 };
    const input = { ...filters, limit: 2, order: intent === 'closest' ? 'drive' : 'price' };
    const found = await this.call('search_salmon_offers', input, signal);
    signal.throwIfAborted();
    const ids = offerIds(found);
    // Validate membership, ordering and freshness before forwarding any IDs to another tool.
    const expected = runInInjectionContext(this.injector, () => searchPage(input));
    if (!('entries' in expected) || expected.total !== found.total || expected.catalogStale !== found.catalogStale
      || expected.entries.length !== ids.length || expected.entries.some((entry, i) => entry.offer.id !== ids[i])) {
      throw new Error('Invalid search result');
    }
    if (intent !== 'compare' || ids.length < 2 || found.catalogStale) {
      return { ids: ids.slice(0, 1), stale: found.catalogStale, total: found.total };
    }
    const comparison = await this.call('compare_salmon_offers', { offerIds: ids }, signal);
    const compared = offerIds(comparison);
    const cheapest = comparison.cheapestIds;
    const { cheapestIds } = buildComparison(expected.entries);
    if (compared.length !== ids.length || compared.some((id, i) => ids[i] !== id)
      || !Array.isArray(cheapest) || cheapest.length !== cheapestIds.size || ![...cheapestIds].every(id => cheapest.includes(id))) {
      throw new Error('Invalid comparison');
    }
    return { ids, stale: comparison.catalogStale, total: found.total, cheapestIds: cheapest };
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
