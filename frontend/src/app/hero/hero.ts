import { RouterLink } from '@angular/router';
import { Component, computed, inject, input, output } from '@angular/core';
import { injectOpenDossier } from '../core/open-dossier';
import type { Catalog, Format, Offer, Store } from '../domain/catalog.ts';
import { convert, unitPrices } from '../domain/conversion';
import { directionsUrls } from '../domain/directions';
import { lastCatch, selectHero } from '../domain/hero';
import { listOffers, type Listed } from '../domain/leaderboard';
import { longDate, shortDate, SPECIES_NAMES, storeName } from '../offer-row/offer-view';
import { torontoDate } from '../domain/offer-status';
import { CompareButton } from '../compare-button/compare-button';
import { Countdown } from '../countdown/countdown';
import { TimeStore } from '../time/time-store';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

const IN_UNIT = { lb: 'perLb', kg: 'perKg', '100g': 'per100g' } as const;

const placed = (store: Store) => {
  const { name, branch } = storeName(store);
  return branch ? `${name}, ${branch}` : name;
};

/** A chain is named as a chain; an independent shop by its own name. */
const chainOf = (store: Store) => (store.chain === 'Independent Fishmonger' ? storeName(store).name : store.chain);

const capital = (text: string) => text[0].toUpperCase() + text.slice(1);

const CUTS: Partial<Record<Format, string>> = { fresh_side: 'side', sashimi_grade_fillet: 'sashimi-grade fillet' };

/** Cut, species and harvest. Fish labelled frozen is never called fresh. */
function badges(offer: Offer): string[] {
  const cut = CUTS[offer.format] ?? 'fillet';
  const fresh = offer.freshness === 'fresh';
  return [
    fresh ? `Fresh ${cut}` : capital(cut),
    ...(fresh ? [] : [offer.freshness === 'frozen' ? 'Frozen' : 'Frozen or previously frozen']),
    SPECIES_NAMES[offer.species],
    ...(offer.speciesConfirmed ? [] : ['Species not confirmed']),
    offer.harvest === 'unspecified' ? 'Harvest not stated' : capital(offer.harvest),
  ];
}

const dollars = (amount: number) => `$${amount.toFixed(2)}`;

const together = new Intl.ListFormat('en-CA', { style: 'long', type: 'conjunction' });

import { SaveButton } from '../save-button/save-button';
import { ProofButton } from '../proof-button/proof-button';
/** The Catch of the Week: the best fresh fillet deal today, or plainly that there is none (L2-001). */
@Component({
  selector: 'app-hero',
  imports: [ProofButton, RouterLink, SaveButton, CompareButton, Countdown],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  readonly catalog = input.required<Catalog>();
  /** The panel with no deal asks the page for the lapsed offers, or for the calculator. */
  readonly revealLapsed = output<void>();
  readonly checkSticker = output<void>();

  protected readonly openDossier = injectOpenDossier();

  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.time.asOf()));
  private readonly selection = computed(() => selectHero(this.listed()));

  private price(entry: Listed) {
    return unitPrices(entry.offer)![IN_UNIT[this.units.unit()]];
  }

  protected readonly deal = computed(() => {
    const selection = this.selection();
    if (!selection) return null;
    const { hero, alsoAt, saving, count } = selection;
    const { offer, store } = hero;
    const name = storeName(store).name;
    const verified = torontoDate(Date.parse(offer.verifiedAt));
    const unit = this.units.unit();
    const others = [...new Set(alsoAt.filter((e) => e.store.id !== hero.store.id).map((e) => chainOf(e.store)))];
    return {
      id: offer.id,
      storeId: store.id,
      price: this.price(hero),
      per: UNIT_NAMES[unit].per,
      unit,
      perKg: unit === 'kg' ? null : unitPrices(offer)!.perKg,
      store: placed(store),
      name,
      alsoAt: others.length ? together.format(others) : null,
      saving: saving && { percent: saving.percent, median: `${convert(saving.median)[IN_UNIT[unit]]}/${unit}`, count },
      product: offer.productName,
      origin: offer.origin ?? 'Origin not stated',
      badges: badges(offer),
      drive: `${store.driveMin.min}–${store.driveMin.max} min drive (estimate)`,
      serving: `${unitPrices(offer)!.perServing} / 170g`,
      advertised: `${dollars(offer.price)} per ${offer.advertisedUnit.replace(/\s*\(.*\)$/, '')}`,
      condition: offer.memberCondition ?? null,
      end: offer.window?.to ?? null,
      expiresAt: hero.status.expiresAt,
      lastDay: hero.status.kind === 'endsToday',
      checkedAt: Date.parse(offer.verifiedAt),
      directions: directionsUrls(store.address),
      verified: shortDate(verified),
      verifiedOn: longDate(verified),
      sourceUrl: offer.sourceUrl,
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
        id: offer.id,
        product: offer.productName,
        condition: offer.memberCondition ?? null,
        verifiedOn: longDate(torontoDate(Date.parse(offer.verifiedAt))),
        lapse: status.kind === 'expired' ? `Expired ${shortDate(offer.window!.to)}` : 'Stale price',
        what: `fresh ${SPECIES_NAMES[offer.species]} fillet`,
        sourceUrl: offer.sourceUrl,
        directions: directionsUrls(store.address).google,
      },
    };
  });
}
