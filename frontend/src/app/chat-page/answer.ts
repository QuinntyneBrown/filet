import type { Catalog, Store } from '../domain/catalog';
import { formatCad, pricePerKg } from '../domain/conversion';
import { SPECIES_CHOICES, SPECIES_GROUP, type CutChoice, type SpeciesChoice } from '../domain/filters';
import { board, listOffers, storeCounts, type Listed, type Ranked } from '../domain/leaderboard';
import { highestFirst } from '../domain/sort';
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
    /** The amount asked about costs less than the pack it comes in. */
    whole: entry.offer.basis === 'pack' && Number(num) * grams < entry.offer.price * 100_000 * Number(den),
    ...wholePacks(entry, grams),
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

/** A pack a few grams short, such as three of 113 g for 340 g, still counts as enough. */
const packsFor = (grams: number, pack: number) => Math.max(1, Math.ceil(grams / pack - 0.05));

/** An amount above one pack still has to be bought in whole packs. */
function wholePacks({ offer }: Ranked, grams: number) {
  const packs = offer.basis === 'pack' ? packsFor(grams, offer.packageGrams!.min) : 0;
  return { packs, packsPrice: formatCad({ num: BigInt(Math.round(offer.price * 100)) * BigInt(packs), den: 1n }) };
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

const extreme = (query: Query, stores: Store[], relaxed?: boolean) => narrowed(query, relaxed)
  ? `the ${query.highest ? 'highest' : 'lowest'} price I found for ${wanted(query, stores, relaxed)}` : `the ${query.highest ? 'highest' : 'lowest'} ${simple(query)} price I found`;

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
  return turns.map(({ question, query: asked, result }) => {
    const { intent, weight } = asked;
    // A portion pack is priced as sold. Weighing it out would only confuse one portion with one serving.
    const people = asked.single && !result.relaxed ? 0 : asked.people ?? 0;
    const detail = intent === 'detail';
    const grams = detail ? 0 : weight?.grams ?? serving * people;
    const found = result.ids.map(id => byId.get(id)).filter((entry): entry is Ranked => !!entry);
    const all = found.length === result.ids.length;
    const allowed = all && asked.highest && asked.limit && intent === 'price' ? highestWithin(asked, result, ranked, asked.unit ?? chosen, grams || serving) : undefined;
    const most = allowed?.offer;
    // With nothing under the limit, the lowest price is the one to know.
    const query = allowed && !allowed.within ? { ...asked, highest: undefined } : asked;
    const pack = all && !asked.highest ? packWithin(query, found[0], ranked, query.unit ?? chosen) : undefined;
    const bought = all && !asked.highest && query.intent === 'price' ? withinBudget(query, found[0], ranked, grams) : undefined;
    const best = most ?? bought ?? pack;
    const entries = best ? [best] : found;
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
      : store && query.about ? describeStore(store, query.about)
      : detail ? entries.map(entry => describeOffer(entry, query.about!)).join(' ')
      : advice ? `${advice.source.name.split(':')[0]}: ${advice.text}`
      : query.social ? smallTalk(query, catalog, ranked)
      : intent === 'guide' ? topics.map(topic => topics.length > 1 ? `${topic.heading}: ${topic.intro}` : topic.intro).join(' ') || (query.species ? `The buyer’s guide doesn’t cover ${speciesName(query.species)} salmon. I can look for a price.` : SCOPE)
      : intent === 'scope' ? `${SCOPE} ${TRY}`
      : caution(query) + (bought ? budgetLead(query, bought, grams, stores) : pack && !bought ? `Yes. ${storeName(pack.store).name} sells a pack within $${query.limit!.dollars.toFixed(2)}.` : introduction(result.packs ? { ...query, state: 'frozen' } : query, result, cards, stores, lapsed))
        + (query.fact && entries[0] ? ` ${describeOffer(entries[0], query.fact)}` : '')
        + (query.listed && entries[0] ? ` To see them all, sort the price list by “${query.highest ? 'Highest' : 'Lowest'} $/kg”.` : '')
        + (query.directions && entries[0] ? ` ${describeStore(entries[0].store, 'where')}` : '');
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
const caution = ({ unchecked, unfiltered, elsewhere, delivery, walking }: Query) => [
  walking && 'I measure drives, not walks.',
  delivery && 'I don’t track delivery, only prices in store.',
  unchecked && `I don’t check ${unchecked}.`,
  elsewhere && `I measure from L5A 4E6, not from ${elsewhere}.`,
  unfiltered && `I can’t filter by “${unfiltered}”, so read the product name.`,
].filter(Boolean).map(text => `${text} `).join('');

/** “Under $10” may mean a whole pack, even when nothing is that low by weight. */
function packWithin(query: Query, first: Ranked | undefined, ranked: Ranked[], unit: Unit): Ranked | undefined {
  const { limit } = query;
  if (!limit || limit.per || limit.budget || query.weight || query.people || !first) return undefined;
  if (Number(offerView(first, unit).amount.replace(/[$,]/g, '')) <= limit.dollars) return undefined;
  return ranked.find(entry => entry.offer.basis === 'pack' && entry.offer.price <= limit.dollars && fits(entry, query));
}

/** The lowest price the shopper can pay in full. A pack has to be bought whole. */
function withinBudget(query: Query, first: Ranked | undefined, ranked: Ranked[], grams: number): Ranked | undefined {
  const { limit } = query;
  if (!limit || limit.per || !first || !(limit.budget || grams)) return undefined;
  return ranked.find(({ offer, ...entry }) => fits({ offer, ...entry }, query) && (offer.basis === 'pack' ? offer.price * packsFor(grams, offer.packageGrams!.min) <= limit.dollars
    : !grams || Number(pricePerKg(offer)!.num) / Number(pricePerKg(offer)!.den) * grams / 1000 <= limit.dollars * 100));
}

/** The highest price that a limit allows, or the lowest one when it allows none. */
function highestWithin(query: Query, { relaxed, packs }: Result, ranked: Ranked[], unit: Unit, grams: number) {
  const { limit, single } = query;
  const filters = { ...query, cut: relaxed ? undefined : single ? 'portion' as const : query.cut, state: packs ? 'frozen' as const : query.state };
  const matches = ranked.filter(entry => fits(entry, filters));
  const within = highestFirst(matches).find(entry => priceAsked(query, offerCard(entry, unit, grams)) <= limit!.dollars);
  return { offer: within ?? matches[0] as Ranked | undefined, within: !!within };
}

/** Without a unit, a limit is for the amount asked about, or else the unit on screen. */
const forAmount = ({ limit, weight, people }: Query) => !limit?.per && !!(weight || people || limit?.budget);
const priceAsked = (query: Query, card: Card) =>
  Number((forAmount(query) ? card.packs ? card.packsPrice : card.estimate : card.amount).replace(/[$,]/g, ''));

function budgetLead(query: Query, { offer, store }: Ranked, grams: number, stores: Store[]): string {
  const { limit } = query;
  const { name } = storeName(store);
  const cap = `$${limit!.dollars.toFixed(2)}`;
  // A cheaper pack may have been passed over, so this never claims the lowest price.
  if (grams) return `Yes. That amount of ${wanted({ ...query, storeId: undefined }, stores)} is within ${cap} at ${name}.`;
  if (offer.basis === 'pack') return `Yes. ${name} sells a pack within ${cap}.`;
  const { num, den } = pricePerKg(offer)!;
  return `${cap} buys about ${Math.floor(limit!.dollars * 100_000 * Number(den) / Number(num) / 10) * 10} g at ${name}.`;
}

const SCOPE = 'I can help with local salmon prices, portions and the buyer’s guide.';
const TRY = 'Try “Where’s the cheapest fresh fillet?”';

const list = (items: string[]) => items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

const ATLANTIC = TOPICS.find(({ id }) => id === 'atlantic')!;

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
    case 'bot': return 'I’m filet’s salmon helper, software that runs on this device. I answer from prices that filet has checked.';
    case 'order': return 'I don’t sell or deliver salmon, or contact stores. I show what nearby stores charge, so ask the store directly.';
    case 'taste': return `I can’t rank them by taste. The guide says this of Atlantic: “${ATLANTIC.intro}”`;
    case 'fresh': return `Look for ${ATLANTIC.lookFor} Ask: “${ATLANTIC.ask}”`;
    case 'raised': return 'The buyer’s guide doesn’t cover wild and farmed. An offer says which it is when the store does. Ask for either to see its price.';
    case 'either': return 'I can’t tell you which is better, but I can price either. Ask which is cheaper.';
    case 'which': return 'Which store? Name a store, or ask for the cheapest or closest salmon first.';
    case 'serving': return 'I count 170 g as bought for one serving. Portion packs vary, and each offer shows its weight.';
    case 'english': return 'I only understand English. Ask me where to buy salmon near L5A 4E6.';
    case 'cuts': return 'Fillets, steaks, portions, whole fish, smoked salmon and frozen packs. Name one to see the lowest price.';
    case 'tax': return 'I show each price as the store advertises it and don’t work out tax.';
    case 'private': return 'This chat stays on this device. I measure from L5A 4E6 and don’t read your location.';
    case 'pack': return 'A pack price is for the whole pack, and the offer shows its weight. Ask for a single portion to see the smallest.';
    case 'restart': return 'Ask a new question, or choose New chat to clear this one.';
    case 'howMany': return 'How many people? Say “for 4” and I’ll work out how much to buy.';
    case 'keepFrozen': return 'I don’t have sourced advice on keeping frozen salmon. Follow the date and directions on the pack.';
    case 'kitchen': return 'I don’t have recipes or kitchen steps. I can find the price, the store and how much to buy.';
    case 'keepSmoked': return 'I don’t have sourced advice on keeping smoked salmon. Follow the date and directions on the pack.';
    case 'cooked': return 'I don’t have sourced advice on keeping cooked fish. For raw fish, ask how long it keeps.';
    case 'ending': {
      const dated = ranked.filter(({ offer }) => offer.window).sort((a, b) => a.offer.window!.to.localeCompare(b.offer.window!.to));
      if (!dated.length) return 'None of my current prices has a published end date.';
      const { to } = dated[0].offer.window!;
      const names = [...new Set(dated.filter(({ offer }) => offer.window!.to === to).map(({ store }) => storeName(store).name))];
      return `The next prices to end run through ${shortDate(to)}, at ${list(names)}. Name a store to see its price.`;
    }
    default: return `${SCOPE} ${TRY}`;
  }
}

const minutes = ({ min, max }: { min: number; max: number }) => min === max ? `${min}` : `${min}–${max}`;

function describeStore(store: Store, about: About): string {
  const { name } = storeName(store);
  if (about === 'hours') {
    return (store.hours ? `${name} lists its hours as ${store.hours.replace(/\s*\(verified[^)]*\)/i, '')}.` : `I don’t have published hours for ${name}.`)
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
    case 'age': return `${name} sells it as ${offer.productName}. I can’t tell when it arrived, so ask: “${ATLANTIC.ask}”`;
    case 'proof': return `${view.verifiedOn}. The link below shows where I saw ${name}’s price. Confirm it at the counter.`;
    default: return describeStore(store, about);
  }
}

function introduction(query: Query, result: Result, cards: Card[], stores: Store[], lapsed: Listed[]): string {
  const { relaxed } = result;
  const { sides } = query;
  const range = !!sides && 'order' in sides[0];
  if (sides && !(range && !cards.length)) {
    if (range && cards.length > 1 && !query.nearer && !query.margin) {
      const [low, high] = cards;
      const what = { ...query, storeId: undefined };
      const about = narrowed(what) || query.species ? ` for ${wanted(what, stores)}` : '';
      if (low.store === high.store) return `Prices${about} at ${low.store} run from ${low.amount}/${low.unit} to ${high.amount}/${high.unit}.`;
      return `Prices${about} run from ${low.amount}/${low.unit} at ${low.store} to ${high.amount}/${high.unit} at ${high.store}.`;
    }
    const absent = (result.missing ?? []).map(i => wanted({ ...query, ...sides[i] }, stores));
    const gap = absent.length ? `I have no verified current price for ${absent.join(' or ')}. ` : '';
    const present = sides.find((_, i) => !result.missing?.includes(i));
    if (cards.length < 2) return gap + (cards.length ? leader(cards[0], { ...query, ...present }, stores) : '');
    return gap + (query.nearer ? nearest(cards) : verdict(result, cards, query));
  }
  if (result.alone) return `No other store I check has a current price for ${wanted({ ...query, storeId: undefined }, stores, relaxed)}.`;
  // Past the last offer is the end of the list, not a missing price.
  if (query.skip !== undefined && result.total && cards.length < 2) return `That’s every current price I have for ${wanted(query, stores, relaxed)}.`;
  if (!cards.length) {
    const gap = narrowed(query, relaxed)
      ? `I couldn’t find a verified current price for ${wanted(query, stores, relaxed)}.`
      : `I couldn’t find a verified current ${simple(query)} price near L5A 4E6.`;
    const ended = lapsed.filter(entry => entry.offer.window && fits(entry, query)).map(entry => entry.offer.window!.to).sort().at(-1);
    return gap + (ended ? ` The last one I checked ended ${shortDate(ended)}.` : '');
  }
  const [first] = cards;
  const best = extreme(query, stores, relaxed);
  const near = query.intent === 'closest' ? `${first.store} is the closest match for ${narrowed(query, relaxed) ? wanted(query, stores, relaxed) : simple(query)}.` : undefined;
  if (query.skip !== undefined && !query.nearer && cards.length > 1) {
    const [, second] = cards;
    const { limit } = query;
    const over = limit?.per && Number(second.amount.replace(/[$,]/g, '')) > limit.dollars ? `, over $${limit.dollars.toFixed(2)}/${second.unit}` : '';
    return `${second.store === first.store ? second.product : second.store} is next, at ${second.amount}/${second.unit}${over}.`;
  }
  if (query.limit) {
    const { dollars } = query.limit;
    const total = forAmount(query);
    const price = priceAsked(query, first);
    const cap = `$${dollars.toFixed(2)}${total ? '' : `/${first.unit}`}`;
    const amount = total ? ' for that amount' : '';
    if (near) return `${near} Its price is ${price <= dollars ? 'within' : 'over'} ${cap}${amount}.`;
    const found = leader(first, query, stores, relaxed);
    return price <= dollars ? `Yes. ${found.slice(0, -1)}, within ${cap}.` : `Nothing current is under ${cap}${amount}. ${found}`;
  }
  if (near) return near;
  if (query.intent === 'compare') {
    if (query.nearer && cards.length > 1) return nearest(cards);
    return cards.length < 2 ? `I found just one current match for ${wanted(query, stores, relaxed)}.` : verdict(result, cards, query);
  }
  if (query.dearer) return `Nothing higher. That’s still ${best}${query.storeId ? '' : `, at ${first.store}`}.`;
  if (query.cheaper) return `Nothing cheaper. That’s still ${best}${query.storeId ? '' : `, at ${first.store}`}.`;
  if (result.packs) return `I found no ${wanted({ ...query, state: undefined }, stores)}${query.storeId ? '' : ' at the counter'}. ${leader(first, query, stores, relaxed)}`;
  return (relaxed && query.cut ? `I found no ${wanted(query, stores)} at the counter, so this includes frozen packs. ` : '') + leader(first, query, stores, relaxed);
}

/** At a named store the store is the question, so it does not win anything. */
function leader(card: Card, query: Query, stores: Store[], relaxed?: boolean): string {
  return query.storeId
    ? `At ${card.store}, this is ${extreme({ ...query, storeId: undefined }, stores, relaxed)}.`
    : `${card.store} has ${extreme(query, stores, relaxed)}.`;
}

function nearest(cards: Card[]): string {
  const near = cards.reduce((best, card) => (parseFloat(card.distance) < parseFloat(best.distance) ? card : best));
  return `${near.store} is the shortest drive, at ${near.distance}.`;
}

function verdict({ cheapestIds = [] }: Result, cards: Card[], { margin, highest, higher }: Query): string {
  if (cheapestIds.length === cards.length) return 'These offers cost the same per 170 g serving, to the nearest cent.';
  // Two offers from one store are told apart by product.
  const byProduct = new Set(cards.map(card => card.store)).size < cards.length;
  const cost = (card: Card) => Number(card.estimate.replace(/[$,]/g, ''));
  const most = Math.max(...cards.map(cost));
  const dear = (highest || higher) && !margin;
  const winners = cards.filter(card => dear ? cost(card) === most : cheapestIds.includes(card.id)).map(card => byProduct ? card.product : card.store);
  if (margin && cards.length === 2) {
    // The two estimates are on screen, so the difference is taken from what the shopper can see.
    const [low, high] = cards.map(cost).sort((x, y) => x - y);
    return `${winners[0]} costs $${(high - low).toFixed(2)} less for the amount shown.`;
  }
  return `${list(winners)} ${winners.length > 1 ? 'share' : 'has'} the ${cards.length > 2 ? dear ? 'highest' : 'lowest' : dear ? 'higher' : 'lower'} cost per 170 g serving.`;
}
