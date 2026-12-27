import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CompareStore } from '../compare/compare-store';
import { ShortlistStore } from '../shortlist/shortlist-store';
import { NAVIGATION } from '../navigation';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { UnitSwitcher } from '../unit-switcher/unit-switcher';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, ThemeToggle, UnitSwitcher],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly items = NAVIGATION;
  protected readonly compared = inject(CompareStore).count;
  protected readonly saved = inject(ShortlistStore).count;
}
