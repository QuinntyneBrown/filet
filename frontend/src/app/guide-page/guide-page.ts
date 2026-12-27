import { Location } from '@angular/common';
import { Component, ElementRef, Injector, afterNextRender, computed, effect, inject, untracked } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import { CutChart, type Cut } from '../cut-chart/cut-chart';
import type { Format } from '../domain/catalog.ts';
import { convert, pricePerKg, unitPrices } from '../domain/conversion';
import { isAnomaly, listOffers, type Listed } from '../domain/leaderboard';
import { isCurrent } from '../domain/offer-status';
import { Marble } from '../marble/marble';
import { longDate, shortDate, SPECIES_NAMES, storeName } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';
import { AT_HOME, TOPICS, type Topic } from './guide.content';

const IN_UNIT = { lb: 'perLb', kg: 'perKg', '100g': 'per100g' } as const;

const CUTS: { name: string; what: string; formats: Format[] }[] = [
  { name: 'Steak', what: 'Cut across the fish, bone in', formats: ['fresh_steak'] },
  { name: 'Fillet or side', what: 'The long flank, off the backbone', formats: ['fresh_fillet_skin_on', 'fresh_fillet_skinless', 'fresh_fillet_unspecified', 'fresh_side'] },
  { name: 'Portion', what: 'A measured block of fillet', formats: ['fresh_portion'] },
  { name: 'Tail', what: 'The narrow, lean end', formats: ['fresh_tail'] },
  { name: 'Whole dressed', what: 'The whole fish, cleaned', formats: ['whole_dressed'] },
];

