import { ScoreDialog } from '../score-dialog/score-dialog';
import { Component, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import { COMPARE_LIMIT, CompareStore } from '../compare/compare-store';
import { ComparisonTable, type Column } from '../comparison-table/comparison-table';
import { buildComparison, call, edibleServing, servingCents } from '../domain/compare';
import { formatCad, inUnit, pricePerKg, wholeCents } from '../domain/conversion';
import { scoreAll } from '../domain/il-taglio';
import { isCurrent } from '../domain/offer-status';
import { freshFillets } from '../domain/hero';
import { listOffers, type Listed } from '../domain/leaderboard';
import { LoadError } from '../load-error/load-error';
import { LoadingSkeleton } from '../loading-skeleton/loading-skeleton';
import { capital, CUT_NAMES, FRESHNESS, HARVEST, kilometres, placedName, offerView, shortDate, SPECIES_NAMES } from '../offer-row/offer-view';
import { Verdict, type Call } from '../verdict/verdict';
import { TimeStore } from '../time/time-store';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

/** Two or three offers side by side (L2-024, L2-025). */
@Component({
  selector: 'app-compare-page',
  imports: [ScoreDialog, ComparisonTable, LoadError, LoadingSkeleton, RouterLink, Verdict],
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

  protected readonly explaining = signal<{ id: string; opener: HTMLElement } | null>(null);
  protected readonly subject = computed(() => {
    const id = this.explaining()?.id;
    const entry = this.chosen().find((one) => one.offer.id === id);
    return entry ? { entry, score: this.scores().get(entry.offer.id) } : null;
  });

  private readonly listed = computed(() => {
    const state = this.state();
    return state.kind === 'ready' ? listOffers(state.catalog.offers, state.catalog.stores, this.time.asOf()) : [];
  });

  private readonly chosen = computed(() => {
    const byId = new Map(this.listed().map((entry) => [entry.offer.id, entry]));
    return this.store.ids().map((id) => byId.get(id)).filter((entry): entry is Listed => !!entry);
  });

  /** Scored over every offer, as on the leaderboard (L2-012). */
  private readonly scores = computed(() => scoreAll(this.listed()));

  private readonly views = computed(() => {
    const unit = this.units.unit();
    const scores = this.scores();
    return this.chosen().map((entry) => ({ entry, view: offerView(entry, unit, scores.get(entry.offer.id)) }));
  });

  protected readonly unitName = computed(() => UNIT_NAMES[this.units.unit()].per.replace(/^per/, 'Per'));

  protected readonly columns = computed((): Column[] => {
    const unit = this.units.unit();
    const views = this.views();
    const { lowest, cheapestIds } = buildComparison(this.chosen());
    const cents = (amount: bigint) => formatCad({ num: amount, den: 1n });
    const unitCents = ({ offer }: Listed) => {
      const perKg = pricePerKg(offer);
      return perKg && wholeCents(inUnit(perKg, unit));
    };
    const units = views.flatMap(({ entry }) => unitCents(entry) ?? []);
    const leastUnit = units.reduce((least, amount) => (amount < least ? amount : least), units[0]);
    const shared = (name: string) => views.filter(({ view }) => view.store === name).length > 1;
    return views.map(({ entry, view }): Column => {
      const { offer, store, status } = entry;
      const serving = servingCents(entry);
      const inChosen = unitCents(entry);
      const edible = edibleServing(entry);
      const cheapest = cheapestIds.has(offer.id);
      // A lowest price that does not apply, or is not confirmed, says so beside the mark.
      const doubt = !isCurrent(status) ? status.kind : view.notRated && offer.verification === 'verified_with_anomaly_caveat' ? 'unconfirmed' : null;
      const [validity, ...warnings] = view.badges;
      return {
        id: offer.id,
        heading: shared(view.store) && view.branch ? `${view.store}, ${view.branch}` : view.store,
        product: view.product,
        status: isCurrent(status) ? null : validity,
        notes: [...warnings.map((badge) => badge.text), view.condition, view.loyalty, view.packRange, offer.caveat].filter((note): note is string => !!note),
        serving: serving === null ? null : {
          amount: cents(serving),
          cheapest,
          // The salmon fill is kept for a lowest price that can be taken: an expired or unconfirmed one stays plain.
          fill: cheapest && !doubt,
          verdict: lowest === null ? null : cheapest ? ['Lowest', doubt].filter(Boolean).join(', ') : `+${cents(serving - lowest)}`,
          perKg: view.weighed ? formatCad(pricePerKg(offer)!) : '',
        },
        unit: inChosen === null ? null : { amount: cents(inChosen), more: inChosen > leastUnit ? `${cents(inChosen - leastUnit)} more` : null },
        species: SPECIES_NAMES[offer.species],
        cut: capital(CUT_NAMES[offer.format]),
        harvest: capital(offer.harvest),
        state: capital(FRESHNESS[offer.freshness]),
        origin: offer.origin ?? 'Not stated',
        score: view.score === null ? `Not rated: ${view.notRated}` : String(view.score),
        yield: offer.yield ? `about ${offer.yield.percent}% (estimate)` : 'Not published',
        edible: edible ? formatCad(edible) : offer.format === 'whole_dressed' ? 'Not published' : 'Not a whole fish',
        hasYield: !!offer.yield,
        km: kilometres(store.drivingKm),
        drive: `${store.driveMin.min}–${store.driveMin.max} min`,
        validity: validity.text,
        verifiedOn: view.verifiedOn,
        sourceUrl: view.sourceUrl,
        sourceLabel: view.sourceLabel,
      };
    });
  });

  /** Null until there are two offers to set against each other. */
  protected readonly verdict = computed((): Call | 'none' | null => {
    if (this.chosen().length < 2) return null;
    const called = call(this.chosen());
    if (!called) return 'none';
    const { winner, next, cents, less } = called;
    const of = (entry: Listed) => this.views().find((one) => one.entry === entry)!.view;
    const [a, b] = [of(winner), of(next)];
    const [first, second] = [placedName(winner.store, a.store), placedName(next.store, b.store)];
    const cut = (entry: Listed) => (entry.offer.format === 'whole_dressed' ? 'whole fish' : CUT_NAMES[entry.offer.format]);
    const fish = (entry: Listed) => `${SPECIES_NAMES[entry.offer.species]} ${cut(entry)}`;
    const other = a.store === b.store ? `the ${b.product}` : second;
    const validity = winner.offer.window
      ? `${a.badges[0].text.replace(/^Ends/, 'ends')}, verified ${shortDate(winner.offer.verifiedAt.slice(0, 10))}`
      : a.badges[0].text.toLowerCase();
    return {
      store: first,
      cut: cut(winner),
      price: formatCad({ num: cents, den: 1n }),
      why: [
        less ? `a 170g serving, ${formatCad({ num: less, den: 1n })} under ${other}.` : `a 170g serving, the same as ${other}.`,
        fish(winner) === fish(next) ? null : `Not like for like: ${fish(winner)} against ${fish(next)}.`,
        `The ${first} price: ${validity}.`,
        a.condition && `Condition: ${a.condition}.`,
      ].filter(Boolean).join(' '),
    };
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
        return { id: entry.offer.id, text: [`+ ${view.store}, ${view.amount}/${unit}`, view.condition].filter(Boolean).join(' · ') };
      });
  });

  protected closeExplanation(): void {
    const opener = this.explaining()?.opener;
    this.explaining.set(null);
    opener?.focus();
  }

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
