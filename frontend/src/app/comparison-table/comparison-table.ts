import { RouterLink } from '@angular/router';
import { Component, computed, input, output } from '@angular/core';
import type { Badge } from '../offer-row/offer-view';

/** One offer's column: every word already worked out. */
export interface Column {
  id: string;
  heading: string;
  product: string;
  /** Set when the price does not apply today. */
  status: Badge | null;
  notes: string[];
  serving: { amount: string; cheapest: boolean; fill: boolean; verdict: string | null; perKg: string } | null;
  unit: { amount: string; more: string | null } | null;
  species: string;
  cut: string;
  harvest: string;
  state: string;
  origin: string;
  score: string;
  yield: string;
  edible: string;
  hasYield: boolean;
  km: string;
  drive: string;
  validity: string;
  verifiedOn: string;
  sourceUrl: string | null;
  sourceLabel: string;
}

type TextKey = 'species' | 'cut' | 'harvest' | 'state' | 'origin' | 'score' | 'yield' | 'edible' | 'km' | 'drive' | 'validity';
interface Row { key: TextKey; label: string }

import { SaveButton } from '../save-button/save-button';
import { ProofButton } from '../proof-button/proof-button';
/** The offers head to head, one row per fact. */
@Component({
  imports: [ProofButton, RouterLink, SaveButton],
  selector: 'app-comparison-table',
  templateUrl: './comparison-table.html',
  styleUrl: './comparison-table.scss',
})
export class ComparisonTable {
  readonly columns = input.required<Column[]>();
  /** "Per kg", in the chosen unit. */
  readonly unitName = input.required<string>();
  readonly removed = output<string>();
  readonly explained = output<{ id: string; opener: HTMLElement }>();

  protected explain(event: Event, id: string): void {
    this.explained.emit({ id, opener: event.currentTarget as HTMLElement });
  }

  /** The rows of plain text. Edible cost is only a row when some offer has a sourced yield. */
  protected readonly rows = computed((): Row[] => [
    { key: 'species', label: 'Species' },
    { key: 'cut', label: 'Cut' },
    { key: 'harvest', label: 'Harvest' },
    { key: 'state', label: 'State' },
    { key: 'origin', label: 'Origin' },
    { key: 'score', label: 'Il Taglio score, out of 100' },
    { key: 'yield', label: 'Edible yield' },
    ...(this.columns().some((column) => column.hasYield) ? [{ key: 'edible', label: 'Per edible 170g' } as const] : []),
    { key: 'km', label: 'Road distance' },
    { key: 'drive', label: 'Drive (estimate)' },
    { key: 'validity', label: 'Validity' },
  ]);
}
