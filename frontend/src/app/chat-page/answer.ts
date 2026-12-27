import type { Catalog, Store } from '../domain/catalog';
import { formatCad, pricePerKg } from '../domain/conversion';
import { SPECIES_CHOICES, SPECIES_GROUP, type CutChoice, type SpeciesChoice } from '../domain/filters';
import { board, listOffers, storeCounts, type Listed, type Ranked } from '../domain/leaderboard';
import { isCatalogStale } from '../domain/offer-status';
import { TOPICS } from '../guide-page/guide.content';
import { kilometres, offerView, shortDate, storeName } from '../offer-row/offer-view';
import type { Unit } from '../units/unit-store';
import { fits } from '../webmcp/salmon-tools';
import { portionCount, type Query } from './query';
import type { Result } from './salmon-reader';
import { ADVICE, type About } from './talk';

export interface Turn {
  question: string;
  query: Query;
  result: Result;
}

type Card = ReturnType<typeof offerCard>;

function offerCard(entry: Ranked, unit: Unit, grams: number) {
  const { num, den } = pricePerKg(entry.offer)!;
  const view = offerView(entry, unit);
  return {
    ...view,
    unit,
    warnings: view.badges.slice(1),
    name: view.branch ? `${view.store} (${view.branch})` : view.store,
    packagePrice: entry.offer.basis === 'pack' ? view.advertised : null,
    distance: kilometres(entry.store.drivingKm),
    // Scale the exact price once. Multiplying a displayed serving price can lose a cent.
    estimate: formatCad({ num: num * BigInt(grams), den: den * 1000n }),
  };
}

const NAMES: Partial<Record<SpeciesChoice, string>> = { atlantic: 'Atlantic', chinook: 'chinook', pinkPacific: 'pink or Pacific' };
const speciesName = (species: SpeciesChoice) => NAMES[species] ?? SPECIES_CHOICES[species].toLowerCase();
const CUT_WORDS: Partial<Record<CutChoice, string>> = { fillet: 'fillets', steak: 'steaks', portion: 'portions', frozen: 'frozen packs' };

/** “fresh Atlantic fillets at Metro within 5 km”: every constraint that shaped the search (L2-061.10). */
function wanted(query: Query, stores: Store[], relaxed = false): string {
  const cut = relaxed ? undefined : query.single ? 'portion' : query.cut;
  const noun = cut && CUT_WORDS[cut];
  const smoked = cut === 'smoked' || query.state === 'smoked';
  const what = [
    query.state === 'sashimi' ? 'sashimi-grade' : smoked ? 'smoked' : query.state,
    query.harvest,
    cut === 'whole' && 'whole',
    query.species && speciesName(query.species),
    noun ?? (query.species && cut !== 'whole' ? null : 'salmon'),
  ].filter(Boolean).join(' ');
  const store = stores.find(({ id }) => id === query.storeId);
  return what + (store ? ` at ${storeName(store).name}` : '') + (query.maxKm === undefined ? '' : ` within ${query.maxKm} km`);
}

/** Only a species, or nothing at all, reads better inside the sentence. */
const narrowed = (query: Query, relaxed = false) => !!((query.cut && !relaxed) || query.state || query.harvest || query.storeId || query.maxKm !== undefined || (query.single && !relaxed));
const simple = (query: Query) => query.species ? speciesName(query.species) : 'salmon';

const lowest = (query: Query, stores: Store[], relaxed?: boolean) => narrowed(query, relaxed)
  ? `the lowest price I found for ${wanted(query, stores, relaxed)}` : `the lowest ${simple(query)} price I found`;

/** The one constraint to lift that finds a current price, in the shopper's words for it. */
function wayForward(query: Query, ranked: Ranked[]): string | null {
  const steps: [boolean, string, Partial<Query>][] = [
    [query.cut !== undefined && query.cut !== 'smoked', 'Try any cut', { cut: undefined }],
    [query.state !== undefined || query.cut === 'smoked', 'Try any freshness', { state: undefined, ...(query.cut === 'smoked' && { cut: undefined }) }],
    [query.harvest !== undefined, 'Try any harvest', { harvest: undefined }],
    [query.maxKm !== undefined, 'Try any distance', { maxKm: undefined }],
    [query.storeId !== undefined, 'Try any store', { storeId: undefined }],
    [query.species !== undefined, 'Try any species', { species: undefined }],
  ];
  const active = steps.filter(([on]) => on);
  const helps = active.find(([, , without]) => ranked.some(entry => fits(entry, { ...query, ...without })));
  return helps?.[1] ?? (active.length ? 'Try any salmon' : null);
}

