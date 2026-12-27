import type { Page } from '@playwright/test';

/** The device's connection, and the catalog request as a shopper with a bad one meets it. */
export class Connection {
  private requests = 0;

  constructor(private readonly page: Page) {}

  goOffline() {
    return this.page.context().setOffline(true);
  }

  goOnline() {
    return this.page.context().setOffline(false);
  }

  /** The catalog requests made since it started failing. */
  catalogRequests() {
    return this.requests;
  }

  /** Every catalog request fails until `restoreCatalog`; the device drops offline before the first one does. */
  async loseSignalWhileLoading() {
    await this.page.route('**/data/catalog.*.json', async (route) => {
      this.requests += 1;
      // The page is up and waiting for the prices when the signal goes, and knows it has gone before the request fails.
      if (await this.page.evaluate(() => navigator.onLine)) {
        await this.page.getByTestId('skeleton').first().waitFor();
        await this.page.context().setOffline(true);
        await this.page.waitForFunction(() => !navigator.onLine);
      }
      await route.abort('internetdisconnected');
    });
  }

  async failCatalog(status?: number) {
    await this.page.route('**/data/catalog.*.json', (route) => {
      this.requests += 1;
      return status ? route.fulfill({ status, body: '' }) : route.abort('failed');
    });
  }

  /** The code for one view fails to arrive until `restoreCode`. It is known by the element it draws. */
  async failCode(element: string) {
    await this.page.route('**/chunk-*.js', async (route) => {
      const response = await route.fetch();
      if ((await response.text()).includes(element)) await route.abort('failed');
      else await route.fulfill({ response });
    });
  }

  restoreCode() {
    // Waits for the requests already being looked at, so none is left half answered.
    return this.page.unrouteAll({ behavior: 'wait' });
  }

  async restoreCatalog() {
    this.requests = 0;
    await this.page.unroute('**/data/catalog.*.json');
    await this.page.route('**/data/catalog.*.json', (route) => {
      this.requests += 1;
      return route.continue();
    });
  }

  /** Exercise a shopper who navigates while the browser is still busy. Network
   * requests, navigation and rendering stay live. Only idle work is queued. */
  holdIdleWork() {
    return this.page.addInitScript(() => {
      const schedule = window.requestIdleCallback;
      const cancel = window.cancelIdleCallback;
      const held = new Map<number, () => void>();
      let id = 0;
      window.requestIdleCallback = (task, options) => {
        held.set(++id, () => window.requestIdleCallback(task, options));
        return id;
      };
      window.cancelIdleCallback = handle => { held.delete(handle); };
      window.addEventListener('release-idle-work', () => {
        window.requestIdleCallback = schedule;
        window.cancelIdleCallback = cancel;
        for (const submit of held.values()) submit();
      }, { once: true });
    });
  }

  releaseIdleWork() {
    return this.page.evaluate(() => window.dispatchEvent(new Event('release-idle-work')));
  }

  /** The guide's two illustrations are fetched on first view, even offline. */
  watchOfflineRequests() {
    const unexpected: string[] = [];
    this.page.on('request', request => {
      const path = new URL(request.url()).pathname;
      if (path !== '/art/cuts-fish-light.svg' && path !== '/art/cuts-fish-dark.svg') unexpected.push(path);
    });
    return unexpected;
  }

  preloaded() {
    return this.page.locator('html[data-offline-ready]');
  }

  /** Resolves when the views a shopper has not opened yet are on the device. */
  async ready() {
    await this.preloaded().waitFor();
  }
}
