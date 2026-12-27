import { Component, inject, input } from '@angular/core';
import { PriceSourceStore } from '../price-source/price-source-store';

/** The control beside a price that opens where it came from. */
@Component({
  selector: 'app-proof-button',
  templateUrl: './proof-button.html',
  styleUrl: './proof-button.scss',
})
export class ProofButton {
  readonly offerId = input.required<string>();
  /** The offer in words, so that one "Proof" can be told from another. */
  readonly subject = input.required<string>();

  protected readonly source = inject(PriceSourceStore);
}
