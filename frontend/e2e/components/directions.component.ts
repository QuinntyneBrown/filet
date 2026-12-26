import type { Page } from '@playwright/test';

export type Provider = 'Google Maps' | 'Apple Maps';

/** The two map links in a dossier. */
export class Directions {
  constructor(private readonly page: Page) {}

  link(provider: Provider) {
    return this.page.getByRole('dialog').getByRole('link', { name: new RegExp(`^Directions to .+ in ${provider}$`) });
  }

  /** Follows the link and returns the tab it opens. The map service itself is answered here, not on the network. */
  async open(provider: Provider) {
    const context = this.page.context();
    await context.route(/^https:\/\/(www\.google\.com|maps\.apple\.com)\//, (route) => route.fulfill({ contentType: 'text/html', body: '<title>map</title>' }));
    const [tab] = await Promise.all([context.waitForEvent('page'), this.link(provider).click()]);
    await tab.waitForLoadState();
    return tab;
  }

  /** Every link that leaves the site, anywhere on the page. */
  async externalLinks(): Promise<{ href: string; rel: string }[]> {
    return this.page.locator('a[href^="http"]').evaluateAll((all) =>
      all.filter((a) => (a as HTMLAnchorElement).origin !== location.origin).map((a) => ({ href: (a as HTMLAnchorElement).href, rel: a.getAttribute('rel') ?? '' })),
    );
  }
}
