import type { Page } from '@playwright/test';

/** What the browser keeps for this site, and the ways it can refuse to. */
export class SavedChoices {
  constructor(private readonly page: Page) {}

  /** Every storage call throws, as in a blocked or private-mode browser. The error text carries `content`. */
  async blockStorage(content = 'blocked') {
    await this.page.addInitScript((text) => {
      for (const name of ['getItem', 'setItem', 'removeItem', 'clear'] as const) {
        Storage.prototype[name] = () => {
          throw new DOMException(text, 'SecurityError');
        };
      }
    }, content);
  }

  /** Reads work and writes are refused for want of room, until `restoreWrites`. */
  async fillStorage() {
    await this.page.addInitScript(() => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key: string, value: string) {
        if (!sessionStorage.length && !(window as unknown as { room?: boolean }).room) throw new DOMException('full', 'QuotaExceededError');
        original.call(this, key, value);
      };
    });
  }

  async restoreWrites() {
    await this.page.evaluate(() => ((window as unknown as { room: boolean }).room = true));
  }

  /** Everything kept for this site: local and session storage, and cookies. */
  async dump(): Promise<{ local: Record<string, string>; session: string[]; cookies: string }> {
    const kept = await this.page.evaluate(() => ({
      local: Object.fromEntries(Object.entries(localStorage)) as Record<string, string>,
      session: Object.keys(sessionStorage),
      cookies: document.cookie,
    }));
    return { ...kept, cookies: kept.cookies + (await this.page.context().cookies()).map((c) => c.name).join() };
  }
}
