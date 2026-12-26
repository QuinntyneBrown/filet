import { Component, ElementRef, Injector, afterNextRender, computed, inject, input, signal, viewChild } from '@angular/core';
import { ActiveFilters } from '../active-filters/active-filters';
import type { Catalog } from '../domain/catalog.ts';
import { activeFilters, applyFilters, matches, NO_FILTERS, optionCounts, type Filters } from '../domain/filters';
import { scoreAll } from '../domain/il-taglio';
import { sortRanked, tiedUnder, type Sort } from '../domain/sort';
import { FilterDock } from '../filter-dock/filter-dock';
import { FilterSheet } from '../filter-sheet/filter-sheet';
import { board, listOffers, place, unpricedStores, type Listed, type Placed } from '../domain/leaderboard';
import { isCurrent } from '../domain/offer-status';
import { FilterRibbon, type StoreChoice } from '../filter-ribbon/filter-ribbon';
import { NoMatches, type Way } from '../no-matches/no-matches';
import { OfferRow } from '../offer-row/offer-row';
import { longDate, offerView, storeName } from '../offer-row/offer-view';
import { ScoreDialog } from '../score-dialog/score-dialog';
import { UnpricedStores } from '../unpriced-stores/unpriced-stores';
import { CLOCK } from '../time/clock';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

/** The salmon offers that apply now, and on request those that have lapsed. */
@Component({
  selector: 'app-leaderboard',
  imports: [ActiveFilters, FilterDock, FilterRibbon, FilterSheet, NoMatches, OfferRow, ScoreDialog, UnpricedStores],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss',
})
export class Leaderboard {
  readonly catalog = input.required<Catalog>();
  readonly coverage = input('');

