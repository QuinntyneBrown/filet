import { Component, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import { Leaderboard } from '../leaderboard/leaderboard';
import { LoadError } from '../load-error/load-error';
import { LoadingSkeleton } from '../loading-skeleton/loading-skeleton';
import { TruthCalculator } from '../truth-calculator/truth-calculator';
import { storeCounts } from '../domain/leaderboard';
import { statusCounts } from '../domain/offer-status';
import { longDate } from '../offer-row/offer-view';
import { CLOCK } from '../time/clock';

@Component({
  selector: 'app-home',
  imports: [LoadingSkeleton, LoadError, Leaderboard, TruthCalculator],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly repository = inject(CatalogRepository);
  private readonly clock = inject(CLOCK);
  private readonly injector = inject(Injector);
  private readonly region = viewChild.required<ElementRef<HTMLElement>>('region');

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
      ...statusCounts(catalog.offers, this.clock.now()),
      stores: storeCounts(catalog.stores),
      verified: longDate(catalog.metadata.verifiedDate),
      rejected: rejected.length,
    };
  });

  constructor() {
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
