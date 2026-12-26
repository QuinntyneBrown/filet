import { Component, computed, inject, input } from '@angular/core';
import { CompareStore } from '../compare/compare-store';

/** Marks one offer for comparison, and unmarks it. */
@Component({
  selector: 'app-compare-button',
  templateUrl: './compare-button.html',
  styleUrl: './compare-button.scss',
})
export class CompareButton {
  readonly offerId = input.required<string>();
  /** The product and store, so that each control has its own name. */
  readonly subject = input.required<string>();

  private readonly store = inject(CompareStore);
  protected readonly pressed = computed(() => this.store.ids().includes(this.offerId()));

  protected toggle(): void {
    this.store.toggle(this.offerId());
  }
}
