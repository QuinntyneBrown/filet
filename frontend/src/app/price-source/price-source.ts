import { Component, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import type { Offer } from '../domain/catalog.ts';
import { formatCad, unitPrices } from '../domain/conversion';
import { isAnomaly, listOffers, type Listed } from '../domain/leaderboard';
import { torontoDate } from '../domain/offer-status';
import { longDate, offerView, shortDate } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';
import { PriceSourceStore } from './price-source-store';

const cents = (dollars: number) => formatCad({ num: BigInt(Math.round(dollars * 100)), den: 1n });

/** When the price applies, as the stamp on the ticket says it. */
function stamp({ offer, status }: Listed, checked: string): { when: string; rule: string; lapsed: boolean } {
  const { window } = offer;
  if (status.kind === 'stale') {
    return { when: `Stale, verified ${longDate(checked)}`, rule: 'Do not expect this price without asking.', lapsed: true };
  }
  if (!window) return { when: `Counter price, verified ${shortDate(checked)}`, rule: 'No flyer end date. Stale after 7 days.', lapsed: false };
  if (status.kind === 'expired') return { when: `Expired ${shortDate(window.to)}`, rule: 'Do not expect this price.', lapsed: true };
  if (status.kind === 'upcoming') return { when: `Starts ${shortDate(window.from)}`, rule: 'Flyer price, not yet on sale.', lapsed: false };
  const when = status.kind === 'endsToday' ? `Ends tonight, ${shortDate(window.to)}` : `Ends ${shortDate(window.to)}`;
  return { when, rule: 'Flyer price, good to midnight Toronto time', lapsed: false };
}

/** The advertised price worked through to $/kg. */
function arithmetic(offer: Offer, perKg: string): string {
  const price = cents(offer.price);
  if (offer.basis === 'lb') return `${price} ÷ 0.4536 kg = ${perKg} per kg`;
  if (offer.basis === 'kg') return `${price} per kg, as advertised`;
  if (offer.basis === '100g') return `${price} × 10 = ${perKg} per kg`;
  const grams = offer.packageGrams!.min;
  return `${price} ÷ ${(grams / 1000).toFixed(3)} kg = ${perKg} per kg`;
}

/** Where one price came from: what was advertised, the arithmetic and when it was checked (L2-029). */
@Component({
  selector: 'app-price-source',
  templateUrl: './price-source.html',
  styleUrl: './price-source.scss',
})
export class PriceSource {
  private readonly repository = inject(CatalogRepository);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  protected readonly source = inject(PriceSourceStore);

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  /** Set when the proof image could not be fetched. */
  protected readonly imageFailed = signal(false);

  protected readonly view = computed(() => {
    const state = this.repository.state();
    if (state.kind !== 'ready') return null;
    const listed = listOffers(state.catalog.offers, state.catalog.stores, this.time.asOf()).find((entry) => entry.offer.id === this.source.offerId());
    if (!listed) return null;
    const { offer, status } = listed;
    const unit = this.units.unit();
    const view = offerView(listed, unit);
    const checked = torontoDate(Date.parse(offer.verifiedAt));
    const metric = offer.printedMetric;
    const flyer = offer.verification.includes('flyer');
    return {
      product: offer.productName,
      store: view.store,
      anomaly: isAnomaly(offer),
      stamp: stamp(listed, checked),
      amount: view.amount,
      per: view.weighed ? UNIT_NAMES[unit].per : 'as sold',
      advertisedHeading: flyer ? 'What the store advertised' : 'What the store listed',
      advertised: view.advertised.replace(/^Advertised /, ''),
      printed: metric ? `${flyer ? 'Printed on flyer' : 'Printed by the store'}: ${metric}.` : null,
      notes: [offer.caveat, offer.memberCondition].filter((note): note is string => !!note),
      extra: [view.loyalty, view.packRange].filter((line): line is string => !!line),
      arithmetic: view.weighed ? arithmetic(offer, unitPrices(offer)!.perKg) : 'No package weight is published, so no price per kilogram is worked out.',
      checked: longDate(checked),
      age: status.ageDays > 7 ? `${status.ageDays} days ago` : null,
      site: offer.sourceUrl ? new URL(offer.sourceUrl).hostname.replace(/^www\./, '') : null,
      image: offer.proofImage ?? null,
      imageAlt: `Price as advertised for ${offer.productName}, ${view.store}`,
      sourceUrl: offer.sourceUrl,
      sourceLabel: `Open the source for ${offer.productName} at ${view.store}`,
    };
  });

  constructor() {
    afterNextRender(() => this.dialog()?.nativeElement.showModal());
  }

  /** Closing the element fires its close event, which Escape does too; focus goes back to what opened it. */
  protected close(): void {
    this.dialog()?.nativeElement.close();
  }

  protected closeOnBackdrop(event: Event): void {
    if (event.target === this.dialog()?.nativeElement) this.close();
  }
}
