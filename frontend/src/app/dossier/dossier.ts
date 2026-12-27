import { DOCUMENT, Location } from '@angular/common';
import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import type { Catalog } from '../domain/catalog.ts';
import { dossierFor } from '../domain/dossier';
import { scoreAll } from '../domain/il-taglio';
import { listOffers, type Listed, type Unpriced } from '../domain/leaderboard';
import { Directions } from '../directions/directions';
import { DossierOffer } from '../dossier-offer/dossier-offer';
import { kilometres, longDate, offerView, shortDate, storeName } from '../offer-row/offer-view';
import { RouteFocus } from '../route-focus';
import { ScoreDialog } from '../score-dialog/score-dialog';
import { Toasts } from '../toasts/toasts';
import { TimeStore } from '../time/time-store';
import { UnitStore } from '../units/unit-store';

const WHY: Record<Unpriced['reason'], (date: string) => string> = {
  none: () => '',
  expired: (date) => `Last verified flyer expired ${shortDate(date)}. `,
  stale: (date) => `Last price is stale, verified ${shortDate(date)}. `,
  upcoming: (date) => `Next flyer starts ${shortDate(date)}. `,
};

const range = ({ min, max }: { min: number; max: number }) => `${min}–${max} min`;

const TABBABLE = 'a[href], button:not([disabled]), summary, [tabindex="0"]';

/** Words that make a note a statement about eating the fish raw. */
const RAW_CLAIM = /\b(sashimi|sushi)\b|usable raw/i;

/** One store, as a drawer from 768px and a bottom sheet below it (L2-020, L2-021). */
@Component({
  selector: 'app-dossier',
  imports: [Directions, DossierOffer, ScoreDialog, Toasts],
  templateUrl: './dossier.html',
  styleUrl: './dossier.scss',
})
export class Dossier {
  readonly catalog = input.required<Catalog>();
  /** Always a store of this catalog: an unknown id gets the "Store not found" view instead. */
  readonly id = input.required<string>();

  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly document = inject(DOCUMENT);
  private readonly openedInApp = inject(RouteFocus).navigatedInApp();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.time.asOf()));
  private readonly scores = computed(() => scoreAll(this.listed()));

  protected readonly view = computed(() => {
    const dossier = dossierFor(this.catalog(), this.listed(), this.id())!;
    const { store, unpriced } = dossier;
    const unit = this.units.unit();
    const offers = (list: Listed[]) => list.map((entry) => offerView(entry, unit, this.scores().get(entry.offer.id)));
    const walk = store.walkNote ? ` (or ${store.walkNote})` : '';
    return {
      ...storeName(store),
      store,
      notes: dossier.notes,
      current: offers(dossier.current),
      upcoming: offers(dossier.upcoming),
      lapsed: offers(dossier.lapsed),
      noPrice: unpriced && `${WHY[unpriced.reason]('date' in unpriced ? unpriced.date : '')}${store.auditNote}`,
      tel: `tel:${store.phone.replace(/\D/g, '')}`,
      drive: `${range(store.driveMin)} (estimate)`,
      transit: `${range(store.transitMin)}${walk} (estimate)`,
      distance: kilometres(store.drivingKm),
      verified: longDate(store.verifiedDate),
      sources: store.sourceUrls.filter((url): url is string => !!url),
      // A note about eating fish raw is the retailer's own claim, and is shown as theirs (L2-028.3).
      claim: RAW_CLAIM.test(store.tips),
    };
  });

  private readonly explaining = signal<{ id: string; opener: HTMLElement } | null>(null);

  protected readonly subject = computed(() => {
    const id = this.explaining()?.id;
    const entry = this.listed().find((listed) => listed.offer.id === id);
    return entry ? { entry, score: this.scores().get(entry.offer.id) } : null;
  });

  constructor() {
    const opener = this.document.activeElement as HTMLElement | SVGElement | null;
    const title = inject(Title);
    afterNextRender(() => {
      this.dialog().nativeElement.showModal();
      this.heading().nativeElement.focus();
      title.setTitle(`${this.view().name} · filet`);
    });
    // However it goes (the controls here, or the browser's Back), focus returns to what opened it.
    inject(DestroyRef).onDestroy(() => {
      this.dialog().nativeElement.close();
      const target = opener?.isConnected && opener !== this.document.body ? opener : this.document.querySelector<HTMLElement>('main h1');
      target?.focus({ preventScroll: true });
    });
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** The dialog closed, by its button, its backdrop or Escape: the address follows. */
  protected leave(): void {
    if (this.openedInApp) this.location.back();
    else void this.router.navigateByUrl('/', { replaceUrl: true });
  }

  protected closeOnBackdrop(event: Event): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  /** A modal dialog still lets Tab reach the browser's own controls; here it goes round instead. */
  protected trap(event: Event): void {
    const tab = event as KeyboardEvent;
    const all = [...this.dialog().nativeElement.querySelectorAll<HTMLElement>(TABBABLE)];
    const at = all.indexOf(this.document.activeElement as HTMLElement);
    const next = tab.shiftKey ? (at <= 0 ? all.at(-1) : null) : at === all.length - 1 ? all[0] : null;
    if (!next) return;
    tab.preventDefault();
    next.focus();
  }

  protected explain(id: string, opener: HTMLElement): void {
    this.explaining.set({ id, opener });
  }

  protected closeExplanation(): void {
    const opener = this.explaining()?.opener;
    this.explaining.set(null);
    opener?.focus();
  }
}
