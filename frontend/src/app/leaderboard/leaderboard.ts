import { Component, computed, inject, input } from '@angular/core';
import type { Catalog } from '../domain/catalog.ts';
import { statusCounts } from '../domain/offer-status';
import { CLOCK } from '../time/clock';

/** The list of salmon offers that apply now. */
@Component({
  selector: 'app-leaderboard',
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss',
})
export class Leaderboard {
  readonly catalog = input.required<Catalog>();

  private readonly clock = inject(CLOCK);

  protected readonly current = computed(() => statusCounts(this.catalog().offers, this.clock.now()).current);
}
