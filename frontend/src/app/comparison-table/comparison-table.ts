import { Component, input, output } from '@angular/core';
import type { OfferView } from '../offer-row/offer-view';

/** One offer's column. */
export type Column = OfferView & { heading: string };

/** The offers head to head, one row per fact. */
@Component({
  selector: 'app-comparison-table',
  templateUrl: './comparison-table.html',
  styleUrl: './comparison-table.scss',
})
export class ComparisonTable {
  readonly columns = input.required<Column[]>();
  readonly removed = output<string>();
}
