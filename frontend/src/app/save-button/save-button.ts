import { Component, computed, inject, input } from '@angular/core';
import { ShortlistStore } from '../shortlist/shortlist-store';

/** Writes one offer on La Mia Lista, and shows that it is there. It is taken off on the ticket, not here. */
@Component({
  selector: 'app-save-button',
  templateUrl: './save-button.html',
  styleUrl: './save-button.scss',
})
export class SaveButton {
  readonly offerId = input.required<string>();
  /** The product and store, so that each control has its own name. */
  readonly subject = input.required<string>();

  private readonly store = inject(ShortlistStore);
  protected readonly saved = computed(() => this.store.entries().some((entry) => entry.id === this.offerId()));

  protected add(): void {
    this.store.add(this.offerId());
  }
}
