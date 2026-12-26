import { DestroyRef, DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const KEY = 'filet.v1.theme';

/** Follows the system theme until the shopper chooses one, then keeps the choice. */
@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private readonly document = inject(DOCUMENT);
  private readonly query = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');
  private readonly system = signal<Theme>(this.query?.matches ? 'dark' : 'light');
  private readonly chosen = signal<Theme | null>(this.read());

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
    try {
      this.document.defaultView?.localStorage.setItem(KEY, theme);
    } catch {
      // Storage is blocked or full: the choice lasts for this visit.
    }
  }

  private apply(): void {
    this.document.documentElement.setAttribute('data-theme', this.theme());
  }

  private read(): Theme | null {
    try {
      const value = this.document.defaultView?.localStorage.getItem(KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }
}
