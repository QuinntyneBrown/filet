import { Component } from '@angular/core';
import { Marble } from '../marble/marble';

/** Placeholder shapes for the hero and the list while the catalog is on its way. It holds no digit of a price. */
@Component({
  selector: 'app-loading-skeleton',
  imports: [Marble],
  templateUrl: './loading-skeleton.html',
  styleUrl: './loading-skeleton.scss',
})
export class LoadingSkeleton {}
