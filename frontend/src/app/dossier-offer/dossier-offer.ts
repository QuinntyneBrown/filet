import { RouterLink } from '@angular/router';
import { Component, input, output } from '@angular/core';
import { CompareButton } from '../compare-button/compare-button';
import type { OfferView } from '../offer-row/offer-view';

import { SaveButton } from '../save-button/save-button';
import { ProofButton } from '../proof-button/proof-button';
/** One offer in a store's dossier: the store is already named, so the product leads. */
@Component({
  selector: 'li[app-dossier-offer]',
  imports: [ProofButton, RouterLink, SaveButton, CompareButton],
  templateUrl: './dossier-offer.html',
  styleUrl: './dossier-offer.scss',
  host: {
    class: 'deal',
    '[class.deal--stale]': 'lapsed()',
    '[attr.data-offer]': 'offer().id',
  },
})
export class DossierOffer {
  readonly offer = input.required<OfferView>();
  readonly lapsed = input(false);
  readonly explain = output<HTMLElement>();

  protected explainScore(event: Event): void {
    this.explain.emit(event.currentTarget as HTMLElement);
  }
}
