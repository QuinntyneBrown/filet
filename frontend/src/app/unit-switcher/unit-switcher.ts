import { Component, ElementRef, inject, signal } from '@angular/core';
import { UNITS } from '../core/codecs';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore, type Unit } from '../units/unit-store';

const STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** The radio group that sets the unit. One tab stop; the arrows move the choice. */
@Component({
  selector: 'app-unit-switcher',
  templateUrl: './unit-switcher.html',
  styleUrl: './unit-switcher.scss',
})
export class UnitSwitcher {
  private readonly store = inject(UnitStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly options = UNITS.map((unit) => ({ unit, label: UNIT_NAMES[unit].short }));
  protected readonly unit = this.store.unit;
  /** Silent until the shopper changes it, so a page load announces nothing. */
  protected readonly announcement = signal('');

  protected choose(unit: Unit): void {
    this.store.set(unit);
    this.announcement.set(`Prices shown ${UNIT_NAMES[unit].spoken}`);
  }

  protected move(event: KeyboardEvent): void {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (UNITS.indexOf(this.unit()) + step + UNITS.length) % UNITS.length;
    this.choose(UNITS[next]);
    this.host.nativeElement.querySelectorAll<HTMLElement>('[role="radio"]')[next].focus();
  }
}
