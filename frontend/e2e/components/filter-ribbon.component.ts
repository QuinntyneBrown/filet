import type { Page } from '@playwright/test';

export type ChipGroup = 'Species' | 'Cut';
export type SelectName = 'Harvest' | 'State' | 'Max driving distance' | 'Store';

/** The filter controls and the chips of the filters that are on. */
export class FilterRibbon {
  constructor(private readonly page: Page) {}

  sortControl() {
    return this.board().getByRole('combobox', { name: 'Sort by' });
  }

  async sortBy(choice: 'Lowest $/kg' | 'Highest $/kg' | 'Highest Il Taglio' | 'Closest drive') {
    await this.sortControl().selectOption({ label: choice });
  }

  /** One of the dock's quick filters, the phone's shortcuts. */
  quick(label: string) {
    return this.page.getByRole('group', { name: 'Quick filters' }).getByRole('button', { name: label, exact: true });
  }

  dockSort(choice: 'Cheapest' | 'Priciest' | 'Il Taglio' | 'Closest') {
    return this.page.getByRole('group', { name: 'Sort by' }).getByRole('button', { name: choice });
  }

  /** How far a dock button's words run past the button, in pixels. */
  dockOverflow(choice: 'Cheapest' | 'Priciest' | 'Il Taglio' | 'Closest') {
    return this.dockSort(choice).evaluate((button) => button.scrollWidth - button.clientWidth);
  }

  /** Whether focus is on a control, not on the page body. */
  focusIsOnControl() {
    return this.page.evaluate(() => !!document.activeElement?.matches('button, select, a[href], input, h2[tabindex]'));
  }

  private board() {
    return this.page.getByRole('region', { name: 'Salmon price leaderboard' });
  }

  /** A species or cut choice; its name ends with the number of offers it has. */
  option(group: ChipGroup, label: string) {
    return this.board().getByRole('group', { name: group }).getByRole('button', { name: new RegExp(`^${label.replace('/', '\\/')} \\d+$`) });
  }

  select(name: SelectName) {
    return this.board().getByRole('combobox', { name });
  }

  selectOption(name: SelectName, label: string | RegExp) {
    return this.select(name).locator('option', { hasText: label });
  }

  /** The words of every choice in a list, in order. */
  choices(name: SelectName) {
    return this.select(name).locator('option');
  }

  async choose(group: ChipGroup, label: string) {
    await this.option(group, label).click();
  }

  async set(name: SelectName, value: string) {
    await this.select(name).selectOption(value);
  }

  chip(label: string) {
    return this.page.getByRole('button', { name: `Remove filter: ${label}`, exact: true });
  }

  chips() {
    return this.page.getByRole('button', { name: /^Remove filter: / });
  }

  clearControl() {
    return this.board().getByRole('button', { name: 'Clear filters' });
  }

  async clear() {
    await this.clearControl().first().click();
  }

  /**
   * Activates a species or cut choice inside the page and returns the milliseconds until the count
   * has changed and the new list has been laid out.
   */
  async timeChoice(group: ChipGroup, label: string): Promise<number> {
    const choice = await this.option(group, label).elementHandle();
    return this.page.evaluate(
      (button) =>
        new Promise<number>((resolve) => {
          const count = document.querySelector('[data-testid="board-count"]')!;
          const before = count.textContent;
          const start = performance.now();
          new MutationObserver((_, observer) => {
            if (count.textContent === before) return;
            observer.disconnect();
            void document.body.offsetHeight;
            resolve(performance.now() - start);
          }).observe(count, { childList: true, subtree: true, characterData: true });
          (button as HTMLButtonElement).click();
        }),
      choice!,
    );
  }
}
