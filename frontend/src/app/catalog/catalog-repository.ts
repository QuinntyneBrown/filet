import { Injectable, signal } from '@angular/core';
import type { Catalog } from '../domain/catalog.ts';
import { CATALOG_URL } from './catalog-manifest';
import { parseCatalog } from './parse-catalog';

export type CatalogState =
  | { kind: 'loading' }
  | { kind: 'ready'; catalog: Catalog; rejected: string[] }
  | { kind: 'error'; reason: 'load' | 'version' | 'offline' };

/** After this long without an answer the load has failed (L2-046). */
const TIMEOUT_MS = 10_000;

/** How long the first render waits for a catalog that is already on its way (L2-052). */
const FIRST_RENDER_MS = 100;

/** Fetches this site's own catalog file and publishes what survived checking. */
@Injectable({ providedIn: 'root' })
export class CatalogRepository {
  private readonly current = signal<CatalogState>({ kind: 'loading' });
  readonly state = this.current.asReadonly();

  /**
   * Resolves when the first answer is in, or soon after if it is slow. The catalog is preloaded, so it is usually
   * there: the first paint then shows the catch itself, not a skeleton replaced a moment later in a second long task.
   */
  readonly soon: Promise<void> = Promise.race([
    this.reload(),
    new Promise<void>((done) => setTimeout(done, FIRST_RENDER_MS)),
  ]);

  /** Asks again without reloading the page. */
  async reload(): Promise<void> {
    this.current.set({ kind: 'loading' });
    const answer = await this.load();
    this.current.set(answer);
    if (answer.kind === 'error' && answer.reason === 'offline') this.retryOnReturn();
  }

  private waiting = false;

  /** One try when the connection comes back, however many failures asked for it (L2-046.3). */
  private retryOnReturn(): void {
    if (this.waiting) return;
    this.waiting = true;
    window.addEventListener(
      'online',
      () => {
        this.waiting = false;
        if (this.current().kind === 'error') void this.reload();
      },
      { once: true },
    );
  }

  /** One line for whoever reads the console: what failed, and nothing that was in the answer (L2-059.3). */
  private failed(why: string, reason: 'load' | 'version' = 'load'): CatalogState {
    console.warn(`filet: the price catalog did not load (${why})`);
    return { kind: 'error', reason: navigator.onLine ? reason : 'offline' };
  }

  private async load(): Promise<CatalogState> {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(CATALOG_URL, { signal: abort.signal });
      if (!response.ok) return this.failed(`HTTP ${response.status}`);
      const parsed = parseCatalog(await response.json());
      if (parsed.kind === 'ok') return { kind: 'ready', catalog: parsed.catalog, rejected: parsed.rejected };
      return parsed.kind === 'version' ? this.failed('unsupported schema version', 'version') : this.failed('the file is not a catalog');
    } catch (error) {
      return this.failed(abort.signal.aborted ? 'no answer in 10 seconds' : error instanceof SyntaxError ? 'the file is not JSON' : 'the request failed');
    } finally {
      clearTimeout(timer);
    }
  }
}
