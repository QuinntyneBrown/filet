import { DOCUMENT, Injectable, Injector, afterNextRender, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, skip } from 'rxjs';

/** After a route change, moves focus to the new view's heading. The first load is left alone. */
@Injectable({ providedIn: 'root' })
export class RouteFocus {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  start(): void {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        skip(1),
      )
      .subscribe((event) => {
        // The skip link asks for the prices themselves and focuses them.
        if (event.urlAfterRedirects.endsWith('#prices')) return;
        afterNextRender(() => this.document.querySelector<HTMLElement>('main h1')?.focus(), { injector: this.injector });
      });
  }
}
