import { Component, computed, inject } from '@angular/core';
import { Marble } from '../marble/marble';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

/** Placeholder shapes for the hero and the list while the catalog is on its way. It holds no digit of a price. */
@Component({
  selector: 'app-loading-skeleton',
  imports: [Marble],
  templateUrl: './loading-skeleton.html',
  styleUrl: './loading-skeleton.scss',
})
export class LoadingSkeleton {
  private readonly units = inject(UnitStore);
  protected readonly per = computed(() => UNIT_NAMES[this.units.unit()].per);
}
