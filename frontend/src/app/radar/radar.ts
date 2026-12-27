import { Component, ElementRef, computed, inject, input, viewChild } from '@angular/core';
import { injectOpenDossier } from '../core/open-dossier';
import type { Catalog, Format, Offer } from '../domain/catalog.ts';
import { directionsUrls } from '../domain/directions';
import { notesFor } from '../domain/dossier';
import { place, project, radiusFor, spread } from '../domain/geo';
import { selectHero } from '../domain/hero';
import { board, listOffers } from '../domain/leaderboard';
import { CUT_NAMES, kilometres, offerView, shortDate, storeName } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';
import { UnitStore } from '../units/unit-store';

const RINGS = [2, 5, 10, 15, 20, 30, 50];
/** A marker's width in map units, and so the closest two may sit. */
const PIN = 44;

/** The cut in one word, as the list names it: "fillet", "steak", "frozen". */
const cut = ({ format }: Offer) => (format === ('frozen_value_pack' satisfies Format) ? 'frozen' : CUT_NAMES[format].split(' ').at(-1)!);

/** Every audited store around L5A 4E6, drawn from the catalog, with a list that does all the map does (L2-019). */
@Component({
  selector: 'app-radar',
  templateUrl: './radar.html',
  styleUrl: './radar.scss',
})
export class Radar {
  readonly catalog = input.required<Catalog>();

  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  protected readonly openDossier = injectOpenDossier();

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.time.asOf()));
  private readonly lowest = computed(() => selectHero(this.listed()));

  protected readonly verified = computed(() => shortDate(this.catalog().metadata.verifiedDate));

  protected readonly counts = computed(() => {
    const stores = this.catalog().stores;
    const inside = stores.filter((store) => store.inMississauga).length;
    return `${stores.length} audited stores, ${inside} in Mississauga and ${stores.length - inside} in Oakville.`;
  });

  /** Where each marker is drawn. It moves only when the catalog does. */
  private readonly positions = computed(() => {
    const { anchor, stores } = this.catalog();
    const projected = new Map(stores.map((store) => [store.id, project(anchor, store.coordinates)]));
    const farthest = Math.max(...[...projected.values()].map((at) => at.km));
    const outer = RINGS.find((ring) => ring >= farthest) ?? Math.ceil(farthest);
    const truth = stores.map((store) => place(projected.get(store.id)!, outer));
    const drawn = spread(truth, PIN);
    return {
      rings: RINGS.filter((ring) => ring <= outer).map((km) => ({ km, r: radiusFor(km, outer) })),
      stores: new Map(stores.map((store, i) => [store.id, { ...projected.get(store.id)!, at: drawn[i], truth: truth[i] }])),
    };
  });

  protected readonly rings = computed(() => this.positions().rings);

  /** Every store, closest by road first; its place here is its number on the map. */
  protected readonly stores = computed(() => {
    const unit = this.units.unit();
    const lowest = this.lowest();
    const best = new Set(lowest ? [lowest.hero, ...lowest.alsoAt].map((entry) => entry.store.id) : []);
    return [...this.catalog().stores]
      .sort((a, b) => a.drivingKm - b.drivingKm || a.id.localeCompare(b.id))
      .map((store, index) => {
        const { ranked, unranked } = board(this.listed().filter((entry) => entry.store.id === store.id));
        const entry = ranked[0] ?? unranked[0];
        const view = entry && offerView(entry, unit);
        const { km, at, truth } = this.positions().stores.get(store.id)!;
        const { name, branch } = storeName(store);
        const price = view && `${view.amount} ${view.weighed ? `${view.per}, ${cut(entry.offer)}` : 'as sold'}`;
        const said = [
          `${index + 1} ${name}`,
          `${km.toFixed(1)} km straight-line`,
          price ?? 'no current price',
          view?.condition,
          best.has(store.id) && 'lowest fillet',
          !store.inMississauga && 'outside Mississauga',
        ];
        return {
          id: store.id,
          number: index + 1,
          name,
          branch,
          label: said.filter(Boolean).join(', '),
          x: at.x,
          y: at.y,
          // A marker moved off a crowded spot keeps a line back to where the store is.
          leader: Math.hypot(at.x - truth.x, at.y - truth.y) > 6 ? truth : null,
          priced: !!view,
          best: best.has(store.id),
          outside: !store.inMississauga,
          amount: view?.amount,
          per: view && (view.weighed ? `${view.per}, ${cut(entry.offer)}` : 'as sold'),
          distance: kilometres(store.drivingKm),
          drive: `${store.driveMin.min}–${store.driveMin.max} min drive (estimate)`,
          ends: view?.badges[0].text,
          condition: view?.condition ?? null,
          flag: view && `${view.badges[0].text} · verified ${shortDate(entry.offer.verifiedAt.slice(0, 10))}`,
          directions: directionsUrls(store.address).google,
        };
      });
  });

  protected readonly banco = computed(() => {
    const lowest = this.lowest();
    if (!lowest) return null;
    const view = offerView(lowest.hero, this.units.unit());
    const ids = new Set([lowest.hero, ...lowest.alsoAt].map((entry) => entry.store.id));
    return { amount: view.amount, per: view.per, stores: this.stores().filter((store) => ids.has(store.id)) };
  });

  /** Notes about stores that are on no marker. */
  protected readonly excluded = computed(() => {
    const { stores, notes } = this.catalog();
    const attached = new Set(stores.flatMap((store) => notesFor(store, notes).map((note) => note.id)));
    return notes.filter((note) => !attached.has(note.id));
  });

  focusHeading(): void {
    this.heading().nativeElement.focus();
  }
}
