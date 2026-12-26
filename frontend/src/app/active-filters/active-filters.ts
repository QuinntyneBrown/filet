import { Component, ElementRef, Injector, afterNextRender, inject, input, output } from '@angular/core';
import type { ActiveFilter, Filters } from '../domain/filters';

/** Each filter that is on, as a chip that takes it off (L2-018.3), and "Clear filters". */
@Component({
  selector: 'app-active-filters',
  templateUrl: './active-filters.html',
  styleUrl: './active-filters.scss',
})
export class ActiveFilters {
  readonly active = input.required<ActiveFilter[]>();
  /** Off in the sheet, which has its own "Clear filters" at the foot. */
  readonly clearable = input(true);
  readonly removed = output<Filters>();
  readonly cleared = output<void>();
  /** The last chip went, so the parent says where focus goes. */
  readonly emptied = output<void>();

  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);

  /** The chip goes with its filter, so focus moves to the chip now in its place. */
  protected remove(filter: ActiveFilter, index: number): void {
    this.removed.emit(filter.without);
    afterNextRender(() => {
      const chips = this.host.nativeElement.querySelectorAll<HTMLElement>('.chip');
      const next = chips[Math.min(index, chips.length - 1)];
      if (next) next.focus();
      else this.emptied.emit();
    }, { injector: this.injector });
  }
}
