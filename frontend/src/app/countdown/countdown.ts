import { Component, computed, inject, input } from '@angular/core';
import { remaining } from '../domain/countdown';
import { shortDate } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';

/** What the hero's price has left. The only part of the page that changes as the minutes pass (L2-053.3). */
@Component({
  selector: 'app-countdown',
  templateUrl: './countdown.html',
  styleUrl: './countdown.scss',
})
export class Countdown {
  /** The flyer's last day, or null for a counter price, which has no window. */
  readonly end = input.required<string | null>();
  readonly expiresAt = input.required<number>();
  readonly lastDay = input.required<boolean>();
  /** When the price was checked. A device clock behind it is not believed (L2-032.5). */
  readonly checkedAt = input.required<number>();
  /** The day the price was checked, as it is shown. */
  readonly verified = input.required<string>();

  private readonly time = inject(TimeStore);

  protected readonly text = computed(() => {
    const end = this.end();
    if (!end) return `Counter price · verified ${this.verified()}`;
    const { days, hours, minutes, total } = remaining(this.expiresAt(), Math.max(this.time.now(), this.checkedAt()));
    if (!this.lastDay()) return `${days} d ${hours} h left · ends ${shortDate(end)}`;
    // On the day the clocks go back the last day is longer than 24 hours, so hours are counted whole.
    const whole = Math.floor(total / 60);
    return `Ends tonight · ${whole ? `${whole} h ` : ''}${minutes} min left`;
  });
}
