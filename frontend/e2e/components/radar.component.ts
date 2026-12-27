import { expect, type Page } from '@playwright/test';

/** The store map and the equivalent list beside it. */
export class Radar {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('region', { name: 'Store radar' });
  }

  /** What stands in the radar's place when it could not be drawn. */
  failure() {
    return this.root().getByRole('alert');
  }

  tryAgain() {
    return this.failure().getByRole('link', { name: 'Try again' });
  }

  heading() {
    return this.page.getByRole('heading', { level: 2, name: 'Store radar' });
  }

  /** The radar is built when it comes near the screen. */
  async show() {
    // The placeholder is swapped for the radar as it comes into view, so a scroll can lose its target once.
    await expect(async () => {
      await this.heading().scrollIntoViewIfNeeded();
      await this.list().waitFor({ timeout: 1000 });
    }).toPass();
  }

  map() {
    return this.root().getByRole('group', { name: /^Map of audited stores/ });
  }

  markers() {
    return this.map().getByRole('button');
  }

  marker(store: string) {
    return this.map().getByRole('button', { name: new RegExp(`^\\d+ ${store.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')},`) });
  }

  /** The shape drawn for a marker: the SVG element and whether its outline is dashed. */
  async shape(store: string): Promise<string> {
    return this.marker(store).evaluate((pin) => {
      const first = pin.firstElementChild!;
      return `${first.tagName}${first.getAttribute('stroke-dasharray') ? ' dashed' : ''}${pin.querySelectorAll('circle').length === 2 ? ' double' : ''}`;
    });
  }

  list() {
    return this.root().getByRole('list', { name: 'Stores, closest by road first' });
  }

  rows() {
    return this.list().getByRole('listitem');
  }

  /** The control in the list that opens a store; its place in the list is its number on the map. */
  item(index: number) {
    return this.rows().nth(index).getByRole('button');
  }

  itemFor(store: string) {
    return this.rows().filter({ hasText: store }).getByRole('button');
  }

  text() {
    return this.root();
  }

  legend() {
    return this.root().getByRole('list', { name: 'Map key' });
  }

  excluded() {
    return this.root().getByTestId('radar-excluded');
  }
}
