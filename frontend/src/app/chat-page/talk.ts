// Turns that need no new search: facts about an offer or store already on screen, and small talk (L2-061.12, .14).
import type { Statement } from '../guide-page/guide.content';
import { AT_HOME, TOPICS } from '../guide-page/guide.content';

export type About = 'why' | 'where' | 'hours' | 'ends' | 'kind' | 'proof';
export type Social = 'hello' | 'thanks' | 'bye' | 'help' | 'cook' | 'store' | 'raw' | 'harvest' | 'other' | 'ok' | 'thaw' | 'when' | 'ask' | 'gap' | 'judge' | 'rank' | 'score' | 'units' | 'open' | 'flyers' | 'sources' | 'kinds' | 'stores';

const only = (words: string) => new RegExp(`^(?:${words})(?: (?:filet|there|so much|very much|a lot|again|then))*[\\s.!?,]*$`);
const SMALL_TALK: [Social, RegExp][] = [
  ['hello', only('hi|hello|hey|hiya|ciao|good (?:morning|afternoon|evening)|how are you|how.?s it going')],
  ['thanks', only('(?:ok(?:ay)?|great|perfect|cool|awesome),? thanks?|thanks?(?: you)?|thx|tx|ty|cheers|grazie|no thanks?(?: you)?')],
  ['ok', only('great|perfect|awesome|cool|nice|got it|ok(?:ay)?|kk?|good|no|nope|never ?mind|hmm+|i see|wow')],
  ['bye', only('bye|goodbye|see you|good night|ciao ciao')],
];

const TOPICAL: [Social, RegExp][] = [
  ['score', /\b(il )?taglio\b|\bvalue index\b/],
  ['rank', /\bhow (do|are|did) (you|they|these|prices) .*\b(rank|ranked|sort|sorted|order|ordered)\b/],
  ['units', /\bper (kg|kilo|lb|pound)\b.*\bor\b.*\b(kg|kilo|lb|pound)\b/],
  ['ask', /\bwhat (should|do|can) i (ask|say|look for)\b/],
  ['judge', /\b(healthy|health|nutrition|nutritious|calories|omega|protein|mercury|quality|as good as|should i eat|pregnant|allerg(y|ic|ies))\b/],
  ['open', /\b(which|what|any) (stores?|shops?|places?)\b.*\bopen\b/],
  ['flyers', /\bwhen (do|does|will) (the |your )?(new )?(prices?|flyers?|deals?|sales?) (change|start|update|come out|begin)\b/],
  ['when', /\b(yesterday|last (week|month|year)|tomorrow|next (week|month|year))\b/],
  ['help', /\b(who are you|what are you|what can (you|i) (do|ask)|how does this work|are you (a|an) (bot|robot|ai|human))\b|^help[\s?!.]*$/],
  ['raw', /\b(eat|eaten|safe|serve)\b.*\braw\b|\braw\b.*\b(safe|eat)\b/],
  ['store', /\b(how long (does|do|will|can|is)\b.*\b(last|keep|fridge|freezer|good for)|leftovers?|(in|and|about) the (fridge|freezer)|can i freeze|store (it|salmon|fish) (in|at)|keep (it|salmon|fish) (in|for))\b/],
  ['thaw', /\b(thaw|thawing|defrost|defrosting)\b/],
  ['sources', /\b(trust|believe|rely on)\b|\bdo you have (the|a|any) flyers?\b|\bwhere (do|did) you get (your|the|these) (prices|data|info|information)\b|\bhow (often|do you) .*\b(update|check)\b/],
  ['cook', /\b(cook|cooked|cooking|bake|baked|baking|grill|grilling|fry|frying|roast|recipes?|temperature|oven|air ?fryer|barbecue|bbq)\b/],
  ['harvest', /\b(wild|farmed|farm[- ]raised)\b(?: \w+){0,2} (or|vs\.?|versus|and|than) (wild|farmed|farm[- ]raised)\b/],
  ['stores', /\b(what|which|how many) (stores?|shops?|supermarkets?) do you\b/],
  ['kinds', /\b(what|which|how many) (other )?(kinds?|types?|species|varieties)\b/],
];

