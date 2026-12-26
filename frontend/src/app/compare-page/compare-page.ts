import { Component, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import { COMPARE_LIMIT, CompareStore } from '../compare/compare-store';
import { ComparisonTable, type Column } from '../comparison-table/comparison-table';
import { pricePerKg, wholeCents } from '../domain/conversion';
import { freshFillets } from '../domain/hero';
import { listOffers, type Listed } from '../domain/leaderboard';
import { LoadError } from '../load-error/load-error';
import { LoadingSkeleton } from '../loading-skeleton/loading-skeleton';
import { offerView } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';
import { UnitStore } from '../units/unit-store';

/** Two or three offers side by side (L2-024, L2-025). */
@Component({
  selector: 'app-compare-page',
  imports: [ComparisonTable, LoadError, LoadingSkeleton, RouterLink],
  templateUrl: './compare-page.html',
  styleUrl: './compare-page.scss',
})
export class ComparePage {
  private readonly repository = inject(CatalogRepository);
  private readonly store = inject(CompareStore);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly injector = inject(Injector);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  protected readonly state = this.repository.state;
  protected readonly errorReason = computed(() => {
    const state = this.state();
    return state.kind === 'error' ? state.reason : 'load';
  });
  protected readonly announcement = signal('');

  private readonly listed = computed(() => {
    const state = this.state();
    return state.kind === 'ready' ? listOffers(state.catalog.offers, state.catalog.stores, this.time.asOf()) : [];
  });

  private readonly chosen = computed(() => {
    const byId = new Map(this.listed().map((entry) => [entry.offer.id, entry]));
    return this.store.ids().map((id) => byId.get(id)).filter((entry): entry is Listed => !!entry);
  });

  protected readonly columns = computed((): Column[] => {
    const unit = this.units.unit();
    const views = this.chosen().map((entry) => offerView(entry, unit));
    const shared = (name: string) => views.filter((view) => view.store === name).length > 1;
    return views.map((view) => ({ ...view, heading: shared(view.store) && view.branch ? `${view.store}, ${view.branch}` : view.store }));
  });

  /**
   * The cheapest fresh fillets not yet chosen: the nearest at each of the lowest prices, so that the choices differ.
   */
  protected readonly suggestions = computed(() => {
    if (this.chosen().length >= COMPARE_LIMIT) return [];
    const unit = this.units.unit();
    const prices = new Set<bigint>();
    return freshFillets(this.listed())
      .filter(({ offer }) => {
        const cents = wholeCents(pricePerKg(offer)!);
        return !prices.has(cents) && !!prices.add(cents);
      })
      .slice(0, COMPARE_LIMIT)
      .filter((entry) => !this.store.has(entry.offer.id))
      .map((entry) => {
        const view = offerView(entry, unit);
        return { id: entry.offer.id, text: `+ ${view.store}, ${view.amount}/${unit}` };
      });
  });

  protected remove(id: string): void {
    const at = this.store.ids().indexOf(id);
    const name = this.columns().find((column) => column.id === id)?.heading;
    this.store.remove(id);
    const left = this.store.count();
    this.announcement.set(`${name} removed. ${left} ${left === 1 ? 'offer' : 'offers'} compared.`);
    // To the control that now sits where the last one did, or the one before it, or the way back.
    this.focus(() => {
      const removes = this.all('[data-remove]');
      return removes[Math.min(at, removes.length - 1)] ?? this.all('[data-leaderboard]')[0];
    });
  }

  protected clear(): void {
    this.store.clear();
    this.announcement.set('Comparison cleared.');
    this.focus(() => this.all('[data-leaderboard]')[0]);
  }

  protected add(id: string, at: number): void {
    if (this.store.add(id) !== 'added') return;
    this.announcement.set('');
    this.focus(() => {
      const rest = this.all('[data-suggestion]');
      return rest[Math.min(at, rest.length - 1)] ?? this.all(`[data-remove="${id}"]`)[0];
    });
  }

  /** The Retry button goes away with the error, so focus goes to the heading. */
  protected retry(): void {
    void this.repository.reload();
    this.focus(() => this.heading().nativeElement);
  }

  private all(selector: string): HTMLElement[] {
    return [...this.host.nativeElement.querySelectorAll<HTMLElement>(selector)];
  }

  private focus(target: () => HTMLElement | undefined): void {
    afterNextRender(() => target()?.focus(), { injector: this.injector });
  }
}
