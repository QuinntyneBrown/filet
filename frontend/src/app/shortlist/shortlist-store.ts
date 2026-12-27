import { Injectable, computed, inject, signal } from '@angular/core';
import { LISTA_LIMIT, listaCodec, type ListaEntry } from '../core/codecs';
import { DeviceStorage } from '../core/device-storage';
import { TimeStore } from '../time/time-store';
import { ToastStore } from '../toasts/toast-store';

export const ADDED = 'Added to La Mia Lista.';
export const PRESENT = 'Already on La Mia Lista.';
export const FULL = 'La Mia Lista holds 30 offers. Remove one first.';

interface Removed {
  entry: ListaEntry;
  at: number;
}

/** La Mia Lista: saved offers in the order added, with the last removal held until the next change (L2-026). */
@Injectable({ providedIn: 'root' })
export class ShortlistStore {
  private readonly storage = inject(DeviceStorage);
  private readonly toasts = inject(ToastStore);
  private readonly time = inject(TimeStore);
  private readonly list = signal(this.storage.read(listaCodec));
  private readonly held = signal<Removed | null>(null);

  readonly entries = this.list.asReadonly();
  readonly count = computed(() => this.list().length);
  /** The id that Undo would restore. */
  readonly undoable = computed(() => this.held()?.entry.id ?? null);

  constructor() {
    this.storage.watch(listaCodec, () => {
      this.held.set(null);
      this.list.set(this.storage.read(listaCodec));
    });
  }

  has(id: string): boolean {
    return this.list().some((entry) => entry.id === id);
  }

  add(id: string): 'added' | 'present' | 'full' {
    if (this.has(id)) {
      this.toasts.show({ text: PRESENT, tone: 'good' });
      return 'present';
    }
    if (this.count() >= LISTA_LIMIT) {
      this.toasts.show({ text: FULL, tone: 'warn' });
      return 'full';
    }
    this.save([...this.list(), { id, addedAt: new Date(this.time.now()).toISOString() }]);
    this.toasts.show({ text: ADDED, tone: 'good', link: { label: 'View', path: '/lista' } });
    return 'added';
  }

  remove(id: string): void {
    const at = this.list().findIndex((entry) => entry.id === id);
    if (at < 0) return;
    const entry = this.list()[at];
    this.save(this.list().filter((other) => other !== entry));
    this.held.set({ entry, at });
  }

  undo(): void {
    const held = this.held();
    if (!held) return;
    const list = this.list();
    this.save([...list.slice(0, held.at), held.entry, ...list.slice(held.at)]);
  }

  /** Every change ends the chance to undo the one before, and makes what was said about it untrue. */
  private save(entries: ListaEntry[]): void {
    for (const text of [ADDED, PRESENT, FULL]) this.toasts.dismiss(text);
    this.held.set(null);
    this.list.set(entries);
    this.storage.write(listaCodec, entries);
  }
}
