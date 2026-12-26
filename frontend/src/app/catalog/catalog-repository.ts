import { Injectable, signal } from '@angular/core';
import type { Catalog } from '../domain/catalog.ts';
import { CATALOG_URL } from './catalog-manifest';
import { parseCatalog } from './parse-catalog';

export type CatalogState =
  | { kind: 'loading' }
  | { kind: 'ready'; catalog: Catalog; rejected: string[] }
  | { kind: 'error'; reason: 'load' | 'version' };

/** After this long without an answer the load has failed (L2-046). */
const TIMEOUT_MS = 10_000;

/** Fetches this site's own catalog file and publishes what survived checking. */
@Injectable({ providedIn: 'root' })
export class CatalogRepository {
  private readonly current = signal<CatalogState>({ kind: 'loading' });
  readonly state = this.current.asReadonly();

  constructor() {
    void this.reload();
  }

  /** Asks again without reloading the page. */
  async reload(): Promise<void> {
    this.current.set({ kind: 'loading' });
    this.current.set(await this.load());
  }

  private async load(): Promise<CatalogState> {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(CATALOG_URL, { signal: abort.signal });
      if (!response.ok) return { kind: 'error', reason: 'load' };
      const parsed = parseCatalog(await response.json());
      if (parsed.kind === 'ok') return { kind: 'ready', catalog: parsed.catalog, rejected: parsed.rejected };
      return { kind: 'error', reason: parsed.kind === 'version' ? 'version' : 'load' };
    } catch {
      return { kind: 'error', reason: 'load' };
    } finally {
      clearTimeout(timer);
    }
  }
}
