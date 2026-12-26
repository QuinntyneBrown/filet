import { Component, computed, inject, input, signal } from '@angular/core';
import type { Catalog } from '../domain/catalog.ts';
import { compareByValue, scoreAll } from '../domain/il-taglio';
import { board, listOffers, unpricedStores, type Listed } from '../domain/leaderboard';
import { OfferRow } from '../offer-row/offer-row';
import { offerView } from '../offer-row/offer-view';
import { ScoreDialog } from '../score-dialog/score-dialog';
import { UnpricedStores } from '../unpriced-stores/unpriced-stores';
import { CLOCK } from '../time/clock';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

/** The salmon offers that apply now, and on request those that have lapsed. */
@Component({
  selector: 'app-leaderboard',
  imports: [OfferRow, ScoreDialog, UnpricedStores],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss',
})
export class Leaderboard {
  readonly catalog = input.required<Catalog>();

  private readonly clock = inject(CLOCK);

  private readonly units = inject(UnitStore);
  protected readonly per = computed(() => UNIT_NAMES[this.units.unit()].per);

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.clock.now()));

  /** Lapsed offers stay out of sight until asked for. Not stored: the next visit starts without them. */
  protected readonly showLapsed = signal(false);

  protected readonly unpriced = computed(() => unpricedStores(this.listed(), this.catalog().stores));

  protected readonly showUpcoming = signal(false);

  /** Neither is stored: the next visit starts with the cheapest first. */
  protected readonly sort = signal<'price' | 'value'>('price');

  /** Scored over every offer, so nothing the shopper chooses can move a score (L2-012). */
  private readonly scores = computed(() => scoreAll(this.listed()));

  private readonly sections = computed(() => {
    const sections = board(this.listed());
    if (this.sort() === 'price') return sections;
    // By value the order is total, so each place is its own rank.
    const ranked = [...sections.ranked].sort(compareByValue(this.scores())).map((entry, i) => ({ ...entry, rank: i + 1 }));
    return { ...sections, ranked };
  });

  protected readonly rows = computed(() => {
    const { ranked, unranked, lapsed, upcoming } = this.sections();
    const unit = this.units.unit();
    const view = (entry: Listed, rank: number | null = null) => offerView(entry, rank, unit, this.scores().get(entry.offer.id));
    return {
      ranked: ranked.map((entry) => view(entry, entry.rank)),
      unranked: unranked.map((entry) => view(entry)),
      lapsed: lapsed.map((entry) => view(entry)),
      upcoming: upcoming.map((entry) => view(entry)),
    };
  });

  private readonly explaining = signal<{ id: string; opener: HTMLElement } | null>(null);

  protected readonly subject = computed(() => {
    const id = this.explaining()?.id;
    const entry = this.listed().find((listed) => listed.offer.id === id);
    return entry ? { entry, score: this.scores().get(entry.offer.id) } : null;
  });

  protected sortBy(event: Event): void {
    this.sort.set((event.target as HTMLSelectElement).value as 'price' | 'value');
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
