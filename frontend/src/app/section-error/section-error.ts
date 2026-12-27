import { Component, input, output } from '@angular/core';

/** Stands in for one section that failed, so the others keep working (L2-046.5). */
@Component({
  selector: 'app-section-error',
  templateUrl: './section-error.html',
  styleUrl: './section-error.scss',
})
export class SectionError {
  readonly name = input.required<string>();
  /** The catch holds the page's heading, so its stand-in does too. */
  readonly top = input(false);
  readonly retry = output<void>();
}
