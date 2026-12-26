import { Component, DestroyRef, computed, inject } from '@angular/core';
import { Toast } from '../toast/toast';
import { ToastStore } from './toast-store';

/** The one live region messages appear in. A modal dialog holds its own, or they would be hidden behind it. */
@Component({
  selector: 'app-toasts',
  imports: [Toast],
  templateUrl: './toasts.html',
  styleUrl: './toasts.scss',
  host: { '(document:keydown.escape)': 'store.clear()' },
})
export class Toasts {
  protected readonly store = inject(ToastStore);
  protected readonly active = computed(() => this.store.outlet() === this);

  constructor() {
    inject(DestroyRef).onDestroy(this.store.register(this));
  }
}
