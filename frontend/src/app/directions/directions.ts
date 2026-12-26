import { Component, computed, input } from '@angular/core';
import { directionsUrls } from '../domain/directions';

/** The two map links for one store, from L5A 4E6 to its street address and nothing about the visitor (L2-022). */
@Component({
  selector: 'app-directions',
  templateUrl: './directions.html',
  styleUrl: './directions.scss',
  host: { class: 'dossier__go' },
})
export class Directions {
  readonly name = input.required<string>();
  readonly address = input.required<string>();

  protected readonly urls = computed(() => directionsUrls(this.address()));
}
