import { Component, computed, input, output } from '@angular/core';

/** Says why no price is shown and offers to ask again. */
@Component({
  selector: 'app-load-error',
  templateUrl: './load-error.html',
  styleUrl: './load-error.scss',
})
export class LoadError {
  readonly reason = input.required<'load' | 'version'>();
  readonly retry = output<void>();

  protected readonly copy = computed(() =>
    this.reason() === 'version'
      ? { title: 'The prices moved on', body: 'The price list has changed. This page and the list are from different versions, so no price is shown until both match.', action: 'Fetch the current list' }
      : { title: 'The list didn’t arrive', body: 'The price list failed to load. We never show a price we could not load.', action: 'Retry' },
  );
}
