import { Component, computed, input, signal } from '@angular/core';
import type { OfferView } from './offer-view';

/** One offer on the board. From 768px the advertised price and serving cost have their own column. */
@Component({
  selector: 'li[app-offer-row]',
  templateUrl: './offer-row.html',
  styleUrl: './offer-row.scss',
  host: {
    class: 'ledger__row',
    '[class.ledger__row--lead]': 'lead()',
    '[class.ledger__row--stale]': 'lapsed()',
    '[attr.data-offer]': 'offer().id',
  },
})
export class OfferRow {
  readonly offer = input.required<OfferView>();
  /** The cheapest offer carries the art. */
  readonly lead = input(false);
  readonly lapsed = input(false);

  protected readonly open = signal(false);
  protected readonly detailId = computed(() => `offer-${this.offer().id}`);

  protected toggle(): void {
    this.open.update((open) => !open);
  }
}
