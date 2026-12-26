import { Component, input, model } from '@angular/core';
import {
  CUT_CHOICES, DISTANCES, HARVEST_CHOICES, SPECIES_CHOICES, STATE_CHOICES, type Counts, type CutChoice, type Filters, type Harvest, type SpeciesChoice, type State,
} from '../domain/filters';

export interface StoreChoice { id: string; name: string }

const entries = <K extends string>(record: Record<K, string>) => Object.entries(record).map(([key, label]) => ({ key: key as K, label: label as string }));

const toggled = <T>(set: ReadonlySet<T>, value: T) => {
  const next = new Set(set);
  if (!next.delete(value)) next.add(value);
  return next;
};

/** The six filters. The ribbon shows them from 768px and the sheet below it; both change the same value. */
@Component({
  selector: 'app-filter-ribbon',
  templateUrl: './filter-ribbon.html',
  styleUrl: './filter-ribbon.scss',
})
export class FilterRibbon {
  readonly filters = model.required<Filters>();
  readonly counts = input.required<Counts>();
  readonly stores = input.required<StoreChoice[]>();

  protected readonly species = entries(SPECIES_CHOICES);
  protected readonly cuts = entries(CUT_CHOICES);
  protected readonly harvests = entries(HARVEST_CHOICES);
  protected readonly states = entries(STATE_CHOICES);
  protected readonly distances = DISTANCES;

  protected toggleSpecies(value: SpeciesChoice): void {
    this.filters.update((filters) => ({ ...filters, species: toggled(filters.species, value) }));
  }

  protected toggleCut(value: CutChoice): void {
    this.filters.update((filters) => ({ ...filters, cut: toggled(filters.cut, value) }));
  }

  protected set(name: 'harvest' | 'state' | 'maxKm' | 'store', event: Event): void {
    const chosen = (event.target as HTMLSelectElement).value;
    const value = chosen === '' || chosen === 'any' ? null : name === 'maxKm' ? Number(chosen) : (chosen as Harvest | State);
    this.filters.update((filters) => ({ ...filters, [name]: value }));
  }
}
