import { Component, ElementRef, Injector, afterNextRender, afterRenderEffect, computed, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { CatalogRepository } from '../catalog/catalog-repository';
import { Dossier } from '../dossier/dossier';
import { Radar } from '../radar/radar';
import { StoreNotFound } from '../store-not-found/store-not-found';
import { Hero } from '../hero/hero';
import { Leaderboard } from '../leaderboard/leaderboard';
import { LoadError } from '../load-error/load-error';
import { LoadingSkeleton } from '../loading-skeleton/loading-skeleton';
import { Marble } from '../marble/marble';
import { SectionError } from '../section-error/section-error';
import { TruthCalculator } from '../truth-calculator/truth-calculator';
import { storeCounts } from '../domain/leaderboard';
import { statusCounts } from '../domain/offer-status';
import { longDate } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';

@Component({
  selector: 'app-home',
  imports: [Radar, Dossier, StoreNotFound, Hero, LoadingSkeleton, LoadError, Leaderboard, Marble, TruthCalculator, SectionError],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly repository = inject(CatalogRepository);
  private readonly time = inject(TimeStore);
  private readonly injector = inject(Injector);
  private readonly region = viewChild.required<ElementRef<HTMLElement>>('region');

  // By reference name, not class: naming the classes here would put them back in the first download.
  private readonly leaderboard = viewChild<Leaderboard>('board');
  private readonly calculator = viewChild<TruthCalculator>('calculator');
  private readonly radar = viewChild<Radar>('radarView');

  /** An address ending in #radar asks for the store list before it has been scrolled to. */
  protected readonly radarWanted = signal(false);

  /** An address ending in #leaderboard asks for the list rather than the catch. */
  private readonly boardWanted = signal(false);

  private readonly route = inject(ActivatedRoute);

  /** The store named in the address, when it is a store's address. */
  protected readonly storeId = toSignal(
    inject(Router).events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.route.snapshot.firstChild?.paramMap.get('id') ?? null),
    ),
    { initialValue: this.route.snapshot.firstChild?.paramMap.get('id') ?? null },
  );

  protected readonly unknownStore = computed(() => {
    const state = this.state();
    const id = this.storeId();
    return !!id && state.kind === 'ready' && !state.catalog.stores.some((store) => store.id === id);
  });

  protected readonly state = this.repository.state;
  protected readonly dismissed = signal(false);
  /** Set after the first render, so screen readers hear the live region change. */
  private readonly rendered = signal(false);

  protected readonly announcement = computed(() => {
    if (!this.rendered()) return '';
    const kind = this.state().kind;
    return kind === 'loading' ? 'Loading verified prices' : kind === 'ready' ? 'Verified prices loaded' : '';
  });

  protected readonly errorReason = computed(() => {
    const state = this.state();
    return state.kind === 'error' ? state.reason : 'load';
  });

  protected readonly summary = computed(() => {
    const state = this.state();
    if (state.kind !== 'ready') return null;
    const { catalog, rejected } = state;
    return {
      catalog,
      ...statusCounts(catalog.offers, this.time.asOf()),
      stores: storeCounts(catalog.stores),
      verified: longDate(catalog.metadata.verifiedDate),
      rejected: rejected.length,
    };
  });

  /** What the list covers, said with it (L2-007). */
  protected readonly coverage = computed(() => {
    const summary = this.summary();
    if (!summary) return '';
    const stale = summary.stale ? `, ${summary.stale} stale` : '';
    return `Verified on ${summary.verified}: ${summary.current} offers current, ${summary.upcoming} starting soon, ${summary.expired} lapsed${stale}. ${summary.stores}.`;
  });

  /** The hero is painted before the list it can ask for, so what was asked is kept until the list is there. */
  private readonly lapsedWanted = signal(false);

  /** A browser keeps a failed import, so only a fresh page can fetch the radar again (L2-046.5). */
  protected reloadAtRadar(event: Event): void {
    event.preventDefault();
    history.replaceState(history.state, '', '/#radar');
    location.reload();
  }

  protected revealLapsed(): void {
    this.lapsedWanted.set(true);
  }

  /** The calculator is built when the browser is idle; a shopper who asks for it sooner gets it at once. */
  protected readonly calculatorWanted = signal(false);

  protected checkSticker(): void {
    this.calculatorWanted.set(true);
  }

  constructor() {
    const router = inject(Router);
    const wantsRadar = (url: string) => {
      if (url.endsWith('#radar')) this.radarWanted.set(true);
      if (url.endsWith('#leaderboard')) this.boardWanted.set(true);
      // The guide sends a shopper straight to the calculator.
      if (url.endsWith('#calculator')) this.calculatorWanted.set(true);
    };
    wantsRadar(router.url);
    router.events
      .pipe(filter((event) => event instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe((event) => wantsRadar(event.urlAfterRedirects));
    // The list above is still arriving, so the radar is scrolled to once it has its final place.
    afterRenderEffect(() => {
      const radar = this.radar();
      if (!radar || !this.radarWanted() || !this.leaderboard()?.complete()) return;
      this.radarWanted.set(false);
      radar.focusHeading();
    });
    afterRenderEffect(() => {
      const board = this.leaderboard();
      if (!board || !this.boardWanted() || !board.complete()) return;
      this.boardWanted.set(false);
      board.focusHeading();
    });
    afterRenderEffect(() => {
      const leaderboard = this.leaderboard();
      if (!leaderboard || !this.lapsedWanted()) return;
      this.lapsedWanted.set(false);
      leaderboard.revealLapsed();
    });
    afterRenderEffect(() => {
      const calculator = this.calculator();
      if (!calculator || !this.calculatorWanted()) return;
      calculator.focusPrice();
      this.calculatorWanted.set(false);
    });
    afterNextRender(() => this.rendered.set(true));
  }

  /** The Retry button goes away with the error, so focus follows to the heading of what replaces it. */
  protected async retry(): Promise<void> {
    const focusHeading = () =>
      afterNextRender(() => this.region().nativeElement.querySelector<HTMLElement>('h1')?.focus(), { injector: this.injector });
    this.dismissed.set(false);
    const loading = this.repository.reload();
    focusHeading();
    await loading;
    focusHeading();
  }
}
