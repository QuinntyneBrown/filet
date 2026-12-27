import type { Page } from '@playwright/test';
import { HomePage } from './home.page';

interface Tool { name: string; annotations: { readOnlyHint?: boolean } }
interface TestingDocument extends Document {
  modelContext: {
    getTools(): Promise<Tool[]>;
    executeTool(tool: Tool, input: object): Promise<string>;
  };
}

/** Chromium's experimental testing surface calls the registered tools in the real tab. */
export class WebMcpPage {
  readonly home: HomePage;
  constructor(private readonly page: Page) {
    this.home = new HomePage(page);
  }

  async open() {
    await this.home.open();
    await this.home.summary().waitFor();
  }

  disable(mode: 'missing' | 'rejected') {
    return this.page.addInitScript((mode) => {
      const value = mode === 'missing' ? undefined : { registerTool: () => Promise.reject(new Error('Disabled')) };
      for (const target of [document, navigator]) Object.defineProperty(target, 'modelContext', { value });
    }, mode);
  }

  discover() {
    return this.page.evaluate(async () => {
      const tools = await (document as TestingDocument).modelContext.getTools();
      return tools.map(t => [t.name, !!t.annotations?.readOnlyHint]).sort();
    });
  }

  private call(name: string, input: object) {
    return this.page.evaluate(async ({ name, input }) => {
      const context = (document as TestingDocument).modelContext;
      const tool = (await context.getTools()).find(t => t.name === name);
      if (!tool) return { status: 'missing', offers: [] };
      return JSON.parse(await context.executeTool(tool, input));
    }, { name, input });
  }

  search(input: object = {}) { return this.call('search_salmon_offers', input); }
  compare(offerIds: string[]) { return this.call('compare_salmon_offers', { offerIds }); }
  save(offerId: string) { return this.call('save_salmon_offer', { offerId }); }

  async decide(offerId: string, approve: boolean) {
    let message = '';
    this.page.once('dialog', async dialog => {
      message = dialog.message();
      if (approve) await dialog.accept();
      else await dialog.dismiss();
    });
    const result = await this.save(offerId);
    return { message, ...result };
  }

  expireDuringApproval() {
    return this.page.evaluate(() => {
      window.confirm = () => {
        Date.now = () => Date.parse('2026-12-25T00:00:00-05:00');
        return true;
      };
    });
  }
}
