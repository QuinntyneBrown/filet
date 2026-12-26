import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-skip-link',
  templateUrl: './skip-link.html',
  styleUrl: './skip-link.scss',
})
export class SkipLink {
  private readonly router = inject(Router);

  /** The prices are on the home view, so go there first when the shopper is elsewhere. */
  protected async skip(event: Event): Promise<void> {
    event.preventDefault();
    if (!document.getElementById('prices')) await this.router.navigate(['/'], { fragment: 'prices' });
    requestAnimationFrame(() => document.getElementById('prices')?.focus());
  }
}
