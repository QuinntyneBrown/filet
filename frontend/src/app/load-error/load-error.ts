import { Component, computed, input, output } from '@angular/core';
import closedDark from '../../../public/art/closed-art-1-dark.svg' with { loader: 'text' };
import closedLight from '../../../public/art/closed-art-1-light.svg' with { loader: 'text' };
import { StickerSum } from '../sticker-sum/sticker-sum';

const COPY = {
  load: { title: 'The list didn’t arrive', body: 'The price list failed to load. We never show a price we could not load.', action: 'Retry' },
  version: { title: 'The prices moved on', body: 'The price list has changed. This page and the list are from different versions, so no price is shown until both match.', action: 'Fetch the current list' },
  offline: { title: 'No signal at the banco', body: 'You are offline. The price list needs a connection the first time. We try again when you are back online.', action: 'Retry' },
};

// This view is most needed when nothing else can be fetched, so its drawings travel with the code (L2-046.3).
const inline = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

/** Says why no price is shown and offers to ask again. */
@Component({
  selector: 'app-load-error',
  imports: [StickerSum],
  templateUrl: './load-error.html',
  styleUrl: './load-error.scss',
})
export class LoadError {
  readonly reason = input.required<'load' | 'version' | 'offline'>();
  readonly retry = output<void>();

  protected readonly art = { light: inline(closedLight), dark: inline(closedDark) };
  protected readonly copy = computed(() => COPY[this.reason()]);
}
