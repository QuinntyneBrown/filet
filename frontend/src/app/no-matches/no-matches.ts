import { Component, input, output } from '@angular/core';
import type { Filters } from '../domain/filters';

/** One filter that could be let go, and what that alone would bring back (L2-044.4). */
export interface Way { key: string; drop: string; without: Filters; amount: string; unit: string | null; what: string }

/** The filters match nothing: say which they are, and offer the ways back (L2-044). */
@Component({
  selector: 'app-no-matches',
  templateUrl: './no-matches.html',
  styleUrl: './no-matches.scss',
})
export class NoMatches {
  readonly summary = input.required<string>();
  readonly ways = input.required<Way[]>();
  readonly verified = input.required<string>();
  readonly taken = output<Filters>();
  readonly cleared = output<void>();
  readonly changed = output<void>();
}
