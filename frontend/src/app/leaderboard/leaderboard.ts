import { Component, computed, inject, input } from '@angular/core';
import type { Catalog } from '../domain/catalog.ts';
import { board, listOffers, unpricedStores } from '../domain/leaderboard';
import { OfferRow } from '../offer-row/offer-row';
import { offerView } from '../offer-row/offer-view';
import { UnpricedStores } from '../unpriced-stores/unpriced-stores';
import { CLOCK } from '../time/clock';

/** The list of salmon offers that apply now. */
@Component({
  selector: 'app-leaderboard',
  imports: [OfferRow, UnpricedStores],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss',
})
export class Leaderboard {
  readonly catalog = input.required<Catalog>();

  private readonly clock = inject(CLOCK);

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.clock.now()));

  protected readonly unpriced = computed(() => unpricedStores(this.listed(), this.catalog().stores));

  protected readonly rows = computed(() => {
    const { ranked, unranked } = board(this.listed());
    return {
      ranked: ranked.map((entry) => offerView(entry, entry.rank)),
      unranked: unranked.map((entry) => offerView(entry, null)),
    };
  });
}
