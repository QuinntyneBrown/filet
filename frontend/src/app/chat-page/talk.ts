// Turns that need no new search: facts about an offer or store already on screen, and small talk (L2-061.12, .14).
import type { Statement } from '../guide-page/guide.content';
import { AT_HOME, TOPICS } from '../guide-page/guide.content';

export type About = 'why' | 'where' | 'hours' | 'ends' | 'kind' | 'proof' | 'age';
export type Social = 'hello' | 'thanks' | 'bye' | 'help' | 'cook' | 'store' | 'raw' | 'harvest' | 'other' | 'ok' | 'thaw' | 'when' | 'ask' | 'gap' | 'judge' | 'rank' | 'score' | 'units' | 'open' | 'flyers' | 'sources' | 'kinds' | 'stores'
  | 'bot' | 'order' | 'taste' | 'fresh' | 'either' | 'ending' | 'which' | 'cooked' | 'cuts' | 'tax' | 'private' | 'pack' | 'atRisk' | 'smokedRisk' | 'serving' | 'english' | 'raised' | 'keepSmoked' | 'keepFrozen' | 'kitchen' | 'restart' | 'howMany';

const only = (words: string) => new RegExp(`^(?:${words})(?: (?:filet|there|so much|very much|a lot|a bunch|a million|for (?:your|the|all your) help|again|then))*[\\s.!?,]*$`);
const SMALL_TALK: [Social, RegExp][] = [
  ['hello', only('yo|buongiorno|salve|hi|hello|hey|hiya|ciao|good (?:morning|afternoon|evening)|how are you|how.?s it going')],
  ['thanks', only('(?:ok(?:ay)?|great|perfect|cool|awesome),? (?:thanks?(?: you)?|thx|ty|cheers)|thanks?(?: you)?|thankyou|than[kx]s?x?|thnx|tnx|thx|tx|ty|cheers|grazie|merci|gracias|no thanks?(?: you)?')],
  ['ok', only('(?:ok(?:ay)?,? )?(?:great|perfect|awesome|cool|nice|good|got it)|ok(?:ay)?|kk?|good|no|nope|never ?mind|hmm+|i see|wow')],
  ['bye', only('(?:(?:ok(?:ay)?|thanks?(?: you)?),? )?(?:bye|goodbye|see you|good night|ciao ciao)')],
];

