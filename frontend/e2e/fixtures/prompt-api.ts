import type { Page } from '@playwright/test';

export interface ModelScenario {
  availability?: 'available' | 'downloadable' | 'downloading' | 'unavailable' | 'missing';
  replies?: (Record<string, unknown> | 'fail' | 'hold')[];
  downloads?: ('stop' | 'fail' | 'finish')[];
}

/** Only the optional browser API is controlled. The app, catalog and registered tools are real. */
export function installPromptApi(page: Page, scenario: ModelScenario) {
  return page.addInitScript(({ availability = 'available', downloads = [], replies = [] }: ModelScenario) => {
    let open = false;
    const model = {
      async availability() { return availability; },
      async create(options: { signal: AbortSignal; monitor?: (events: EventTarget) => void }) {
        if (open) throw new Error('Previous session still in use');
        if (availability !== 'available') {
          if (!navigator.userActivation.isActive) throw new Error('Needs a download gesture');
          const events = new EventTarget();
          options.monitor?.(events);
          events.dispatchEvent(Object.assign(new Event('downloadprogress'), { loaded: 0.42 }));
          const outcome = downloads.shift();
          if (outcome === 'stop') {
            await new Promise((_, reject) => options.signal.addEventListener('abort', () => reject(options.signal.reason), { once: true }));
          }
          if (outcome !== 'finish') throw new Error('No space');
          availability = 'available';
        }
        open = true;
        return {
          async prompt(input: string, config: { signal: AbortSignal; responseConstraint: object }) {
            if (!input.trim() || !config.responseConstraint || !config.signal) throw new Error('Expected a constrained local prompt');
            const reply = replies.shift();
            if (!reply || reply === 'fail') throw new Error('Model unavailable');
            if (reply === 'hold') {
              await new Promise((resolve) => window.addEventListener('finish-prompt', resolve, { once: true }));
            }
            return JSON.stringify({
              intent: 'price', species: 'keep', cut: 'keep', state: 'keep', harvest: 'keep',
              people: 0, maxKm: 0, topic: 'none', ...(reply === 'hold' ? {} : reply),
            });
          },
          destroy() { open = false; },
        };
      },
    };
    Object.defineProperty(window, 'LanguageModel', { value: availability === 'missing' ? undefined : model });
  }, scenario);
}

/** The normal request guard also forbids any third-party request. */
export async function watchQuestion(page: Page, marker: string, problems: string[]) {
  function protect(value: string, location: string) {
    if (value.includes(marker)) problems.push('Question leaked to ' + location);
  }
  page.on('request', request => protect(request.url() + request.postData(), 'network'));
  page.on('console', message => protect(message.text(), 'console'));
  page.on('framenavigated', frame => protect(frame.url(), 'navigation'));
  page.on('dialog', async dialog => {
    problems.push('Unexpected permission or save prompt');
    await dialog.dismiss();
  });
  await page.addInitScript(marker => {
    const store = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if ((key + value).includes(marker)) {
        console.error('Attempted to save private question text');
        throw new Error('Private text cannot be persisted');
      }
      store.call(this, key, value);
    };
  }, marker);
}
