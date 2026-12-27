import type { Page } from '@playwright/test';

/** A fallback standing in for one section that failed, and the faults that make one fail. */
export class SectionError {
  constructor(private readonly page: Page) {}

  in(section: 'Catch of the Week' | 'Salmon price leaderboard' | 'Truth Calculator' | 'Store radar') {
    return this.page.getByRole('alert').filter({ hasText: `${section} could not be shown.` });
  }

  retry(section: Parameters<SectionError['in']>[0]) {
    return this.in(section).getByRole('button', { name: 'Try again' });
  }

  /**
   * Makes the catch fail while it is drawn: only the catch joins store names with Intl.ListFormat, so the running
   * production build is faulted without any test hook in it.
   */
  async breakTheCatch() {
    await this.page.addInitScript(() => {
      const original = Intl.ListFormat.prototype.format;
      Intl.ListFormat.prototype.format = function (list: Iterable<string>) {
        if (!(window as unknown as { mended?: boolean }).mended) throw new Error('seeded section fault');
        return original.call(this, list);
      };
    });
  }

  async mend() {
    await this.page.evaluate(() => ((window as unknown as { mended: boolean }).mended = true));
  }
}
