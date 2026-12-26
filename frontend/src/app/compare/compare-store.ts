import { Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import { compareCodec } from '../core/codecs';
import { DeviceStorage } from '../core/device-storage';
import { ToastStore } from '../toasts/toast-store';

export const COMPARE_LIMIT = 3;

const REFUSED = 'Compare up to 3 offers. Remove one first.';
const ADDED = 'Added to compare.';

/** Stored text is untrusted: only ids are kept, each once, and no more than the limit (L2-041.3). */
const clean = (stored: unknown[]) => [...new Set(stored.filter((id): id is string => typeof id === 'string'))];

/** The offers marked for comparison, in the order they were marked. Only ids are held (L2-024). */
@Injectable({ providedIn: 'root' })
export class CompareStore {
  private readonly storage = inject(DeviceStorage);
  private readonly toasts = inject(ToastStore);
  private readonly catalog = inject(CatalogRepository);
  private readonly selected = signal(clean(this.storage.read(compareCodec)));

  readonly ids = computed(() => this.selected().slice(0, COMPARE_LIMIT));
  readonly count = computed(() => this.ids().length);
  /** How many saved offers turned out to be gone from the price list. */
  readonly dropped = signal(0);

  constructor() {
    // Ids are only judged against a catalog that loaded: a failed load keeps the selection.
    effect(() => {
      const state = this.catalog.state();
      if (state.kind !== 'ready') return;
      const listed = new Set(state.catalog.offers.map((offer) => offer.id));
      untracked(() => this.prune(listed));
    });
  }

  has(id: string): boolean {
    return this.ids().includes(id);
  }

  toggle(id: string): void {
    if (this.has(id)) this.remove(id);
    else this.add(id);
  }

  add(id: string): 'added' | 'full' | 'present' {
    if (this.has(id)) return 'present';
    if (this.count() >= COMPARE_LIMIT) {
      this.toasts.show({ text: REFUSED, tone: 'warn' });
      return 'full';
    }
    this.save([...this.ids(), id]);
    this.toasts.show({ text: ADDED, tone: 'good', link: { label: 'Compare', path: '/compare' } });
    return 'added';
  }

  remove(id: string): void {
    this.save(this.ids().filter((other) => other !== id));
  }

  clear(): void {
    this.save([]);
  }

  private prune(listed: Set<string>): void {
    const all = this.selected();
    const known = all.filter((id) => listed.has(id));
    const kept = known.slice(0, COMPARE_LIMIT);
    this.dropped.set(all.length - known.length || this.dropped());
    const stored = this.storage.read(compareCodec);
    if (stored.length !== kept.length || kept.some((id, i) => stored[i] !== id)) this.save(kept);
  }

  private save(ids: string[]): void {
    // Neither message is true any more once the selection has changed.
    this.toasts.dismiss(REFUSED);
    if (ids.length < this.count()) this.toasts.dismiss(ADDED);
    this.selected.set(ids);
    this.storage.write(compareCodec, ids);
  }
}
