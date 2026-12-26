import type { Page } from '@playwright/test';

/** The "How this is scored" dialog. */
export class ScoreDialog {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('dialog', { name: 'How this is scored' });
  }

  total() {
    return this.root().getByTestId('score-total');
  }

  weights() {
    return this.root().getByTestId('score-weight');
  }

  components() {
    return this.root().getByTestId('score-value');
  }

  closeButton() {
    return this.root().getByRole('button', { name: 'Close' });
  }

  async close() {
    await this.closeButton().click();
  }

  async done() {
    await this.root().getByRole('button', { name: 'Done' }).click();
  }

  async escape() {
    await this.page.keyboard.press('Escape');
  }
}
