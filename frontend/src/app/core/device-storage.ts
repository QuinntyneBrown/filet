import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { CODECS, type Codec } from './codecs';

/** Every value is stored with the schema version it was written in. */
const VERSION = 1;

/** The only code that reads or writes localStorage. It never throws. */
@Injectable({ providedIn: 'root' })
export class DeviceStorage {
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly memory = new Map<string, unknown>();
  /** Keys whose stored content could not be read and was put back to its default on this visit. */
  readonly reset: Codec<unknown>[] = [];

  private readonly blocked = signal(false);
  /** Set once the browser has refused to read or keep something: choices then last only for this visit. */
  readonly unavailable = this.blocked.asReadonly();

  private readonly watchers = new Map<string, () => void>();

  constructor() {
    for (const codec of CODECS) this.load(codec);
    // Another tab changed a value: this one takes it up (L2-039.2). A null key means everything was cleared.
    this.window?.addEventListener('storage', (event) => {
      for (const codec of CODECS) {
        if (event.key !== null && event.key !== codec.key) continue;
        const value = event.newValue === null ? codec.fallback : decode(codec, event.newValue);
        if (value === undefined) continue;
        this.memory.set(codec.key, value);
        this.watchers.get(codec.key)?.();
      }
    });
  }

  /** Called when another tab changes this value. */
  watch(codec: Codec<unknown>, changed: () => void): void {
    this.watchers.set(codec.key, changed);
  }

  read<T>(codec: Codec<T>): T {
    return this.memory.has(codec.key) ? (this.memory.get(codec.key) as T) : codec.fallback;
  }

  /** False when the browser would not keep it; the value still applies for this visit. */
  write<T>(codec: Codec<T>, value: T): boolean {
    this.memory.set(codec.key, value);
    try {
      this.window!.localStorage.setItem(codec.key, JSON.stringify({ v: VERSION, value }));
      return true;
    } catch {
      this.refused();
      return false;
    }
  }

  /** Whether anything is held under this key. */
  holds(codec: Codec<unknown[]>): boolean {
    return this.read(codec).length > 0;
  }

  /** Said once, and without what was being stored (L2-059.3). */
  private refused(): void {
    if (this.blocked()) return;
    console.warn('filet: choices cannot be saved on this device (storage is blocked or full)');
    this.blocked.set(true);
  }

  private load(codec: Codec<unknown>): void {
    let raw: string | null;
    try {
      raw = this.window!.localStorage.getItem(codec.key);
    } catch {
      this.refused();
      return;
    }
    if (raw === null) return;
    const value = decode(codec, raw);
    if (value === undefined) {
      this.write(codec, codec.fallback);
      this.reset.push(codec);
    } else if (JSON.stringify({ v: VERSION, value }) === raw) {
      this.memory.set(codec.key, value);
    } else {
      // Entries were left out: the store is rewritten without them, so the repair happens once.
      this.write(codec, value);
    }
  }
}

function decode<T>(codec: Codec<T>, raw: string): T | undefined {
  try {
    const stored: unknown = JSON.parse(raw);
    if (!stored || typeof stored !== 'object' || !('v' in stored) || stored.v !== VERSION || !('value' in stored)) return undefined;
    return codec.decode(stored.value);
  } catch {
    return undefined;
  }
}
