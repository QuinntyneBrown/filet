import type { Page } from '@playwright/test';

/** Measurements of the page as drawn. Each returns the offenders, so an empty list is a pass. */
export class Audit {
  constructor(private readonly page: Page) {}

  /** Horizontal page scroll, content past the edge of the window, and text cut off by its own box. */
  clipped(): Promise<string[]> {
    return this.page.evaluate(() => {
      const found: string[] = [];
      const root = document.documentElement;
      if (root.scrollWidth > root.clientWidth) found.push(`page scrolls sideways by ${root.scrollWidth - root.clientWidth}px`);
      const name = (el: Element) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')} "${(el.textContent ?? '').trim().slice(0, 30)}"`;
      const scope = document.querySelector('dialog[open]') ?? document.body;
      for (const el of scope.querySelectorAll<HTMLElement>('*')) {
        if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const own = [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim());
        if (!own || el.closest('.visually-hidden, .skip-link, [inert], option')) continue;
        const box = el.getBoundingClientRect();
        if (box.width <= 1) continue;
        const style = getComputedStyle(el);
        const cuts = (value: string) => value === 'hidden' || value === 'clip';
        if ((cuts(style.overflowX) && el.scrollWidth > el.clientWidth + 1) || (cuts(style.overflowY) && el.scrollHeight > el.clientHeight + 1)) found.push(`cut off: ${name(el)}`);
        // Past the window's edge is only fine inside something the shopper can scroll to it.
        let scrolls = false;
        for (let parent = el.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
          if (/auto|scroll/.test(getComputedStyle(parent).overflowX) && parent.scrollWidth > parent.clientWidth) scrolls = true;
        }
        if (!scrolls && (box.right > root.clientWidth + 1 || box.left < -1)) found.push(`past the edge: ${name(el)}`);
      }
      return found;
    });
  }

