import { Component, computed, inject } from '@angular/core';
import { ThemeStore } from '../theme/theme-store';

@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.scss',
})
export class ThemeToggle {
  private readonly store = inject(ThemeStore);
  private readonly other = computed(() => (this.store.theme() === 'light' ? 'dark' : 'light'));

  protected readonly label = computed(() => `Theme: ${this.store.theme()}. Switch to ${this.other()}`);

  protected toggle(): void {
    this.store.choose(this.other());
  }
}