export function answers(turns: Turn[], catalog: Catalog, time: number, chosen: Unit) {
  if (!turns.length) return [];
  const { stores } = catalog;
  const catalogStale = isCatalogStale(catalog.metadata.verifiedDate, catalog.offers, time);
  const { ranked, lapsed } = board(listOffers(catalog.offers, stores, time));
  const byId = new Map(ranked.map(entry => [entry.offer.id, entry]));
  const serving = catalog.metadata.constants.servingGrams;
  return turns.map(({ question, query, result }) => {
    const { intent, weight } = query;
    // A portion pack is priced as sold. Weighing it out would only confuse one portion with one serving.
    const people = query.single && !result.relaxed ? 0 : query.people ?? 0;
    const detail = intent === 'detail';
    const grams = detail ? 0 : weight?.grams ?? serving * people;
    const found = result.ids.map(id => byId.get(id)).filter((entry): entry is Ranked => !!entry);
    const pack = found.length === result.ids.length ? packWithin(query, found[0], ranked, query.unit ?? chosen) : undefined;
    const entries = pack ? [pack] : found;
    const store = stores.find(({ id }) => id === query.aboutStore);
    const shopping = intent !== 'guide' && intent !== 'scope' && !store;
    const stale = shopping && (catalogStale || result.stale);
    const expired = found.length !== result.ids.length;
    const cards = stale || expired ? [] : entries.map(entry => offerCard(entry, query.unit ?? chosen, grams || serving));
    const wantedTopics = query.topics ?? (query.topic ? [query.topic] : query.social === 'raw' ? ['sashimi'] : query.social === 'cook' && query.species ? [query.species] : []);
    const topics = intent === 'guide' || query.social ? TOPICS.filter(item => wantedTopics.includes(item.id))
      .sort((a, b) => wantedTopics.indexOf(a.id) - wantedTopics.indexOf(b.id)) : [];
    const missing = shopping && !detail && !stale && !expired && !cards.length;
    const compare = result.total > 1 && cards.length === 1 && intent === 'price';
    const advice = query.social ? ADVICE[query.social] : undefined;
    const lead = stale ? 'These prices need checking. I can’t recommend a current price.'
      : expired ? 'This offer has expired. Check again for a current price.'
      : store ? describeStore(store, query.about!)
      : detail ? entries.map(entry => describeOffer(entry, query.about!)).join(' ')
      : advice ? `${advice.source.name.split(':')[0]}: ${advice.text}`
      : query.social ? smallTalk(query, catalog, ranked)
      : intent === 'guide' ? topics.map(topic => topics.length > 1 ? `${topic.heading}: ${topic.intro}` : topic.intro).join(' ') || SCOPE
      : intent === 'scope' ? SCOPE
      : caution(query) + (pack ? `Yes. ${storeName(pack.store).name} sells a pack within $${query.limit!.dollars.toFixed(2)}.` : introduction(query, result, cards, stores, lapsed));
    const next = stale ? null : expired ? 'Check again' : compare ? 'Compare the top two'
      : missing ? query.sides ? 'Try any salmon' : wayForward(query, ranked) : null;
    const servings = people > 1 ? `${portionCount(people)} servings` : 'One serving';
    return {
      question, lead, shopping, cards, grams, serving, servings, topics, next, missing, stale,
      weight: weight && !detail ? weight.label : null,
      advice: advice?.source,
      place: store && { id: store.id, name: storeName(store).name },
    };
  });
}

/** What the shopper asked for that the search could not use. */
const caution = ({ unchecked, unfiltered, elsewhere, delivery }: Query) => [
  delivery && 'I don’t track delivery, only prices in store.',
  unchecked && `I don’t check ${unchecked}.`,
  elsewhere && `I measure from L5A 4E6, not from ${elsewhere}.`,
  unfiltered && `I can’t filter by “${unfiltered}”, so read the product name.`,
].filter(Boolean).map(text => `${text} `).join('');