  /** Controls drawn on top of one another. */
  overlapping(): Promise<string[]> {
    return this.page.evaluate(() => {
      const scope = document.querySelector('dialog[open]') ?? document.querySelector('main')!;
      const controls = [...scope.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea')].filter(
        (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !el.closest('.visually-hidden, svg') && el.getBoundingClientRect().width > 1,
      );
      const boxes = controls.map((el) => ({ el, boxes: [...el.getClientRects()] }));
      const found: string[] = [];
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const [a, b] = [boxes[i], boxes[j]];
          if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
          // A sticky bar passes over what scrolls under it; that is not a layout overlap.
          const bar = (el: Element) => el.closest('.dock, .tabbar, .header, .toasts, .dialog__foot, .dialog__head');
          if (bar(a.el) !== bar(b.el)) continue;
          const hit = a.boxes.some((p) => b.boxes.some((q) => Math.min(p.right, q.right) - Math.max(p.left, q.left) > 2 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 2));
          if (hit) found.push(`${a.el.outerHTML.slice(0, 80)} over ${b.el.outerHTML.slice(0, 80)}`);
        }
      }
      return found;
    });
  }

  /**
   * Pointer targets smaller than `minimum` CSS px either way. Links inside a sentence are sized by the sentence,
   * which WCAG 2.5.8 excepts. With `primary` only the primary actions are measured.
   */
  smallTargets(minimum: number, primary = false): Promise<string[]> {
    return this.page.evaluate(
      ([min, onlyPrimary]) => {
        const scope = document.querySelector('dialog[open]') ?? document.body;
        const selector = onlyPrimary ? '.btn--primary, .tabbar__link, .slab__dir, .closed__retry' : 'a[href], button, input, select, textarea, [role="radio"], summary';
        return [...scope.querySelectorAll<Element>(selector)]
          .filter((el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !el.closest('.visually-hidden, .skip-link, [inert]'))
          .filter((el) => {
            if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') {
              const around = (el.parentElement!.textContent ?? '').replace(el.textContent ?? '', '').trim();
              if (around) return false;
            }
            const box = el.getBoundingClientRect();
            return box.width > 1 && (box.width < min - 0.5 || box.height < min - 0.5);
          })
          .map((el) => `${el.outerHTML.slice(0, 100)} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`);
      },
      [minimum, primary] as const,
    );
  }

  /** Text alone at twice its size, as a browser's text-only zoom draws it. */
  async doubleText() {
    await this.page.evaluate(() => {
      const all = [...document.querySelectorAll<HTMLElement>('body, body *')].filter((el) => el instanceof HTMLElement);
      const sizes = all.map((el) => parseFloat(getComputedStyle(el).fontSize));
      all.forEach((el, i) => el.style.setProperty('font-size', `${sizes[i] * 2}px`, 'important'));
    });
  }

  /** The WCAG 1.4.12 text spacing overrides. */
  async spaceText() {
    await this.page.evaluate(() => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync('* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }');
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    });
  }

  /** The text of every control and heading that can be read, to show nothing went missing. */
  contents(): Promise<string[]> {
    return this.page.evaluate(() =>
      [...(document.querySelector('dialog[open]') ?? document.body).querySelectorAll('h1, h2, h3, button, a[href], input, select')]
        .filter((el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
        .map((el) => (el.getAttribute('aria-label') ?? el.textContent ?? '').replace(/\s+/g, ' ').trim()),
    );
  }

  /** Images and graphics that are neither named nor hidden, and controls without a name. */
  unnamed(): Promise<string[]> {
    return this.page.evaluate(() => {
      const found: string[] = [];
      const shown = (el: Element) => !el.closest('[aria-hidden="true"], [inert]') && el.checkVisibility({ visibilityProperty: true });
      const named = (el: Element) => !!(el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.querySelector(':scope > title'));
      for (const img of document.querySelectorAll('img')) if (shown(img) && !img.hasAttribute('alt')) found.push(img.outerHTML.slice(0, 100));
      for (const svg of document.querySelectorAll('svg')) if (shown(svg) && !named(svg) && !svg.closest('svg [aria-label], [role="img"][aria-label], [role="group"][aria-label]')) found.push(svg.outerHTML.slice(0, 100));
      for (const control of document.querySelectorAll('button, a[href]')) {
        const alt = [...control.querySelectorAll('img')].map((img) => img.alt).join('');
        if (shown(control) && !named(control) && !(control.textContent ?? '').trim() && !alt) found.push(control.outerHTML.slice(0, 100));
      }
      return found;
    });
  }

  /** Prices read out without the unit they are priced in. */
  pricesWithoutUnit(): Promise<string[]> {
    return this.page.evaluate(() => {
      const found: string[] = [];
      // A condition or store note quoted from the catalog is read as published: it says what the figure buys.
      const unit = /non-members pay|portions? at|per |\/|kg|lb|100 ?g|serving|as sold|each|less|more|saves?|off\b|pack|tray|fillet|median|dearer|cheaper/i;
      const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!/\$\d/.test(node.textContent!) || !node.parentElement!.checkVisibility() || node.parentElement!.closest('[aria-hidden="true"]')) continue;
        // The words read with it: the nearest row, fact or paragraph, or the column that heads it.
        let holder = node.parentElement!.closest('li, p, dd, td, div, label, a, button')!;
        // A figure standing alone is read with the block it is in, where its unit follows it.
        if (!/[a-z]/i.test(holder.textContent!)) holder = holder.parentElement!;
        const heading = holder.closest('dd')?.previousElementSibling?.textContent ?? holder.closest('tr')?.querySelector('th')?.textContent ?? '';
        const read = `${heading} ${holder.textContent}`;
        if (!unit.test(read)) found.push(read.trim().slice(0, 100));
      }
      return found;
    });
  }

  /** Animations that run for longer than five seconds, which would need a way to pause them. */
  longAnimations(): Promise<string[]> {
    return this.page.evaluate(() =>
      document.getAnimations().flatMap((animation) => {
        const timing = animation.effect!.getComputedTiming();
        const lasts = Number(timing.endTime);
        return lasts > 5000 ? [`${(animation as CSSAnimation).animationName} lasts ${lasts}ms`] : [];
      }),
    );
  }

  /** How many times a second the fastest animation that changes what is seen repeats. */
  fastestRepeat(): Promise<number> {
    return this.page.evaluate(() =>
      Math.max(0, ...document.getAnimations().map((animation) => {
        const { duration, iterations } = animation.effect!.getComputedTiming();
        return (iterations ?? 1) > 1 ? 1000 / Number(duration) : 0;
      })),
    );
  }

  /** How many states are marked on the page, and those of them that say so in colour alone. */
  statuses(): Promise<{ marked: number; colourOnly: string[] }> {
    return this.page.evaluate(() => {
      const marks = [...document.querySelectorAll<HTMLElement>(
        '.badge, .notice, .proof__stamp, .ticket__flag, [aria-checked="true"], [aria-pressed="true"], [aria-current="page"], .inline-msg--error, [aria-invalid="true"]',
      )].filter((el) => el.checkVisibility());
      const colourOnly = marks
        .filter((el) => {
          if (el.matches('[aria-invalid="true"]')) return !document.getElementById((el.getAttribute('aria-describedby') ?? '').split(' ')[0])?.textContent?.trim();
          if ((el.innerText ?? '').trim() === '' && !el.querySelector('svg, img')) return true;
          if (!el.matches('[aria-checked="true"], [aria-pressed="true"], [aria-current="page"]')) return false;
          // A chosen control differs from its neighbours by fill, rule or weight as well as by hue: see its shape.
          const style = getComputedStyle(el);
          const bar = getComputedStyle(el, '::before');
          const after = getComputedStyle(el, '::after');
          const sibling = [...el.parentElement!.children].find((other) => other !== el && !other.matches('[aria-checked="true"], [aria-pressed="true"], [aria-current="page"]'));
          if (!sibling) return false;
          const other = getComputedStyle(sibling);
          // Alpha of a computed colour: "rgba(r, g, b, a)" or "color(... / a)"; anything else is opaque.
          const drawn = (colour: string) => !/^transparent$|, 0\)$|\/ 0\)$/.test(colour);
          const line = (s: CSSStyleDeclaration) => parseFloat(s.borderBottomWidth) > 0 && s.borderBottomStyle !== 'none' && drawn(s.borderBottomColor);
          const lum = (colour: string) => {
            const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
            paint.fillStyle = colour;
            paint.fillRect(0, 0, 1, 1);
            const [r, g, b] = [...paint.getImageData(0, 0, 1, 1).data].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
            return 0.2126 * r + 0.7152 * g + 0.0722 * b;
          };
          // The fill behind each, seen through anything that is not filled itself.
          const fill = (from: Element) => {
            let at: Element | null = from;
            while (at && !drawn(getComputedStyle(at).backgroundColor)) at = at.parentElement;
            return lum(getComputedStyle(at ?? document.body).backgroundColor);
          };
          const [light, dark] = [fill(el), fill(sibling)].sort((x, y) => y - x);
          const differs =
            (light + 0.05) / (dark + 0.05) >= 3 ||
            line(style) !== line(other) ||
            style.fontWeight !== other.fontWeight ||
            style.boxShadow !== other.boxShadow ||
            style.textDecorationLine !== other.textDecorationLine ||
            bar.content !== getComputedStyle(sibling, '::before').content ||
            after.content !== getComputedStyle(sibling, '::after').content ||
            /Saved|Added|On |✓/.test(el.innerText);
          return !differs;
        })
        .map((el) => el.outerHTML.slice(0, 120));
      return { marked: marks.length, colourOnly };
    });
  }
}
