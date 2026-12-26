import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { torontoDate, torontoInstant } from '../domain/offer-status';
import { CLOCK } from './clock';

/** How often the time is read: well inside the minute a lapsed price may take to leave the page (L2-004.4). */
const TICK_MS = 1000;

/** The first instant of the Toronto day after the one holding this instant. */
function nextMidnight(instant: number): number {
  const tomorrow = new Date(Date.parse(torontoDate(instant)) + 86_400_000);
  return torontoInstant(tomorrow.toISOString().slice(0, 10));
}

/**
 * The time on a page that stays open. `now` moves with every tick and is for countdowns only. `asOf` moves only
 * when a status can change, which is at midnight in Toronto, so lists and medians are not worked out again each tick.
 */
@Injectable({ providedIn: 'root' })
export class TimeStore {
  private readonly clock = inject(CLOCK);
  private readonly current = signal(this.clock.now());
  private readonly judged = signal(this.current());
  readonly now = this.current.asReadonly();
  readonly asOf = this.judged.asReadonly();
  private boundary = nextMidnight(this.current());

  constructor() {
    const tick = () => this.tick();
    const timer = setInterval(tick, TICK_MS);
    // A tab in the background may have its timers slowed; it catches up as soon as it is looked at.
    document.addEventListener('visibilitychange', tick);
    inject(DestroyRef).onDestroy(() => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    });
  }

  private tick(): void {
    const now = this.clock.now();
    this.current.set(now);
    // A clock set back also changes what is current.
    if (now >= this.boundary || now < this.judged()) {
      this.judged.set(now);
      this.boundary = nextMidnight(now);
    }
  }
}
