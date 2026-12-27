import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';

/** Every part of the site that is otherwise fetched when first asked for. */
const LATER = [
  () => import('../compare-page/compare-page'),
  () => import('../lista-page/lista-page'),
  () => import('../deal-page/deal-page'),
  () => import('../guide-page/guide-page'),
  () => import('../chat-page/chat-page'),
  () => import('../leaderboard/leaderboard'),
  () => import('../truth-calculator/truth-calculator'),
  () => import('../radar/radar'),
  () => import('../dossier/dossier'),
  () => import('../price-source/price-source'),
  () => import('../score-dialog/score-dialog'),
  () => import('../filter-sheet/filter-sheet'),
  () => import('../manual-copy/manual-copy'),
];

/** After the first screen has settled, fetches the rest, so it is there if the connection is not (L2-046.4). */
export function prepareForOffline(): void {
  const document = inject(DOCUMENT);
  const window = document.defaultView!;
  const fetchAll = () =>
    Promise.all(LATER.map((load) => load())).then(
      () => document.documentElement.setAttribute('data-offline-ready', ''),
      // A part that did not arrive is asked for again when it is opened.
      () => {},
    );
  const whenIdle = () => (window.requestIdleCallback ? window.requestIdleCallback(fetchAll, { timeout: 4000 }) : window.setTimeout(fetchAll, 1000));
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });
}
