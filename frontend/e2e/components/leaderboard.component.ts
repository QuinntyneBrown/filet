import type { Page } from '@playwright/test';

/** The ranked list of offers on the home page. */
export class Leaderboard {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('region', { name: 'Salmon price leaderboard' });
  }

  heading() {
    return this.page.getByRole('heading', { level: 2, name: 'Salmon price leaderboard' });
  }

  count() {
    return this.page.getByTestId('board-count');
  }
}
