import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** An address for a store that is not in the catalog (L2-020.5). */
@Component({
  selector: 'app-store-not-found',
  imports: [RouterLink],
  templateUrl: './store-not-found.html',
  styleUrl: './store-not-found.scss',
})
export class StoreNotFound {}
