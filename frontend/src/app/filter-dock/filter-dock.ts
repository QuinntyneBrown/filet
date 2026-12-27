import { Component, computed, input, model, output } from '@angular/core';
import type { Counts, Filters } from '../domain/filters';
import type { Sort } from '../domain/sort';

interface Quick {
  label: string;
  on: (filters: Filters) => boolean;
  offers: (counts: Counts) => number;
  toggle: (filters: Filters) => Filters;
}

const flip = <T>(set: ReadonlySet<T>, value: T) => new Set(set.has(value) ? [...set].filter((other) => other !== value) : [...set, value]);

/** The shortcuts the design puts in reach of a thumb (L2-018.5). Each is one of the ordinary filters. */
const QUICK: Quick[] = [
  { label: 'Fillet or side', on: (f) => f.cut.has('fillet'), offers: (c) => c.cut.fillet, toggle: (f) => ({ ...f, cut: flip(f.cut, 'fillet') }) },
  { label: 'Within 5 km', on: (f) => f.maxKm === 5, offers: (c) => c.maxKm[5], toggle: (f) => ({ ...f, maxKm: f.maxKm === 5 ? null : 5 }) },
  { label: 'Fresh', on: (f) => f.state === 'fresh', offers: (c) => c.state.fresh, toggle: (f) => ({ ...f, state: f.state === 'fresh' ? null : 'fresh' }) },
  { label: 'Wild', on: (f) => f.harvest === 'wild', offers: (c) => c.harvest.wild, toggle: (f) => ({ ...f, harvest: f.harvest === 'wild' ? null : 'wild' }) },
  { label: 'Coho', on: (f) => f.species.has('coho'), offers: (c) => c.species.coho, toggle: (f) => ({ ...f, species: flip(f.species, 'coho') }) },
  { label: 'Smoked', on: (f) => f.cut.has('smoked'), offers: (c) => c.cut.smoked, toggle: (f) => ({ ...f, cut: flip(f.cut, 'smoked') }) },
];

/** Below 768px the sort and the way into the filters sit in a dock above the tab bar; from there the ribbon takes over. */
@Component({
  selector: 'app-filter-dock',
  templateUrl: './filter-dock.html',
  styleUrl: './filter-dock.scss',
})
export class FilterDock {
  readonly filters = model.required<Filters>();
  readonly sort = model.required<Sort>();
  readonly counts = input.required<Counts>();
  /** How many filters are on. */
  readonly active = input.required<number>();
  readonly opened = output<HTMLElement>();

  protected readonly quick = computed(() =>
    QUICK.map((choice) => {
      const pressed = choice.on(this.filters());
      return { label: choice.label, pressed, disabled: !pressed && !choice.offers(this.counts()), toggle: choice.toggle };
    }),
  );

  /** With every chip disabled the scrolling row itself has to take the keyboard. */
  protected readonly idle = computed(() => this.quick().every((choice) => choice.disabled));

  protected toggle(toggle: Quick['toggle']): void {
    this.filters.update(toggle);
  }

  protected open(event: Event): void {
    this.opened.emit(event.currentTarget as HTMLElement);
  }
}