const TOPICAL: [Social, RegExp][] = [
  ['keepSmoked', /^(?=.*\b(smoked|lox)\b)(?!.*\b(price|sale|deal)\b).*\b(how long (does|do|will|can|is)|keeps?|freeze|fridge|freezer|(do|should|can) i store)\b/],
  // The guide’s two to three days is for raw fish in the fridge, so frozen fish needs its own reply.
  ['keepFrozen', /\brefreez|\bfreez\w* (it |salmon |fish )?again\b|\bhow long\b.*\bfreezer\b|^(?=.*\bfrozen\b)(?!.*\b(price|sale|deal)\b).*\b(how long (does|do|will|can|is)|(do|does|should|can|to) (i |you )?(store|keep)|storing)\b/],
  ['smokedRisk', /^(?=.*\b(pregnant|pregnancy|immune)\b).*\b(smoked|lox)\b/],
  ['atRisk', /\b(pregnant|pregnancy|immune)\b/],
  ['howMany', /^how many people$/],
  ['serving', /\bhow many (people|servings|portions)\b.*\b(feed|feeds|serve|serves|make|makes|is|in)\b|\bhow (much|many)( salmon| fish| grams?| g| ounces?| oz)? (do i need |should i (buy|get) )?(per|for (each|one)|for a) person\b|\b(portion|serving) size\b|\bhow (big|much) is (a|one) (portion|serving)\b/],
  ['english', /\bspeak (french|italian|spanish|english|\w+ese|punjabi|hindi|polish|arabic|urdu)\b/],
  ['ending', /^(?!.*\b(it|that|this price|this deal|time|date|day|when|did|has)\b).*\b(what|which|any|anything|deals?|sales?|prices?)\b.*\b(ends?|ending|expires?|expiring)\b|^anything (good )?(until|till)\b/],
  ['fresh', /\bhow (do|can|would|should) (i|you) (know|tell)\b.*\b(fresh|good|bad|off)\b|\bhow (do|can|should) i (pick|choose|select|spot)\b|\bwhat (should|do|can) i look for\b/],
  ['cuts', /\b(what|which) cuts\b/],
  ['tax', /\btax(es)?\b|\bhst\b/],
  ['private', /\b(private|privacy)\b|\bmy (location|data)\b|\b(track|record|save|store) (me|my|this chat)\b/],
  ['pack', /\b(whole|entire|full) (pack|package|case|box|bag|thing)\b/],
  ['taste', /\b(mild|milder|mildest|tastier|tastiest|best tasting|tastes? (better|best)|least fishy|less fishy)\b|^for (my |the )?(kids|children)[\s?.!]*$|\b(best|better|good|ideal)\b.*\b(for|to) (the |a |an |my )?(grill|grilling|bbq|barbecue|barbecuing|bake|baking|fry|frying|kids|children|toddlers?|beginners?)\b/],
  ['cooked', /^(?=.*\bcooked (salmon|fish|fillets?|steaks?|portions?)\b).*\b(how long|store|storing|keeps?|last|freez\w*|fridge)\b|^(and |what about |how about )?(if |when |once )?(it['’]?s |already )?cooked[\s?.!]*$|\bleft ?overs?\b(?!.*\bsales?\b)/],
  ['score', /\b(il )?taglio\b|\bvalue index\b/],
  ['rank', /\bhow (do|are|did) (you|they|these|prices) .*\b(rank|ranked|sort|sorted|order|ordered)\b/],
  ['units', /\bper (kg|kilo|lb|pound)\b.*\bor\b.*\b(kg|kilo|lb|pound)\b/],
  ['ask', /\bwhat (should|do|can) i (ask|say)\b/],
  ['judge', /\b(highest|top|best)[ -]rated\b|^(so )?(is|are) (?!there)(?!.*\bstill\b).*\b(any good|good|bad|worth it|good for (you|me|us)|bad for (you|me|us))[\s?.!]*$|\bpopular\b|\b(healthy|healthiest|health|nutrition|nutritious|calories|omega|protein|mercury|quality|as good as|should i eat|allerg(y|ic|ies))\b/],
  ['open', /\b(which|what|any) (stores?|shops?|places?)\b.*\bopen\b/],
  ['flyers', /\bwhen (do|does|will) (the |your )?(new )?(prices?|flyers?|deals?|sales?) (change|start|update|come out|begin)\b/],
  ['when', /\b(yesterday|last (week|month|year)|tomorrow|next (week|month|year))\b/],
  ['bot', /\b(who|what) are you\b|\bare you (a |an )?(real|bot|robot|ai|human|person|chatgpt|gemini)\b/],
  ['help', /\b(what can (you|i) (do|ask)|how does this work)\b|^help[\s?!.]*$/],
  ['raw', /\b(eat|eaten|safe|serve)\b.*\braw\b|\braw\b.*\b(safe|eat)\b/],
  ['store', /\b(do|should|can|to|must) (i |you )?(store|keep|freeze) (?:it|(?:the |my |some )?(?:(?:fresh|raw|atlantic|coho|sockeye|pink) )*(?:salmon|fish))\b|\b(storing|freezing) (fresh |raw )?(salmon|fish)\b|\b(how long (does|do|will|can|is)\b.*\b(last|keep|fridge|freezer|good for)|leftovers?|(in|and|about) the (fridge|freezer)|can i freeze|store (it|salmon|fish) (in|at)|keep (it|salmon|fish) (in|for))\b/],
  ['thaw', /\b(thaw|thawing|defrost|defrosting)\b/],
  ['sources', /\bhow (sure|certain|confident) are you\b|\bhow (old|fresh|recent|accurate|reliable|current|good) are (the|your|these|those) prices\b|\bare (the|your|these|those) prices (accurate|correct|right|real|reliable|current)\b|\b(trust|believe|rely on)\b|\bdo you have (the|a|any) flyers?\b|\bwhere (do|did) (the|your|these|those) (prices|data|info|information) come from\b|\bhow (do|did) you (know|find|get|collect|gather) (the|your|these|those) prices\b|\bup[- ]to[- ]date\b|\bwhere (do|did) you get (your|the|these) (prices|data|info|information)\b|\bhow (often|do you) .*\b(update|check)\b/],
  ['kitchen', /\b(sauces?|marinades?|seasoning|side dish(es)?|spices)\b|\b(goes?|pairs?|serve[ds]?) (well |best |nicely |it |salmon )?with\b|\bhow (do|can|should|to)\b.*\b(skin off|season|marinate|debone|fillet a|slice|(remove|take) .*(skin|bones?))\b/],
  ['cook', /^(?!.*\bcooking (dinner |lunch |supper |salmon |fish )?for\b).*\b(how (do|should|can) i (prepare|make)|cook|cooked|cooking|bake|baked|baking|grill|grilling|fry|frying|roast|recipes?|temperature|oven|air ?fryer|barbecue|bbq)\b/],
  ['raised', /^(?=.*\bwild\b)(?=.*\bfarm).*\bdifferen(t|ce)\b|^what(['’]?s| is| are| does)( an?)? (wild|farmed|farm[- ]raised)( salmon| fish)?( mean)?[\s?.!]*$/],
  // “Is coho wild?” is about the fish, not a search.
  ['raised', /^(so )?(is|are) (coho|silver|king|chinook|sockeye|atlantic|steelhead|pink|pacific)( salmon)? (usually |always |a )?(wild|farmed|farm[- ]raised)( or (wild|farmed|farm[- ]raised))?( fish| salmon)?[\s?.!]*$/],
  ['harvest', /\b(is|are) (wild|farmed|farm[- ]raised)( salmon| fish)? (any |really |much )?(better|best|healthier|safer|nicer)\b|\b(wild|farmed|farm[- ]raised)\b(?: \w+){0,2} (or|vs\.?|versus|and|than) (wild|farmed|farm[- ]raised)\b/],
  ['stores', /\b(list|show)( me)?( all)?( the| your)? (stores|shops)\b|\b(what|which|how many) (stores?|shops?|supermarkets?) (do you\b|(are|is) (included|covered|checked|listed|on (here|filet))\b)/],
  ['kinds', /\b(what|which|how many) (other )?(kinds?|types?|species|varieties)\b/],
];

const OTHER_FOOD = /\b(pickerel|walleye|perch|snapper|mackerel|sardines?|catfish|arctic char|squid|octopus|clams|tuna|cod|halibut|tilapia|trout|haddock|bass|shrimps?|prawns?|lobsters?|crabs?|scallops?|oysters?|mussels|chicken|beef|pork|turkey|lamb|milk|eggs|bread)\b/;

const ORDER = /\border (it|some|that|this)\b|\b(call|phone|contact) (the|that|a) (store|shop)\b|\bdeliver(y|ed|s)?\b|\b(order|buy)\b.*\bonline\b|\bplace an order\b/;

export function social(words: string, salmon: boolean): Social | undefined {
  // “Hey filet” leaves nothing once the name is taken off.
  if (!words) return 'hello';
  const small = SMALL_TALK.find(([, test]) => test.test(words));
  if (small) return small[0];
  if (!salmon && OTHER_FOOD.test(words)) return 'other';
  if (!salmon && ORDER.test(words)) return 'order';
  return TOPICAL.find(([, test]) => test.test(words))?.[0];
}

/** `subject` is true when the shopper names a store; otherwise the words must point back at the last answer. */
export function about(words: string, subject: boolean): About | undefined {
  if (/\bwhere (is|are|was|were) (it|they|that) from\b/.test(words)) return 'kind';
  if (/\b(open|opens|opening hours|hours|closing|closes?)\b(?! to\b)/.test(words)) return 'hours';
  if (/\b(how far|how long (is|does|would|will) .*(drive|get there|trip)|^(the )?(phone )?number|how long by|by (car|bus|transit)|\bis (it|that|this) (very |too )?far\b|address|directions?|how do i get (there|to)|phone|bus|transit|located|location|where is (it|that|this|the store)|where are (they|these|those)|where['’]s (it|that|this|the store))\b/.test(words)
    || /^(ok |so |and )?where( exactly)?[\s?]*$/.test(words)
    || /^(at |from |in )?(which|what) (store|shop|place)( is (it|that|this))?[\s?]*$/.test(words)
    || (subject && /^where(['’]s| is)\b/.test(words))) return 'where';
  if (/\bhow (fresh|old)\b/.test(words)) return 'age';
  if (/^(but )?why\b/.test(words)) return 'why';
  if (/^(when|how)\b.*\bcheck(ed)?\b/.test(words)) return 'proof';
  if (/^(and |so )?((until|till) when|for how long)\b|\bgood (until|till)\b/.test(words) || /\b(when|how long|until|till|still on|still valid)\b.*\b(ends?|expires?|last|good|valid|over|sale|price|deal|on)\b/.test(words)
    || /\bstill (on|valid|good|available)\b/.test(words)) return 'ends';
  if (/\b(how do you know|are you sure|is (that|this|it) (true|right|correct|accurate|verified)|source|verified|where did you (get|see|find) (it|that|this)|(when|how) (was|were|did) .*check(ed)?)\b/.test(words)) return 'proof';
  if (/^(so |and |but )?(is|are|was|were) (it|that|this|they|those|these)( one)?\b.*\b(fresh|frozen|wild|farmed|farm[- ]raised|smoked|skinless|boneless|raw|coho|atlantic|sockeye|canadian|fillets?|steaks?|portions?|side)\b/.test(words)
    || /\bhow (big|large|heavy)\b|\bpack(age)? size\b|\bweigh\b/.test(words)
    || /\b(^where from|origin|come from|what (kind|cut|species|type) (is|of (salmon|fish) is) (it|that|this))\b/.test(words)) return 'kind';
  return undefined;
}

const OTHERWISE = /^(so |ok )?(show me |find me |got )?(any |what )?(alternatives?|(something|anything|what) else( is there| is available| available| do you have| have you got| can i (get|buy))?|(the )?others|other options?|(any )?other (fish|salmon|species|kinds?)|(is there |do you have )?(anything|something) (similar|like (it|that))|else)( then| please)?[\s?.!]*$/i;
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
  atRisk: guide('sashimi').facts![1],
  smokedRisk: guide('smoked').facts![0],
};
