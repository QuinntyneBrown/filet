import type { Locator } from '@playwright/test';

/** What is left of a control's look once the system's high-contrast palette has replaced the site's colours. */
export function paintedAs(control: Locator): Promise<string> {
  return control.evaluate((el) => {
    const style = getComputedStyle(el);
    // Shadows are dropped in forced colours and are left out on purpose; a focus ring is not a state.
    const edge = (side: 'top' | 'right' | 'bottom' | 'left') => ['width', 'style', 'color'].map((part) => style.getPropertyValue(`border-${side}-${part}`)).join(' ');
    // A clear ground shows what lies behind it, so the one that counts is the first painted on the way up.
    let ground: Element | null = el;
    while (ground && /, 0\)$/.test(getComputedStyle(ground).backgroundColor)) ground = ground.parentElement;
    const behind = getComputedStyle(ground ?? document.body).backgroundColor;
    return [behind, style.color, edge('top'), edge('right'), edge('bottom'), edge('left'), style.textDecorationLine].join(' | ');
  });
}