/** “Under $10” may mean a whole pack, even when nothing is that low by weight. */
function packWithin(query: Query, first: Ranked | undefined, ranked: Ranked[], unit: Unit): Ranked | undefined {
  const { limit } = query;
  if (!limit || limit.per || query.weight || query.people || !first) return undefined;
  if (Number(offerView(first, unit).amount.replace(/[$,]/g, '')) <= limit.dollars) return undefined;
  return ranked.find(entry => entry.offer.basis === 'pack' && entry.offer.price <= limit.dollars && fits(entry, query));
}

const SCOPE = 'I can help with local salmon prices, portions and the buyer’s guide.';

const list = (items: string[]) => items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

function smallTalk({ social, topics }: Query, catalog: Catalog, ranked: Ranked[]): string {
  switch (social) {
    case 'hello': return 'Hello. Ask me where to buy salmon near L5A 4E6, what it costs or how far the store is.';
    case 'thanks': return 'You’re welcome. Ask about another cut, species or store whenever you like.';
    case 'ok': return 'Anything else? Ask about another cut, species or store.';
    case 'sources': return 'I read flyers and retailer pages. Each price carries the date it was checked and a link to where it was seen.';
    case 'open': return 'I can’t tell which stores are open now. Name a store and I’ll give you its published hours and phone number.';
    case 'flyers': return 'Most grocery flyers here start on a Thursday. Each price I show carries the day it ends.';
    case 'gap': return 'I only show a price that I could verify as current, with its source. I don’t have one for that right now.';
    case 'judge': return 'I can’t judge that. I check prices, and the buyer’s guide lists what to look for at the counter.';
    case 'rank': return 'I put current, verified prices in order by cost per kilogram, as bought.';
    case 'score': return 'Il Taglio is filet’s value score. The price list shows it for each rated offer and explains how it adds up.';
    case 'units': return 'The unit is beside each price. Ask for “per pound”, “per kg” or “per 100 g” to change it.';
    case 'ask': return `Ask: “${TOPICS.find(({ id }) => id === topics?.[0])?.ask ?? TOPICS[0].ask}”`;
    case 'when': return 'I only recommend prices that are current today. Ask me what is current, or check back when a new flyer starts.';
    case 'bye': return 'Ciao. Check the price at the counter before you buy.';
    case 'other': return 'I only check salmon and steelhead. Ask me about a species, a cut or a store.';
    case 'harvest': return 'I can’t tell you which is better, but I can price either. Ask for wild salmon or farmed salmon.';
    case 'stores': return `I check ${storeCounts(catalog.stores)}. Name one to see what it has.`;
    case 'kinds': {
      const current = new Set(ranked.filter(({ offer }) => offer.speciesConfirmed).map(({ offer }) => SPECIES_GROUP[offer.species]));
      const all = Object.keys(SPECIES_CHOICES) as SpeciesChoice[];
      const without = all.filter(species => !current.has(species)).map(speciesName);
      return `I have current prices for ${list(all.filter(species => current.has(species)).map(speciesName)) || 'no named species'}.`
        + (without.length ? ` I have none for ${list(without)}.` : '');
    }
    default: return `${SCOPE} Try “Where’s the cheapest fresh fillet?”`;
  }
}

const minutes = ({ min, max }: { min: number; max: number }) => min === max ? `${min}` : `${min}–${max}`;

function describeStore(store: Store, about: About): string {
  const { name } = storeName(store);
  if (about === 'hours') {
    return (store.hours ? `${name} lists its hours as ${store.hours}.` : `I don’t have published hours for ${name}.`)
      + ` I can’t tell whether it is open right now, and holiday hours can differ. Call ${store.phone} to check.`;
  }
  return `${name} is at ${store.address}. It is a ${kilometres(store.drivingKm)} drive from L5A 4E6, about ${minutes(store.driveMin)} minutes.`
    + ` By transit allow about ${minutes(store.transitMin)} minutes. Phone ${store.phone}.`;
}

