import { DestroyRef, DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';

import { themeCodec, type Theme } from '../core/codecs';
import { DeviceStorage } from '../core/device-storage';

export type { Theme };

/** Follows the system theme until the shopper chooses one, then keeps the choice. */
@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private readonly document = inject(DOCUMENT);
  private readonly storage = inject(DeviceStorage);
  private readonly query = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');
  private readonly system = signal<Theme>(this.query?.matches ? 'dark' : 'light');
  private readonly chosen = signal<Theme | null>(this.storage.read(themeCodec));

  readonly theme = computed(() => this.chosen() ?? this.system());

  constructor() {
    const follow = (event: MediaQueryListEvent) => {
      this.system.set(event.matches ? 'dark' : 'light');
      this.apply();
    };
    this.query?.addEventListener('change', follow);
    inject(DestroyRef).onDestroy(() => this.query?.removeEventListener('change', follow));
    this.apply();
  }

  choose(theme: Theme): void {
    this.chosen.set(theme);
    this.apply();
    this.storage.write(themeCodec, theme);
  }

  private apply(): void {
    this.document.documentElement.setAttribute('data-theme', this.theme());
  }
}
