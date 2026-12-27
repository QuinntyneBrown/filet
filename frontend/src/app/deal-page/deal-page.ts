import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import type { Offer } from '../domain/catalog.ts';
import { formatCad, unitPrices } from '../domain/conversion';
import { scoreAll } from '../domain/il-taglio';
import { isAnomaly, listOffers, type Listed } from '../domain/leaderboard';
import { torontoDate } from '../domain/offer-status';
import { LoadError } from '../load-error/load-error';
import { LoadingSkeleton } from '../loading-skeleton/loading-skeleton';
import { ManualCopy } from '../manual-copy/manual-copy';
import { capital, CUT_NAMES, longDate, offerView, SPECIES_NAMES } from '../offer-row/offer-view';
import { ScoreDialog } from '../score-dialog/score-dialog';
import { buildShareData, type ShareData } from '../share/share-data';
import { pasteable, ShareService } from '../share/share-service';
import { TimeStore } from '../time/time-store';
import { ToastStore } from '../toasts/toast-store';
import { UnitStore } from '../units/unit-store';
import { ProofButton } from '../proof-button/proof-button';

const cents = (dollars: number) => formatCad({ num: BigInt(Math.round(dollars * 100)), den: 1n });

/** The advertised price worked through to $/kg, so the flyer's unit cannot mislead. */
function sum(offer: Offer): string {
  const unit = offer.advertisedUnit.replace(/\s*\(.*\)$/, '');
  const grams = offer.packageGrams;
  const divisor = unit === 'lb' ? ' ÷ 0.4536 kg' : grams && grams.min === grams.max && unit !== 'kg' ? ` ÷ ${(grams.min / 1000).toFixed(3)} kg` : '';
  return `${cents(offer.price)} per ${unit}${divisor}`;
}

/** The window in dates: a shared message may be read on another day than it was sent. */
function validity({ offer, status }: Listed): string {
  const anomaly = isAnomaly(offer) ? '. Online anomaly, confirm in store' : '';
  if (status.kind === 'stale') return `Stale price${anomaly}`;
  const window = offer.window;
  if (!window) return `Counter price, no end date published${anomaly}`;
  if (status.kind === 'expired') return `Expired ${longDate(window.to)}${anomaly}`;
  if (status.kind === 'upcoming') return `Starts ${longDate(window.from)}${anomaly}`;
  return `Valid ${longDate(window.from)} to ${longDate(window.to)}${anomaly}`;
}

/** One offer on its own card, with its proof and a way to send it (L2-027). */
@Component({
  selector: 'app-deal-page',
  imports: [ProofButton, LoadError, LoadingSkeleton, ManualCopy, RouterLink, ScoreDialog],
  templateUrl: './deal-page.html',
  styleUrl: './deal-page.scss',
})
export class DealPage {
  private readonly repository = inject(CatalogRepository);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly shares = inject(ShareService);
  private readonly toasts = inject(ToastStore);
  private readonly document = inject(DOCUMENT);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });

  protected readonly state = this.repository.state;
  protected readonly errorReason = computed(() => {
    const state = this.state();
    return state.kind === 'error' ? state.reason : 'load';
  });

  private readonly listed = computed(() => {
    const state = this.state();
    return state.kind === 'ready' ? listOffers(state.catalog.offers, state.catalog.stores, this.time.asOf()) : [];
  });

  /** The address is untrusted: it is only ever compared with the ids we hold (L2-056.2). */
  private readonly entry = computed(() => this.listed().find((entry) => entry.offer.id === this.params().get('id')));
  private readonly score = computed(() => {
    const entry = this.entry();
    return entry && scoreAll(this.listed()).get(entry.offer.id);
  });

  protected readonly deal = computed(() => {
    const entry = this.entry();
    if (!entry) return null;
    const { offer, store, status } = entry;
    const view = offerView(entry, this.units.unit(), this.score());
    const units = unitPrices(offer);
    const verified = longDate(torontoDate(Date.parse(offer.verifiedAt)));
    return {
      ...view,
      address: store.address,
      status: view.badges[0],
      caveats: view.badges.slice(1),
      species: SPECIES_NAMES[offer.species],
      cut: capital(CUT_NAMES[offer.format]),
      sum: units && { advertised: sum(offer), perKg: units.perKg, serving: units.perServing },
      lapsed:
        status.kind === 'expired'
          ? { title: 'This deal has expired.', text: `It ended on ${longDate(offer.window!.to)}. Do not expect this price.` }
          : status.kind === 'stale'
            ? { title: 'This price is stale.', text: `It was last verified on ${verified}. Confirm it at the counter.` }
            : status.kind === 'upcoming'
              ? { title: 'This deal has not started.', text: `It starts on ${longDate(offer.window!.from)}.` }
              : null,
      share: {
        product: offer.productName,
        store: view.store,
        price: (view.weighed ? `${view.amount}/${this.units.unit()}` : `${view.amount} as sold`) + (view.condition ? ` (${view.condition})` : ''),
        validity: validity(entry),
        verifiedOn: verified,
      },
    };
  });

  /** The text to copy by hand, while that is the only way left. */
  protected readonly manual = signal('');
  protected readonly explaining = signal(false);

  protected readonly subject = computed(() => {
    const entry = this.entry();
    return entry ? { entry, score: this.score() } : null;
  });

  protected async share(): Promise<void> {
    const deal = this.deal();
    if (!deal) return;
    // The card's own address, with nothing carried over from how this visitor reached it.
    const url = new URL(`deal/${deal.id}`, this.document.baseURI).href;
    const data: ShareData = buildShareData(deal.share, url);
    const outcome = await this.shares.share(data);
    if (outcome === 'copied') this.toasts.show({ text: 'Copied.', tone: 'good' });
    if (outcome === 'manual') this.manual.set(pasteable(data));
  }

  protected closeManual(): void {
    this.manual.set('');
    this.host.nativeElement.querySelector<HTMLElement>('[data-share]')?.focus();
  }

  protected closeScore(): void {
    this.explaining.set(false);
    this.host.nativeElement.querySelector<HTMLElement>('.score')?.focus();
  }

  protected retry(): void {
    void this.repository.reload();
  }
}
