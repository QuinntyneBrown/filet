import { DOCUMENT, Injectable, inject } from '@angular/core';
import type { ShareData } from './share-data';

export type ShareOutcome = 'shared' | 'cancelled' | 'copied' | 'manual';

/** The text someone can paste: the facts, then the card address. */
export const pasteable = ({ text, url }: ShareData) => `${text} ${url}`;

/** The share sheet, else the clipboard, else it is for the shopper to copy (L2-027.2 to .4). */
@Injectable({ providedIn: 'root' })
export class ShareService {
  private readonly navigator = inject(DOCUMENT).defaultView!.navigator;

  async share(data: ShareData): Promise<ShareOutcome> {
    if (this.navigator.share) {
      try {
        await this.navigator.share(data);
        return 'shared';
      } catch (error) {
        // Closing the sheet is a choice, not a failure.
        if ((error as DOMException).name === 'AbortError') return 'cancelled';
      }
    }
    try {
      await this.navigator.clipboard.writeText(pasteable(data));
      return 'copied';
    } catch {
      return 'manual';
    }
  }
}
