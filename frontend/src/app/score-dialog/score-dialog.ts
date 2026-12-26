import { Component, ElementRef, afterNextRender, computed, input, output, viewChild } from '@angular/core';
import { WEIGHTS, isThawed, notRatedReason, type Score } from '../domain/il-taglio';
import type { Rational } from '../domain/conversion';
import type { Listed } from '../domain/leaderboard';
import { CUT_NAMES, NOT_RATED, SPECIES_NAMES, storeName } from '../offer-row/offer-view';

/** The offer being explained; `score` is absent when it is not rated. */
export interface ScoreSubject { entry: Listed; score?: Score }

/** A component is shown to one decimal place, half up, and without a trailing zero. */
const oneDecimal = ({ num, den }: Rational) => Number((20n * num + den) / (2n * den)) / 10;

/** "How this is scored": the four weights and this offer's four components (L2-015.3). */
@Component({
  selector: 'app-score-dialog',
  templateUrl: './score-dialog.html',
  styleUrl: './score-dialog.scss',
})
export class ScoreDialog {
  readonly subject = input.required<ScoreSubject>();
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly name = computed(() => {
    const { offer, store } = this.subject().entry;
    return `${offer.productName}, ${storeName(store).name}`;
  });

  protected readonly reason = computed(() => {
    const reason = notRatedReason(this.subject().entry);
    return reason && NOT_RATED[reason];
  });

  protected readonly breakdown = computed(() => {
    const { entry: { offer, store, status }, score } = this.subject();
    if (!score) return null;
    const { n, higher, equal } = score.cohort;
    const thawed = isThawed(offer) ? ', labelled frozen or previously frozen (15 off the cut)' : '';
    return {
      total: score.total,
      parts: [
        {
          label: 'Price', weight: WEIGHTS.p, value: oneDecimal(score.p),
          why: n === 1 ? 'The only offer of its kind, so it sits in the middle' : `Beats ${higher} of ${n - 1} other offers of its kind, ${equal} tied`,
        },
        { label: 'Cut and species', weight: WEIGHTS.q, value: oneDecimal(score.q), why: `${SPECIES_NAMES[offer.species]}, ${CUT_NAMES[offer.format]}${thawed}` },
        { label: 'Proximity', weight: WEIGHTS.d, value: oneDecimal(score.d), why: `${store.drivingKm.toFixed(2)} km drive from L5A 4E6` },
        {
          label: 'Freshness of check', weight: WEIGHTS.f, value: oneDecimal(score.f),
          why: status.ageDays === 0 ? 'Verified today' : `Verified ${status.ageDays} ${status.ageDays === 1 ? 'day' : 'days'} ago`,
        },
      ],
    };
  });

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }

  /** Closing the element fires its close event, which Escape does too. */
  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected closeOnBackdrop(event: Event): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
