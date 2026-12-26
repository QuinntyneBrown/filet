import { Component, computed, inject, input, signal } from '@angular/core';
import type { Catalog } from '../domain/catalog.ts';
import { board, listOffers, unpricedStores } from '../domain/leaderboard';
import { OfferRow } from '../offer-row/offer-row';
import { offerView } from '../offer-row/offer-view';
import { UnpricedStores } from '../unpriced-stores/unpriced-stores';
import { CLOCK } from '../time/clock';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

/** The salmon offers that apply now, and on request those that have lapsed. */
@Component({
  selector: 'app-leaderboard',
  imports: [OfferRow, UnpricedStores],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss',
})
export class Leaderboard {
  readonly catalog = input.required<Catalog>();

  private readonly clock = inject(CLOCK);

  private readonly units = inject(UnitStore);
  protected readonly per = computed(() => UNIT_NAMES[this.units.unit()].per);

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.clock.now()));

  /** Lapsed offers stay out of sight until asked for. Not stored: the next visit starts without them. */
  protected readonly showLapsed = signal(false);

  protected readonly unpriced = computed(() => unpricedStores(this.listed(), this.catalog().stores));

  protected readonly rows = computed(() => {
    const { ranked, unranked, lapsed } = board(this.listed());
    const unit = this.units.unit();
    return {
      ranked: ranked.map((entry) => offerView(entry, entry.rank, unit)),
      unranked: unranked.map((entry) => offerView(entry, null, unit)),
      lapsed: lapsed.map((entry) => offerView(entry, null, unit)),
    };
  });
}
