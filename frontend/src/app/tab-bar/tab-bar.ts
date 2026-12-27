import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CompareStore } from '../compare/compare-store';
import { ShortlistStore } from '../shortlist/shortlist-store';
import { NAVIGATION } from '../navigation';

@Component({
  selector: 'app-tab-bar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './tab-bar.html',
  styleUrl: './tab-bar.scss',
})
export class TabBar {
  protected readonly items = NAVIGATION;
  protected readonly compared = inject(CompareStore).count;
  protected readonly saved = inject(ShortlistStore).count;
}
