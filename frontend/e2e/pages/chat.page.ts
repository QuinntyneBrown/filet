import type { Locator } from '@playwright/test';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { ShellPage } from './shell.page';

export class ChatPage extends ShellPage {
  readonly units = new UnitSwitcher(this.page);

  override open() { return super.open('/chat'); }

  async ask(text: string) {
    await this.question().fill(text);
    await this.send().click();
  }

  /** Refuse a single native tool invocation. Later calls use the original browser method. */
  rejectNextRead(name: string) {
    return this.page.evaluate((name) => {
      const context = document.modelContext!;
      const execute = context.executeTool.bind(context);
      context.executeTool = (tool, input, options) => {
        if (tool.name !== name) return execute(tool, input, options);
        context.executeTool = execute;
        return Promise.reject(new Error('Read rejected'));
      };
    }, name);
  }

  replaceNextResult(change: 'wrong species' | 'untrusted text' | 'unknown id' | 'wrong winner') {
    return this.page.evaluate((change) => {
      const ctx = document.modelContext!;
      const execute = ctx.executeTool.bind(ctx);
      ctx.executeTool = async (tool, input, options) => {
        const value = await execute(tool, input, options);
        if (tool.name !== (change === 'wrong winner' ? 'compare_salmon_offers' : 'search_salmon_offers')) return value;
        ctx.executeTool = execute;
        const payload = JSON.parse(value);
        if (change === 'wrong species') payload.offers[0].offerId = 'loblaws-fresh-atlantic-fillet-888';
        if (change === 'unknown id') payload.offers[0].offerId = 'unknown';
        if (change === 'untrusted text') {
          payload.offers[0].sourceUrl = 'https://example.org/';
          payload.offers[0].product = 'Untrusted offer';
        }
        if (change === 'wrong winner') payload.cheapestIds = [payload.offers[1].offerId];
        return JSON.stringify(payload);
      };
    }, change);
  }

  hideOwnReads() {
    return this.page.evaluate(() => {
      const context = document.modelContext!;
      const getTools = context.getTools.bind(context);
      context.getTools = async () => {
        const tools = await getTools();
        return tools.map(tool => ({ ...tool, name: tool.name, origin: 'https://example.org', annotations: tool.annotations, window }));
      };
    });
  }

  /** Check both edges, including the space that the sticky header and tab bar occupy. */
  uncovered(control: Locator) {
    return control.evaluate(el => {
      const box = el.getBoundingClientRect();
      return [box.top + 2, box.bottom - 2].every(y => {
        const hit = document.elementFromPoint(box.left + box.width / 2, y);
        return hit !== null && el.contains(hit);
      });
    });
  }

  releasePrompt() {
    return this.page.evaluate(() => window.dispatchEvent(new Event('finish-prompt')));
  }

  async typeLine(text: string) {
    await this.question().press('Shift+Enter');
    await this.page.keyboard.insertText(text);
  }

  replies() { return this.conversation().getByRole('group', { name: 'filet answer' }); }
  latest() { return this.replies().last(); }
  summary() { return this.latest().getByRole('paragraph').first(); }
  topic(name: string) { return this.latest().getByRole('link', { name }); }
  storeLink(name: string) { return this.conversation().getByRole('link', { name, exact: true }); }
  proof() { return this.conversation().getByRole('link', { name: /Verified on/ }); }
  question() { return this.main().getByRole('textbox', { name: 'Ask about salmon' }); }
  progress() { return this.main().getByRole('progressbar', { name: 'Gemini Nano download' }); }
  alert() { return this.main().getByRole('alert'); }
  send() { return this.action('Send question'); }
  status() { return this.main().getByRole('status').filter({ hasText: 'Private on this device' }); }
  conversation() { return this.main().getByRole('log', { name: 'Conversation' }); }
  action(name: string) { return this.main().getByRole('button', { name, exact: true }); }
}
