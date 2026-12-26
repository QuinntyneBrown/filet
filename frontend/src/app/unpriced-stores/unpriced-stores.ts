import { Component, computed, input } from '@angular/core';
import { injectOpenDossier } from '../core/open-dossier';
import type { Unpriced } from '../domain/leaderboard';
import { longDate, shortDate, storeName } from '../offer-row/offer-view';

const REASON: Record<Unpriced['reason'], (date: string) => string> = {
  none: () => 'No verified price',
  expired: (date) => `Last verified flyer expired ${shortDate(date)}`,
  stale: (date) => `Last price is stale, verified ${shortDate(date)}`,
  upcoming: (date) => `No current price, next flyer starts ${shortDate(date)}`,
};

/** Audited stores with no price to show, and why. No figure appears here (L2-005). */
@Component({
  selector: 'app-unpriced-stores',
  templateUrl: './unpriced-stores.html',
  styleUrl: './unpriced-stores.scss',
})
export class UnpricedStores {
  readonly stores = input.required<Unpriced[]>();

  protected readonly openDossier = injectOpenDossier();

  protected readonly entries = computed(() =>
    this.stores().map((entry) => ({
      id: entry.store.id,
      name: storeName(entry.store).name,
      outside: !entry.store.inMississauga,
      reason: REASON[entry.reason]('date' in entry ? entry.date : ''),
      checked: longDate(entry.store.verifiedDate),
      note: entry.reason === 'none' ? entry.store.auditNote : null,
    })),
  );
}