const perKg = (entry: Listed) => {
  const { num, den } = pricePerKg(entry.offer)!;
  return Number(num) / Number(den);
};
const cheapest = (entries: Listed[]) => [...entries].sort((a, b) => perKg(a) - perKg(b))[0];
const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`;

/** The buyer's guide (L2-028): what each salmon is, and what the catalog holds of it today. */
@Component({
  selector: 'app-guide-page',
  imports: [CutChart, Marble, RouterLink],
  templateUrl: './guide-page.html',
  styleUrl: './guide-page.scss',
})
export class GuidePage {
  private readonly repository = inject(CatalogRepository);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly location = inject(Location);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly topics = TOPICS;
  protected readonly atHome = AT_HOME;

  protected readonly state = this.repository.state;
  private readonly data = computed(() => {
    const state = this.state();
    if (state.kind !== 'ready') return null;
    const { offers, stores, metadata } = state.catalog;
    return { listed: listOffers(offers, stores, this.time.asOf()), verified: longDate(metadata.verifiedDate) };
  });

  protected readonly verified = computed(() => this.data()?.verified);

  /** The lowest current fresh price of each cut in Mississauga, or what was last seen of it. */
  protected readonly cuts = computed((): Cut[] => {
    const data = this.data();
    if (!data) return [];
    const unit = this.units.unit();
    return CUTS.map((cut, i) => {
      const own = data.listed.filter(
        (e) => cut.formats.includes(e.offer.format) && e.store.inMississauga && e.offer.freshness === 'fresh' && !isAnomaly(e.offer) && pricePerKg(e.offer),
      );
      const best = cheapest(own.filter((e) => isCurrent(e.status)));
      const shown = best ?? own.filter((e) => e.status.kind === 'expired').sort((a, b) => b.offer.window!.to.localeCompare(a.offer.window!.to))[0];
      const base = { no: i + 1, name: cut.name, what: cut.what, sourceUrl: shown?.offer.sourceUrl ?? null };
      if (!shown) return { ...base, amount: null, per: '', note: 'No price of this cut is held.', sourceLabel: '' };
      const store = storeName(shown.store).name;
      const sourceLabel = `Source for the ${cut.name.toLowerCase()} price at ${store}`;
      if (!best) return { ...base, amount: null, per: '', note: `Last seen at ${store}, flyer expired ${shortDate(shown.offer.window!.to)}.`, sourceLabel };
      const { offer } = best;
      const harvest = offer.harvest === 'unspecified' ? 'harvest not stated' : offer.harvest;
      const until = offer.window ? `flyer ends ${shortDate(offer.window.to)}` : `counter price, verified ${data.verified}`;
      return { ...base, amount: unitPrices(offer)![IN_UNIT[unit]], per: UNIT_NAMES[unit].per, note: `${SPECIES_NAMES[offer.species]}, ${harvest}. ${store}, ${until}.`, sourceLabel };
    });
  });

  /** One dated line per topic: what applies today, never a promise about the counter. */
  protected readonly availability = computed((): Record<string, string> => {
    const data = this.data();
    if (!data) return {};
    return Object.fromEntries(TOPICS.map((topic) => [topic.id, `Verified ${data.verified}: ${this.describe(topic, data.listed)}`]));
  });

  private describe(topic: Topic, listed: Listed[]): string {
    const unit = this.units.unit();
    const own = listed.filter((e) => ('species' in topic.offers ? e.offer.species === topic.offers.species : topic.offers.formats.includes(e.offer.format)));
    const current = own.filter((e) => isCurrent(e.status) && !isAnomaly(e.offer));
    if ('species' in topic.offers) {
      const fresh = current.filter((e) => e.offer.freshness === 'fresh');
      const others = current.length - fresh.length;
      const name = SPECIES_NAMES[topic.offers.species];
      if (!fresh.length) {
        return others ? `no fresh ${name} price applies today. We list ${count(others, 'smoked or frozen offer')}.` : `we list no current ${name} price. Ask a counter before you make the trip.`;
      }
      return `${count(fresh.length, `fresh ${name} offer`)} ${fresh.length === 1 ? 'applies' : 'apply'} today${others ? `, and ${others} smoked or frozen` : ''}.`;
    }
    const best = cheapest(current.filter((e) => pricePerKg(e.offer)));
    if (!current.length) return 'we list no current price for this.';
    const from = best ? `, from ${unitPrices(best.offer)![IN_UNIT[unit]]} ${UNIT_NAMES[unit].per} at ${storeName(best.store).name}` : '';
    return `${count(current.length, 'offer')} ${current.length === 1 ? 'applies' : 'apply'} today${from}.`;
  }

  /** The research estimate of what a whole fish yields, worked through on the offer that carries it. */
  protected readonly yieldSum = computed(() => {
    const entry = this.data()?.listed.find((e) => e.offer.format === 'whole_dressed' && e.offer.yield && pricePerKg(e.offer));
    if (!entry) return null;
    const bought = pricePerKg(entry.offer)!;
    const percent = entry.offer.yield!.percent;
    const unit = this.units.unit();
    const edible = convert({ num: bought.num * 100n, den: bought.den * BigInt(percent) });
    return {
      percent,
      text: `Our research estimates about ${percent}% edible fillet (no flyer publishes a yield). At ${storeName(entry.store).name}’s flyer price${isCurrent(entry.status) ? '' : `, lapsed ${shortDate(entry.offer.window!.to)},`} ${convert(bought)[IN_UNIT[unit]]} ${UNIT_NAMES[unit].per} as bought works out to ${edible[IN_UNIT[unit]]} ${UNIT_NAMES[unit].per} of fillet.`,
    };
  });

  constructor() {
    const fragment = inject(ActivatedRoute).snapshot.fragment;
    // A link to one topic is honoured once the prices above it have taken their room.
    let pending = TOPICS.some((topic) => topic.id === fragment) ? fragment : null;
    effect(() => {
      if (!this.data() || !pending) return;
      const id = pending;
      pending = null;
      // The router restores the top of the page once it has drawn a view, so the topic is sought a frame later.
      untracked(() => afterNextRender(() => requestAnimationFrame(() => setTimeout(() => this.reveal(id))), { injector: this.injector }));
    });
  }

  /** A contents entry moves to its topic without leaving the page. */
  protected follow(id: string, event: MouseEvent): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    this.location.replaceState(`/guide#${id}`);
    this.reveal(id);
  }

  private reveal(id: string): void {
    const heading = this.host.nativeElement.querySelector<HTMLElement>(`#${id}-h`);
    heading?.scrollIntoView({ block: 'start' });
    heading?.focus({ preventScroll: true });
  }

  protected retry(): void {
    void this.repository.reload();
  }
}
