import { Component, ElementRef, Injector, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import { LISTA_LIMIT } from '../core/codecs';
import { servingCents } from '../domain/compare';
import { formatCad, unitPrices } from '../domain/conversion';
import { isAnomaly, listOffers } from '../domain/leaderboard';
import { isCurrent } from '../domain/offer-status';
import { LoadError } from '../load-error/load-error';
import { LoadingSkeleton } from '../loading-skeleton/loading-skeleton';
import { offerView, placedName } from '../offer-row/offer-view';
import { ShortlistStore } from '../shortlist/shortlist-store';
import { TimeStore } from '../time/time-store';
import { UnitStore } from '../units/unit-store';
import { ProofButton } from '../proof-button/proof-button';
import { CompareButton } from '../compare-button/compare-button';

const dollars = (cents: bigint) => formatCad({ num: cents, den: 1n });

/** La Mia Lista as a butcher ticket (L2-026). */
@Component({
  selector: 'app-lista-page',
  imports: [CompareButton, ProofButton, LoadError, LoadingSkeleton, RouterLink],
  templateUrl: './lista-page.html',
  styleUrl: './lista-page.scss',
})
export class ListaPage {
  private readonly repository = inject(CatalogRepository);
  private readonly store = inject(ShortlistStore);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly injector = inject(Injector);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  protected readonly state = this.repository.state;
  protected readonly errorReason = computed(() => {
    const state = this.state();
    return state.kind === 'error' ? state.reason : 'load';
  });
  protected readonly limit = LISTA_LIMIT;
  protected readonly count = this.store.count;

  private readonly listed = computed(() => {
    const state = this.state();
    if (state.kind !== 'ready') return new Map<string, ReturnType<typeof listOffers>[number]>();
    return new Map(listOffers(state.catalog.offers, state.catalog.stores, this.time.asOf()).map((entry) => [entry.offer.id, entry]));
  });

  private readonly ticket = computed(() => {
    const listed = this.listed();
    const unit = this.units.unit();
    const saved = this.store.entries().map(({ id }) => ({ id, entry: listed.get(id) }));
    // Only prices that apply today and are not in doubt are set against each other.
    const costs = saved.flatMap(({ entry }) => {
      const cents = entry && isCurrent(entry.status) && !isAnomaly(entry.offer) ? servingCents(entry) : null;
      return entry && cents !== null ? [{ entry, cents }] : [];
    });
    costs.sort((a, b) => Number(a.cents - b.cents));
    const low = costs.length > 1 ? costs[0] : null;
    const high = low && costs[costs.length - 1];
    const lines = saved.map(({ id, entry }) => {
      if (!entry) return { id, offer: null };
      const units = unitPrices(entry.offer);
      return {
        id,
        offer: offerView(entry, unit),
        lapsed: !isCurrent(entry.status),
        // The sum is worked from the unit chosen, and names it (L2-008.2).
        sum: units && { perKg: unit === 'kg' ? units.perKg : null, at: `${offerView(entry, unit).amount}/${unit}`, serving: units.perServing },
        cheapest: !!low && costs.some((cost) => cost.entry === entry && cost.cents === low.cents),
      };
    });
    const stub = low && high && high.cents > low.cents
      ? {
          high: dollars(high.cents),
          low: dollars(low.cents),
          less: dollars(high.cents - low.cents),
          cheapStore: placedName(low.entry.store),
          dearStore: placedName(high.entry.store),
          condition: low.entry.offer.memberCondition ?? null,
          cutsDiffer: low.entry.offer.format !== high.entry.offer.format,
        }
      : null;
    return { lines, stub };
  });

  protected readonly lines = computed(() => this.ticket().lines);
  protected readonly stub = computed(() => this.ticket().stub);

  /** The last removal, while it can still be undone. */
  private readonly removedName = signal('');
  protected readonly removed = computed(() => (this.store.undoable() ? this.removedName() : ''));

  protected remove(id: string, name: string): void {
    this.removedName.set(name);
    this.store.remove(id);
    this.focus('[data-undo]');
  }

  /** The restored line takes the focus, as the Undo control goes away. */
  protected undo(): void {
    const id = this.store.undoable();
    this.store.undo();
    this.focus(`[data-remove="${id}"]`);
  }

  private focus(selector: string): void {
    afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus(), { injector: this.injector });
  }

  protected retry(): void {
    void this.repository.reload();
  }
}