function describeOffer(entry: Ranked, about: About): string {
  const { offer, store } = entry;
  const { name } = storeName(store);
  const view = offerView(entry, 'kg');
  switch (about) {
    case 'why': return `I put current, verified prices in order by cost per kilogram as bought. ${name}’s is a ${kilometres(store.drivingKm)} drive away.`;
    case 'ends': return offer.window
      ? `${name}’s price runs through ${shortDate(offer.window.to)}.`
      : `${name}’s is a counter price with no published end date. I treat it as current for 7 days after checking.`;
    case 'kind': return `${name} sells it as ${offer.productName}. ${view.facts}.`;
    case 'proof': return `${view.verifiedOn}. The link below shows where I saw ${name}’s price. Confirm it at the counter.`;
    default: return describeStore(store, about);
  }
}

function introduction(query: Query, result: Result, cards: Card[], stores: Store[], lapsed: Listed[]): string {
  const { relaxed } = result;
  const { sides } = query;
  if (sides) {
    const absent = (result.missing ?? []).map(i => wanted({ ...query, ...sides[i] }, stores));
    const gap = absent.length ? `I have no verified current price for ${absent.join(' or ')}. ` : '';
    const present = sides.find((_, i) => !result.missing?.includes(i));
    if (cards.length < 2) return gap + (cards.length ? leader(cards[0], { ...query, ...present }, stores) : '');
    return gap + (query.nearer ? nearest(cards) : verdict(result, cards));
  }
  if (!cards.length) {
    const gap = narrowed(query, relaxed)
      ? `I couldn’t find a verified current price for ${wanted(query, stores, relaxed)}.`
      : `I couldn’t find a verified current ${simple(query)} price near L5A 4E6.`;
    const ended = lapsed.filter(entry => entry.offer.window && fits(entry, query)).map(entry => entry.offer.window!.to).sort().at(-1);
    return gap + (ended ? ` The last one I checked ended ${shortDate(ended)}.` : '');
  }
  const [first] = cards;
  const best = lowest(query, stores, relaxed);
  if (query.limit) {
    const { dollars, per } = query.limit;
    // Without a unit, a limit is for the amount asked about, or else the unit on screen.
    const total = !per && (query.weight || query.people);
    const price = Number((total ? first.estimate : first.amount).replace(/[$,]/g, ''));
    const cap = `$${dollars.toFixed(2)}${total ? '' : `/${first.unit}`}`;
    return price <= dollars ? `Yes. ${first.store} has ${best}, within ${cap}.` : `Nothing current is under ${cap}. ${first.store} has ${best}.`;
  }
  if (query.intent === 'closest') return `${first.store} is the closest match for ${narrowed(query, relaxed) ? wanted(query, stores, relaxed) : simple(query)}.`;
  if (query.intent === 'compare') {
    return cards.length < 2 ? `I found just one current match for ${wanted(query, stores, relaxed)}.` : verdict(result, cards);
  }
  if (query.cheaper) return `Nothing cheaper. That’s still ${best}${query.storeId ? '' : `, at ${first.store}`}.`;
  return (relaxed && query.cut ? `I found no ${wanted(query, stores)} at the counter, so this includes frozen packs. ` : '') + leader(first, query, stores, relaxed);
}

/** At a named store the store is the question, so it does not win anything. */
function leader(card: Card, query: Query, stores: Store[], relaxed?: boolean): string {
  return query.storeId
    ? `At ${card.store}, this is ${lowest({ ...query, storeId: undefined }, stores, relaxed)}.`
    : `${card.store} has ${lowest(query, stores, relaxed)}.`;
}

function nearest(cards: Card[]): string {
  const near = cards.reduce((best, card) => (parseFloat(card.distance) < parseFloat(best.distance) ? card : best));
  return `${near.store} is the shortest drive, at ${near.distance}.`;
}

function verdict({ cheapestIds = [] }: Result, cards: Card[]): string {
  if (cheapestIds.length === cards.length) return 'These offers cost the same per 170 g serving, to the nearest cent.';
  // Two offers from one store are told apart by product.
  const byProduct = new Set(cards.map(card => card.store)).size < cards.length;
  const winners = cards.filter(card => cheapestIds.includes(card.id)).map(card => byProduct ? card.product : card.store);
  return `${list(winners)} ${winners.length > 1 ? 'share' : 'has'} the ${cards.length > 2 ? 'lowest' : 'lower'} cost per 170 g serving.`;
}