  private readonly clock = inject(CLOCK);
  private readonly injector = inject(Injector);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  private readonly units = inject(UnitStore);
  protected readonly per = computed(() => UNIT_NAMES[this.units.unit()].per);

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.clock.now()));

  /** Lapsed offers stay out of sight until asked for. Not stored: the next visit starts without them. */
  protected readonly showLapsed = signal(false);

  protected readonly unpriced = computed(() => unpricedStores(this.listed(), this.catalog().stores));

  protected readonly showUpcoming = signal(false);

  /** Neither is stored: the next visit starts with the cheapest first. */
  protected readonly sort = signal<Sort>('price');
  protected readonly leadText: Record<Sort, string> = { price: 'Cheapest per kg', value: 'Top Il Taglio score', drive: 'Closest drive' };

  /** Not stored either (L2-039): every visit starts with everything. */
  protected readonly filters = signal<Filters>(NO_FILTERS);

  private readonly current = computed(() => this.listed().filter((entry) => isCurrent(entry.status)));
  protected readonly counts = computed(() => optionCounts(this.current()));

  private readonly chosenStore = computed(() => this.filters().store);

  /** Every store with a current offer, nearest first; a second branch of a name is told apart by its own. */
  protected readonly stores = computed((): StoreChoice[] => {
    const priced = new Set(this.current().map((entry) => entry.store.id));
    const chosen = this.chosenStore();
    const stores = this.catalog().stores
      .filter((store) => priced.has(store.id) || store.id === chosen)
      .sort((a, b) => a.drivingKm - b.drivingKm || a.id.localeCompare(b.id))
      .map((store) => ({ id: store.id, ...storeName(store) }));
    return stores.map(({ id, name, branch }) => ({ id, name: stores.some((s) => s.id !== id && s.name === name) ? `${name}, ${branch}` : name }));
  });

  protected readonly active = computed(() => activeFilters(this.filters(), this.catalog().stores, (store) => storeName(store).name));
  protected readonly summary = computed(() => this.active().map((filter) => filter.label).join(' + '));
  protected readonly verified = computed(() => longDate(this.catalog().metadata.verifiedDate));

  /** Scored over every offer, so nothing the shopper chooses can move a score (L2-012). */
  private readonly scores = computed(() => scoreAll(this.listed()));

  /** Sorted once; a filter only takes offers out of it. */
  private readonly everything = computed(() => board(this.listed()));

  private readonly ordered = computed(() => sortRanked(this.everything().ranked, this.sort(), this.scores()));

  /**
   * Every current offer keeps its row whatever the filters; those left out are hidden rather than removed, so a
   * long list answers within 100 ms (L2-016.6).
   */
  private readonly sections = computed(() => {
    const filters = this.filters();
    const keep = (entry: Listed) => matches(entry, filters);
    const { unranked, lapsed, upcoming } = this.everything();
    const others = (list: Listed[]): Placed[] => list.map((entry) => ({ ...entry, shown: keep(entry), rank: null }));
    const ranked = place(this.ordered(), keep, tiedUnder(this.sort(), this.scores()));
    return { ranked, unranked: others(unranked), lapsed: lapsed.filter(keep), upcoming: upcoming.filter(keep) };
  });

  /** What each row says, worked out once per offer and unit: a filter changes none of it, so no row redraws. */
  private readonly views = computed(() => {
    const unit = this.units.unit();
    const scores = this.scores();
    return new Map(this.listed().map((entry) => [entry.offer.id, offerView(entry, unit, scores.get(entry.offer.id))]));
  });

  protected readonly rows = computed(() => {
    const { ranked, unranked, lapsed, upcoming } = this.sections();
    const views = this.views();
    const row = ({ offer, shown, rank }: Placed) => ({ offer: views.get(offer.id)!, shown, rank });
    return {
      ranked: ranked.map(row),
      unranked: unranked.map(row),
      lapsed: lapsed.map((entry) => views.get(entry.offer.id)!),
      upcoming: upcoming.map((entry) => views.get(entry.offer.id)!),
    };
  });

  protected readonly shown = computed(() => {
    const { ranked, unranked } = this.sections();
    const count = (list: Placed[]) => list.reduce((n, entry) => n + Number(entry.shown), 0);
    return { ranked: count(ranked), unranked: count(unranked), total: count(ranked) + count(unranked) };
  });

  /**
   * The catalog holds about fifty offers. In a much longer list only the first rows are drawn ahead of need, so
   * that a change of filter still shows within 100 ms (L2-016.6).
   */
  protected readonly long = computed(() => this.rows().ranked.length > 100);
  protected readonly firstRows = 6;

  protected readonly noMatches = computed(() => this.active().length > 0 && !this.shown().total);

  protected readonly leadId = computed(() => this.rows().ranked.find((row) => row.shown)?.offer.id);

  /** Each filter whose removal alone brings offers back, with the lowest of them. */
  protected readonly ways = computed(() => {
    const unit = this.units.unit();
    return this.active().flatMap((filter): Way[] => {
      const { ranked, unranked } = board(applyFilters(this.listed(), filter.without));
      const lowest = ranked[0] ?? unranked[0];
      if (!lowest) return [];
      const count = ranked.length + unranked.length;
      const view = offerView(lowest, unit);
      const offers = count === 1 ? '1 offer, at' : `${count} offers, lowest at`;
      return [{
        key: filter.key,
        drop: filter.drop,
        without: filter.without,
        amount: view.amount,
        unit: view.weighed ? unit : null,
        what: `${offers} ${view.store}, ${lowest.store.drivingKm.toFixed(1)} km · ${view.badges[0].text}`,
      }];
    });
  });

  /** The control that opened the sheet, while it is open. */
  protected readonly sheet = signal<HTMLElement | null>(null);

  private readonly explaining = signal<{ id: string; opener: HTMLElement } | null>(null);

  protected readonly subject = computed(() => {
    const id = this.explaining()?.id;
    const entry = this.listed().find((listed) => listed.offer.id === id);
    return entry ? { entry, score: this.scores().get(entry.offer.id) } : null;
  });

  protected sortBy(event: Event): void {
    this.sort.set((event.target as HTMLSelectElement).value as Sort);
  }

  /** The control that was used goes away, so focus moves to the results (L2-044.2). */
  protected reset(filters: Filters = NO_FILTERS): void {
    this.filters.set(filters);
    this.focusHeading();
  }

  /** Asked for from the hero when it has no deal to show (L2-001.6). */
  revealLapsed(): void {
    this.showLapsed.set(true);
    afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>('.board__lapsed')?.focus(), { injector: this.injector });
  }

  protected focusHeading(): void {
    afterNextRender(() => this.heading().nativeElement.focus(), { injector: this.injector });
  }

  /** To the ribbon from 768px; below that, where it is not shown, into the sheet. */
  protected changeFilters(opener: HTMLElement): void {
    const choice = this.host.nativeElement.querySelector<HTMLElement>('.ribbon__wide button:enabled');
    if (choice?.offsetParent) choice.focus();
    else this.sheet.set(opener);
  }

  protected closeSheet(): void {
    const opener = this.sheet();
    this.sheet.set(null);
    // "Change filters" goes once something matches, and the dock goes if the window has grown wide.
    if (opener?.isConnected && opener.offsetParent) opener.focus();
    else this.focusHeading();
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
