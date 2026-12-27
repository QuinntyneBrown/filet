import type { Catalog } from '../domain/catalog';
import { formatCad, pricePerKg } from '../domain/conversion';
import { SPECIES_CHOICES } from '../domain/filters';
import { board, listOffers, type Ranked } from '../domain/leaderboard';
import { isCatalogStale } from '../domain/offer-status';
import { TOPICS } from '../guide-page/guide.content';
import { kilometres, offerView } from '../offer-row/offer-view';
import type { Unit } from '../units/unit-store';
import { portionCount, type Query } from './query';
import type { Result } from './salmon-reader';

export interface Turn {
  question: string;
  query: Query;
  result: Result;
}

function offerCard(entry: Ranked, unit: Unit, grams: number) {
  const { num, den } = pricePerKg(entry.offer)!;
  const view = offerView(entry, unit);
  return {
    ...view,
    warnings: view.badges.slice(1),
    name: view.branch ? `${view.store} (${view.branch})` : view.store,
    packagePrice: entry.offer.basis === 'pack' ? view.advertised : null,
    distance: kilometres(entry.store.drivingKm),
    // Scale the exact price once. Multiplying a displayed serving price can lose a cent.
    estimate: formatCad({ num: num * BigInt(grams), den: den * 1000n }),
  };
}

export function answers(turns: Turn[], catalog: Catalog, time: number, unit: Unit) {
  if (!turns.length) return [];
  const catalogStale = isCatalogStale(catalog.metadata.verifiedDate, catalog.offers, time);
  const { ranked } = board(listOffers(catalog.offers, catalog.stores, time));
  const byId = new Map(ranked.map(entry => [entry.offer.id, entry]));
  const serving = catalog.metadata.constants.servingGrams;
  return turns.map(({ question, query, result }) => {
    const grams = serving * (query.people ?? 0);
    const entries = result.ids.map(id => byId.get(id)).filter((entry): entry is Ranked => !!entry);
    const shopping = query.intent !== 'guide' && query.intent !== 'scope';
    const stale = shopping && (catalogStale || result.stale);
    const expired = entries.length !== result.ids.length;
    const cards = stale || expired ? [] : entries.map(e => offerCard(e, unit, grams || serving));
    const topic = query.intent === 'guide' ? TOPICS.find(item => item.id === query.topic) : undefined;
    const missing = shopping && !stale && !expired && !cards.length;
    const compare = result.total > 1 && cards.length === 1 && query.intent === 'price';
    const lead = stale ? 'These prices need checking. I can’t recommend a current price.'
      : expired ? 'This offer has expired. Check again for a current price.'
      : topic?.intro ?? introduction(query, result, cards);
    const next = stale ? null : expired ? 'Check again' : compare ? 'Compare the top two'
      : missing && query.species ? 'Try any species' : null;
    const servings = query.people && query.people > 1 ? `${portionCount(query.people)} servings` : 'One serving';
    return { question, lead, cards, grams, serving, servings, topic, next, missing, stale };
  });
}

function introduction(query: Query, result: Result, cards: ReturnType<typeof offerCard>[]): string {
  const species = query.species ? SPECIES_CHOICES[query.species].toLowerCase() : 'salmon';
  if (query.intent === 'guide' || query.intent === 'scope') {
    return 'I can help with local salmon prices, portions and the buyer’s guide.';
  }
  if (!cards.length) return `I couldn’t find a verified current ${species} price near L5A 4E6.`;
  const first = cards[0];
  if (query.intent === 'closest') return `${first.store} is the closest match for ${species}.`;
  if (query.intent === 'compare') {
    if (cards.length < 2) return `I found just one current match for ${species}.`;
    if (result.cheapestIds?.length === 2) return 'These offers cost the same per 170 g serving, to the nearest cent.';
    const winner = cards.find(card => result.cheapestIds?.includes(card.id))!;
    return `${winner.store} has the lower cost per 170 g serving.`;
  }
  return `${first.store} has the lowest ${species} price I found.`;
}
