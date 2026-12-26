import { Component, computed, inject, input, output } from '@angular/core';
import type { Catalog, Store } from '../domain/catalog.ts';
import { unitPrices } from '../domain/conversion';
import { directionsUrls } from '../domain/directions';
import { lastCatch, selectHero } from '../domain/hero';
import { listOffers, type Listed } from '../domain/leaderboard';
import { longDate, shortDate, SPECIES_NAMES, storeName } from '../offer-row/offer-view';
import { CLOCK } from '../time/clock';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

const IN_UNIT = { lb: 'perLb', kg: 'perKg', '100g': 'per100g' } as const;

const placed = (store: Store) => {
  const { name, branch } = storeName(store);
  return branch ? `${name}, ${branch}` : name;
};

/** A chain is named as a chain; an independent shop by its own name. */
const chainOf = (store: Store) => (store.chain === 'Independent Fishmonger' ? storeName(store).name : store.chain);

const together = new Intl.ListFormat('en-CA', { style: 'long', type: 'conjunction' });

/** The Catch of the Week: the best fresh fillet deal today, or plainly that there is none (L2-001). */
@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  readonly catalog = input.required<Catalog>();
  /** The panel with no deal asks the page for the lapsed offers, or for the calculator. */
  readonly revealLapsed = output<void>();
  readonly checkSticker = output<void>();

  private readonly clock = inject(CLOCK);
  private readonly units = inject(UnitStore);

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.clock.now()));
  private readonly selection = computed(() => selectHero(this.listed()));

  private price(entry: Listed) {
    return unitPrices(entry.offer)![IN_UNIT[this.units.unit()]];
  }

  protected readonly deal = computed(() => {
    const selection = this.selection();
    if (!selection) return null;
    const { hero, alsoAt } = selection;
    const unit = this.units.unit();
    const others = [...new Set(alsoAt.filter((e) => e.store.id !== hero.store.id).map((e) => chainOf(e.store)))];
    return {
      price: this.price(hero),
      per: UNIT_NAMES[unit].per,
      unit,
      perKg: unit === 'kg' ? null : unitPrices(hero.offer)!.perKg,
      store: placed(hero.store),
      alsoAt: others.length ? together.format(others) : null,
    };
  });

  protected readonly lapsed = computed(() => {
    if (this.selection()) return null;
    const { metadata } = this.catalog();
    const last = lastCatch(this.catalog(), this.listed());
    if (!last) return { verified: longDate(metadata.verifiedDate), last: null };
    const { offer, store, status } = last;
    const name = storeName(store).name;
    return {
      verified: longDate(metadata.verifiedDate),
      last: {
        day: shortDate(metadata.verifiedDate),
        price: this.price(last),
        per: UNIT_NAMES[this.units.unit()].per,
        store: placed(store),
        name,
        lapse: status.kind === 'expired' ? `Expired ${shortDate(offer.window!.to)}` : 'Stale price',
        what: `fresh ${SPECIES_NAMES[offer.species]} fillet`,
        sourceUrl: offer.sourceUrl,
        directions: directionsUrls(store.address).google,
      },
    };
  });
}