const OTHER_FOOD = /\b(tuna|cod|halibut|tilapia|trout|haddock|bass|shrimps?|prawns?|lobsters?|crabs?|scallops?|oysters?|mussels|chicken|beef|pork|turkey|lamb|milk|eggs|bread)\b/;

export function social(words: string, salmon: boolean): Social | undefined {
  // “Hey filet” leaves nothing once the name is taken off.
  if (!words) return 'hello';
  const small = SMALL_TALK.find(([, test]) => test.test(words));
  if (small) return small[0];
  if (!salmon && OTHER_FOOD.test(words)) return 'other';
  return TOPICAL.find(([, test]) => test.test(words))?.[0];
}

/** `subject` is true when the shopper names a store; otherwise the words must point back at the last answer. */
export function about(words: string, subject: boolean): About | undefined {
  if (/\bwhere (is|are|was|were) (it|they|that) from\b/.test(words)) return 'kind';
  if (/\b(open|opens|opening hours|hours|closing|closes?)\b(?! to)/.test(words)) return 'hours';
  if (/\b(how far|how long (is|does|would|will) .*(drive|get there|trip)|address|directions?|how do i get (there|to)|phone|bus|transit|located|location|where is (it|that|this|the store)|where['’]s (it|that|this|the store))\b/.test(words)
    || /^(ok |so |and )?where( exactly)?[\s?]*$/.test(words)
    || /^(which|what) (store|shop|place)( is (it|that|this))?[\s?]*$/.test(words)
    || (subject && /^where(['’]s| is)\b/.test(words))) return 'where';
  if (/^(but )?why\b/.test(words)) return 'why';
  if (/^(and |so )?(until|till) when\b/.test(words) || /\b(when|how long|until|till|still on|still valid)\b.*\b(ends?|expires?|last|good|valid|over|sale|price|deal|on)\b/.test(words)
    || /\bstill (on|valid|good|available)\b/.test(words)) return 'ends';
  if (/\b(how do you know|are you sure|is (that|this|it) (true|right|correct|accurate|verified)|source|verified|where did you (get|see|find) (it|that|this)|(when|how) (was|were|did) .*check(ed)?)\b/.test(words)) return 'proof';
  if (/^(so |and |but )?(is|are|was|were) (it|that|this|they|those|these)( one)?\b.*\b(fresh|frozen|wild|farmed|farm[- ]raised|smoked|skinless|boneless|raw|coho|atlantic|sockeye|canadian|fillets?|steaks?|portions?|side)\b/.test(words)
    || /\bhow (big|large|heavy)\b|\bpack(age)? size\b|\bweigh\b/.test(words)
    || /\b(^where from|origin|come from|what (kind|cut|species|type) (is|of (salmon|fish) is) (it|that|this))\b/.test(words)) return 'kind';
  return undefined;
}

const OTHERWISE = /^(so |ok )?(any |what )?(alternatives?|(something|anything|what) else|other options?|(any )?other (fish|salmon|species|kinds?)|else)[\s?.!]*$/i;
const YES = /^(yes|yeah|yep|yup|sure|please|yes please|go ahead|do it|let['’]s do it|sounds good|ok do it)[\s.!]*$/i;
/** A plain yes accepts the step the last answer offered. After a gap, so does asking for something else. */
export const accepts = (text: string, gap: boolean) => YES.test(text.trim()) || (gap && OTHERWISE.test(text.trim()));

const guide = (id: string) => TOPICS.find(topic => topic.id === id)!;
/** Safety advice stays with the source the guide gives for it (L2-028). */
export const ADVICE: Partial<Record<Social, Statement>> = {
  cook: AT_HOME[1],
  store: AT_HOME[0],
  raw: guide('sashimi').facts![1],
  thaw: guide('frozen').facts![0],
};
