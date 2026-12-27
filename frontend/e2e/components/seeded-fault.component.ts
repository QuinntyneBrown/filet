import type { Locator, Page } from '@playwright/test';

/** Breaks the drawn page on purpose, to show that each sweep measurement notices its own defect. */
export class SeededFault {
  constructor(private readonly page: Page) {}

  /** Adds a sheet of rules; a constructed sheet is allowed by the content security policy. */
  private rules(css: string) {
    return this.page.evaluate((text) => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(text);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    }, css);
  }

  noFocusRing() {
    return this.rules('.app *:focus-visible, *:focus-visible { outline: none !important; }');
  }

  /** A bar drawn over the whole window, as a sticky bar over the focused control would be. */
  coverEverything() {
    return this.page.evaluate(() => {
      const bar = document.body.appendChild(document.createElement('div'));
      for (const [name, value] of [['position', 'fixed'], ['inset', '0'], ['z-index', '999']]) bar.style.setProperty(name, value);
    });
  }

  tinyButton() {
    return this.page.evaluate(() => {
      const button = document.querySelector('main')!.appendChild(document.createElement('button'));
      for (const [name, value] of [['width', '12px'], ['height', '12px'], ['min-width', '0'], ['min-height', '0'], ['padding', '0']]) button.style.setProperty(name, value);
    });
  }

  /** A chosen option told apart from the others by the colour of its words and nothing else. */
  colourOnlyChoice() {
    return this.page.evaluate(() => {
      const group = document.querySelector('main')!.appendChild(document.createElement('div'));
      for (const chosen of [true, false]) {
        const option = group.appendChild(document.createElement('span'));
        option.textContent = 'option';
        option.setAttribute('aria-pressed', String(chosen));
        option.style.setProperty('color', chosen ? 'red' : 'green');
      }
    });
  }

  namelessButton() {
    return this.page.evaluate(() => void document.querySelector('main')!.appendChild(document.createElement('button')));
  }

  bareprice() {
    return this.page.evaluate(() => void (document.querySelector('main')!.appendChild(document.createElement('p')).textContent = 'Today only $4.44'));
  }

  tooWide() {
    return this.page.evaluate(() => {
      const line = document.querySelector('main')!.appendChild(document.createElement('p'));
      line.textContent = 'wide';
      line.style.setProperty('width', '2000px');
    });
  }

  endlessFlash() {
    return this.page.evaluate(() => void document.querySelector('main')!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 100, iterations: Infinity }));
  }

  /** A control the Tab key passes over. */
  unreachable(control: Locator) {
    return control.evaluate((el) => el.setAttribute('tabindex', '-1'));
  }
}
