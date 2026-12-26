import { Component, ElementRef, afterNextRender, computed, input, model, output, viewChild } from '@angular/core';
import { ActiveFilters } from '../active-filters/active-filters';
import { NO_FILTERS, type ActiveFilter, type Counts, type Filters } from '../domain/filters';
import { FilterRibbon, type StoreChoice } from '../filter-ribbon/filter-ribbon';

/** The filters as a bottom sheet (L2-018.1). Every change applies at once, and the count says what it left. */
@Component({
  selector: 'app-filter-sheet',
  imports: [ActiveFilters, FilterRibbon],
  templateUrl: './filter-sheet.html',
  styleUrl: './filter-sheet.scss',
})
export class FilterSheet {
  readonly filters = model.required<Filters>();
  readonly counts = input.required<Counts>();
  readonly stores = input.required<StoreChoice[]>();
  readonly active = input.required<ActiveFilter[]>();
  readonly matching = input.required<number>();
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly closer = viewChild.required<ElementRef<HTMLButtonElement>>('closer');

  private readonly offers = computed(() => `${this.matching()} ${this.matching() === 1 ? 'offer' : 'offers'}`);
  protected readonly apply = computed(() => `Show ${this.offers()}`);
  protected readonly summary = computed(() =>
    this.matching() || !this.active().length
      ? `${this.offers()} ${this.matching() === 1 ? 'matches' : 'match'}`
      : `No matches for ${this.active().map((filter) => filter.label).join(', ')}`,
  );

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }

  /** Closing the element fires its close event, which Escape does too. */
  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected closeOnBackdrop(event: Event): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  protected clear(): void {
    this.filters.set(NO_FILTERS);
    this.focusCloser();
  }

  /** Where focus goes when the last chip has gone. */
  protected focusCloser(): void {
    this.closer().nativeElement.focus();
  }
}
