import type { Locator, Page } from '@playwright/test';

/** What the focus indicator of the focused control looks like. */
export interface Ring {
  control: string;
  width: number;
  contrast: number;
  /** Something else is drawn over the control, such as a sticky bar. */
  hidden: boolean;
}

/** Moving through a page with the keyboard only. */
export class FocusWalk {
  constructor(private readonly page: Page) {}

  /** Presses Tab until the control has focus. False when a whole lap of the page does not reach it. */
  async tabTo(target: Locator, limit = 500): Promise<boolean> {
    await target.waitFor({ state: 'attached' });
    for (let i = 0; i < limit; i++) {
      if (await target.evaluate((el) => el === document.activeElement)) return true;
      await this.page.keyboard.press('Tab');
    }
    return false;
  }

  async press(key: 'Enter' | 'Space' | 'Escape' | 'ArrowLeft' | 'ArrowRight' | 'ArrowDown') {
    await this.page.keyboard.press(key);
  }

  async type(text: string) {
    await this.page.keyboard.type(text);
  }

  /** Tabs once round the page, measuring each control's indicator. The lap ends at the first control met again. */
  async rings(limit = 450): Promise<Ring[]> {
    const rings: Ring[] = [];
    for (let i = 0; i < limit; i++) {
      await this.page.keyboard.press('Tab');
      const ring = await this.page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        if (el.dataset['walked']) return 'round' as const;
        el.dataset['walked'] = 'yes';
        const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
        const rgba = (colour: string) => {
          paint.clearRect(0, 0, 1, 1);
          paint.fillStyle = colour;
          paint.fillRect(0, 0, 1, 1);
          return paint.getImageData(0, 0, 1, 1).data;
        };
        const lum = (c: Uint8ClampedArray) => {
          const [r, g, b] = [c[0], c[1], c[2]].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const ratio = (a: string, b: string) => {
          const [hi, lo] = [lum(rgba(a)), lum(rgba(b))].sort((x, y) => y - x);
          return (hi + 0.05) / (lo + 0.05);
        };
        // The ring may be drawn by the control, or by what wraps it, such as the input inside a labelled box.
        let ringed: HTMLElement = el;
        for (let up: HTMLElement | null = el; up && up !== document.body; up = up.parentElement) {
          if (getComputedStyle(up).outlineStyle !== 'none') {
            ringed = up;
            break;
          }
        }
        const style = getComputedStyle(ringed);
        const inside = parseFloat(style.outlineOffset) < 0;
        let behind: HTMLElement | null = inside ? ringed : ringed.parentElement;
        while (behind && rgba(getComputedStyle(behind).backgroundColor)[3] < 250) behind = behind.parentElement;
        const ground = behind ? getComputedStyle(behind).backgroundColor : getComputedStyle(document.body).backgroundColor;
        const box = el.getClientRects()[0] ?? el.getBoundingClientRect();
        const points = [
          [box.left + box.width / 2, box.top + box.height / 2],
          [box.left + 2, box.top + box.height / 2],
          [box.right - 2, box.top + box.height / 2],
        ];
        const covered = ([x, y]: number[]) => {
          const top = document.elementFromPoint(x, y);
          return !top || !(el.contains(top) || top.contains(el) || top.closest('label')?.contains(el));
        };
        return {
          control: el.outerHTML.slice(0, 110),
          width: style.outlineStyle === 'none' ? 0 : parseFloat(style.outlineWidth),
          contrast: Math.round(ratio(style.outlineColor, ground) * 100) / 100,
          hidden: points.every(covered),
        };
      });
      if (ring === 'round') break;
      if (ring) rings.push(ring);
    }
    return rings;
  }

  /**
   * Tabs from the top until focus comes round again. `backwards` names each control reached after one that
   * follows it in the page; `returned` says the lap ended where it began, so nothing held focus on the way.
   */
  async lap(limit = 600): Promise<{ stops: number; backwards: string[]; returned: boolean }> {
    const backwards: string[] = [];
    let stops = 0;
    for (let i = 0; i < limit; i++) {
      await this.page.keyboard.press('Tab');
      const step = await this.page.evaluate(() => {
        const w = window as unknown as { first?: Element; last?: Element };
        const el = document.activeElement;
        if (!el || el === document.body) return { outside: true, back: null, again: false };
        if (el === w.first) return { outside: false, back: null, again: true };
        const back = w.last && !(w.last.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) ? el.outerHTML.slice(0, 80) : null;
        w.first ??= el;
        w.last = el;
        return { outside: false, back, again: false };
      });
      if (step.again) return { stops, backwards, returned: true };
      if (step.outside) continue;
      stops++;
      if (step.back) backwards.push(step.back);
    }
    return { stops, backwards, returned: false };
  }

  /** Starts keeping what live regions say from now on. */
  async listen() {
    await this.page.evaluate(() => {
      const said: { polite: boolean; text: string }[] = [];
      (window as unknown as { said: typeof said }).said = said;
      const last = new Map<Element, string>();
      const regions = () => document.querySelectorAll('[aria-live], [role="status"], [role="alert"]');
      const read = (el: Element) => (el.textContent ?? '').replace(/\s+/g, ' ').trim();
      for (const region of regions()) last.set(region, read(region));
      new MutationObserver(() => {
        for (const region of regions()) {
          // A region inside another is heard through the outer one only once.
          if (region.parentElement?.closest('[aria-live], [role="status"], [role="alert"]')) continue;
          const text = read(region);
          if (text && last.get(region) !== text) said.push({ polite: region.getAttribute('role') !== 'alert' && region.getAttribute('aria-live') !== 'assertive', text });
          last.set(region, text);
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    });
  }

  said(): Promise<{ polite: boolean; text: string }[]> {
    return this.page.evaluate(() => (window as unknown as { said: { polite: boolean; text: string }[] }).said.splice(0));
  }
}
