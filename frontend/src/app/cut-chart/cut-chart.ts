import { Component, input } from '@angular/core';

/** One cut and the lowest current fresh price held for it, or what was last seen. */
export interface Cut {
  no: number;
  name: string;
  what: string;
  amount: string | null;
  per: string;
  note: string;
  sourceUrl: string | null;
  sourceLabel: string;
}

/** A salmon marked with its cuts, each with a price and where it was seen (L2-028). */
@Component({
  selector: 'app-cut-chart',
  templateUrl: './cut-chart.html',
  styleUrl: './cut-chart.scss',
})
export class CutChart {
  readonly cuts = input.required<Cut[]>();
  readonly verified = input.required<string>();
}
