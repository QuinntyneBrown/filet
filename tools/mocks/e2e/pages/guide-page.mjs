import { MockPage } from './mock-page.mjs';

export class GuidePage extends MockPage {
  constructor(page) {
    super(page);
    this.title = page.getByRole('heading', { level: 1, name: 'At the fish counter' });
    this.topics = page.getByRole('navigation', { name: 'Guide topics' }).getByRole('link');
    this.cuts = page.getByRole('figure', { name: 'Know your cut' });
    this.fishDrawing = this.cuts.getByRole('img', { name: /whole salmon marked with five cuts/ });
    this.tryCalculator = page.getByRole('link', { name: 'Try it in the Truth Calculator' });
    this.staleBanner = page.getByRole('status').filter({ hasText: 'These prices need checking.' });
  }
  topicHeading(name) {
    return this.page.getByRole('heading', { level: 2, name, exact: true });
  }
  goto(state = 'default', query) {
    return this.open(`pages/guide/${state}.html`, query);
  }
}
