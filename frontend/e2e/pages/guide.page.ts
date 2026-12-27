import type { Page } from '@playwright/test';

/** The buyer's guide at /guide: the cut chart, the contents and one section per topic. */
export class GuidePage {
  constructor(private readonly page: Page) {}

  open(hash = '') {
    return this.page.goto(`/guide${hash}`);
  }

  title() {
    return this.page.getByRole('heading', { level: 1 });
  }

  contents() {
    return this.page.getByRole('navigation', { name: 'Guide topics' }).getByRole('link');
  }

  async follow(topic: string) {
    await this.page.getByRole('navigation', { name: 'Guide topics' }).getByRole('link', { name: topic, exact: true }).click();
  }

  topicHeading(topic: string) {
    return this.page.getByRole('heading', { level: 2, name: topic, exact: true });
  }

  section(topic: string) {
    return this.page.getByRole('article', { name: topic, exact: true });
  }

  cut(name: string) {
    return this.page.getByRole('figure', { name: 'Know your cut' }).getByRole('listitem').filter({ hasText: name });
  }

  async tryCalculator() {
    await this.page.getByRole('link', { name: 'Try it in the Truth Calculator' }).click();
  }

  calculatorPrice() {
    return this.page.getByRole('region', { name: 'Truth Calculator' }).getByLabel('Price ($)');
  }

  availability() {
    return this.page.getByTestId('availability');
  }

  /** Each paragraph that speaks of safety or eating fish raw, with the named sources it links to. */
  safetyStatements(): Promise<{ text: string; sources: string[] }[]> {
    return this.page.locator('main p').evaluateAll((paragraphs) =>
      paragraphs
        .filter((p) => /\b(raw|cook(ed|ing)?|thaw\w*|fridge|refrigerat\w*|listeria|parasites?)\b|°C/i.test(p.textContent ?? ''))
        .map((p) => ({
          text: (p.textContent ?? '').trim(),
          sources: [...p.querySelectorAll('a[href^="https://"]')].map((a) => (a.textContent ?? '').trim()),
        })),
    );
  }

  /** The longest rendered line in characters, over all running text. */
  longestLine(): Promise<number> {
    return this.page.locator('main').evaluate((main) => {
      let longest = 0;
      for (const block of main.querySelectorAll('p, li:not(:has(p)), figcaption:not(:has(p))')) {
        const lines = new Map<number, number>();
        const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          for (let i = 0; i < node.textContent!.length; i++) {
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            const box = range.getClientRects()[0];
            // Hidden text takes no room on a line.
            if (!box || box.width === 0 || (node.parentElement as HTMLElement).closest('.visually-hidden')) continue;
            const line = Math.round(box.bottom / 8);
            lines.set(line, (lines.get(line) ?? 0) + 1);
          }
        }
        longest = Math.max(longest, ...lines.values());
      }
      return longest;
    });
  }
}
