// Which end of the price list a question asks for (L2-061.15). “Too expensive” wants the low end, “most expensive” the high one.
const TOP = String.raw`most (?:expensive|costly)|priciest|dearest|costliest|expensivest|highest(?! (?:quality|rat(?:ed|ing)|grade|scor(?:e|ing|ed)|il taglio|value|protein|omega|fat|calorie|mercury))`;
const BOTTOM = String.raw`cheapest|lowest|least (?:expensive|costly)`;
/** “Expensive salmon”, but not “is salmon expensive” or “less expensive salmon”. */
const DEAR = String.raw`(?<!\b(?:too|less|least|not|isn['’]?t|so|very|really|more|how|is|are|as) )(?:expensive|pricey|costly) (?:\w+ )?(?:salmon|fish|ones?|fillets?|steaks?|portions?|offers?)`;
const highest = new RegExp(String.raw`\b(?:${TOP}|${DEAR}|(?:max|maximum|top) price|(?:costs?|charges?|sells? for) the most|the most (?:i|you|we|people|anyone) (?:can|could|would|might|will) (?:pay|spend))\b`);
const lowest = new RegExp(String.raw`\b(?:${BOTTOM}|cheap|cheaper|less expensive|affordable|bargains?|deals?|best (?:price|value|buy|offer)|too (?:expensive|pricey|much|dear))\b`);
const down = new RegExp(String.raw`\b(?:${TOP}|high|higher|expensive)\b.*\bto\b.*\b(?:${BOTTOM}|low|lower|cheap)\b`);
const up = new RegExp(String.raw`\b(?:${BOTTOM}|low|lower|cheap)\b.*\bto\b.*\b(?:${TOP}|high|higher|expensive)\b`);
const both = new RegExp(String.raw`\b(?:${BOTTOM})\b.*\b(?:and|or|&)\b.*\b(?:${TOP})\b|\b(?:${TOP})\b.*\b(?:and|or|&)\b.*\b(?:${BOTTOM})\b|\bprice range\b|\brange of\b.*\bprices?\b|\bprices? range\b`);
const HIGHER = String.raw`more expensive|pricier|dearer|costlier`;
const higher = new RegExp(String.raw`\b(?:${HIGHER}|costs? more|higher (?:price|cost)|(?:price|cost)s? (?:is |are )?higher)\b`);

/** For the few places that list the words beside “cheapest” or “cheaper”. */
export const TOP_WORDS = TOP;
export const HIGHER_WORDS = HIGHER;

export interface PriceOrder {
  end?: 'highest' | 'lowest' | 'both';
  /** The shopper wants the whole list in order. The price list on the home page shows that. */
  listed?: boolean;
  /** Which of two costs more. */
  higher?: boolean;
}

/** With a sum beside it, “max price” is a budget. */
export function priceOrder(said: string, limited = false): PriceOrder {
  const words = limited ? said.replace(/\b(?:max|maximum|top) price\b/, ' ') : said;
  const listed = /\b(?:sort(?:ed)?(?! of)|rank(?:ed)?|arranged?|order(?:ed)? (?:by|from)|in order)\b/.test(words) || undefined;
  if (/\brange\b/.test(words) && both.test(words)) return { end: 'both' };
  if (down.test(words)) return { end: 'highest', listed: true };
  if (up.test(words)) return { end: 'lowest', listed: true };
  if (both.test(words)) return { end: 'both' };
  if (highest.test(words)) return { end: 'highest', listed };
  if (higher.test(words)) return { higher: true };
  return lowest.test(words) || (listed && /\bprices?\b/.test(words)) ? { end: 'lowest', listed } : {};
}
