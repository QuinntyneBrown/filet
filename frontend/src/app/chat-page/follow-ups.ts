// Short follow-ups that mean something the parser already reads (L2-061.12). Each must be the whole message.
import type { Query, Shown } from './query';

const SAME: [string, string][] = [
  ['next', String.raw`(?:what(?:['’]?s| is) )?(?:the )?second(?: one)?|what(?:['’]?s| comes| is) next|(?:any ?thing|something|what) (?:else )?(?:else|different)(?: is)?(?: there| available| around| have you got)?|(?:the |any |show me )?others|(?:any |what |the )?other ones?`
    + String.raw`|(?:and )?(?:the one )?after (?:that|this)(?: one)?|(?:show|see|give me)(?: me)? (?:some )?more|keep going|go on|continue|(?:a |some )?different one|not (?:that|this)(?: one)?|(?:skip|pass on) (?:that|this|it)(?: one)?`],
  ['another store', String.raw`(?:any |what |the |are there )?other (?:stores?|shops?|places?)|(?:a |somewhere |some )?different (?:stores?|shops?|places?)|somewhere different|(?:where|who) else(?: (?:can|could|do) (?:i|we) (?:get|buy|find)(?: it| them| that| some)?| (?:has|have|sells?|carries) (?:it|them|that|some|this))?|(?:is there )?(?:another|any other) (?:store|shop|place)|(?:any|some)(?:where|one) else`],
  ['anything cheaper', String.raw`(?:can you )?(?:do|find) (?:me )?(?:any )?better|any ?thing better|(?:any )?lower|(?:that['’]?s|thats|it['’]?s) a lot|(?:is|are) (?:this|that|it|they|those) (?:really )?(?:the |your )?(?:cheapest|lowest|best)(?: price| one| deal| you have| there is)?`],
  ['how far is it', String.raw`(?:is|are) (?:it|that|this|they) (?:very |really )?(?:close|near|nearby|close by|close to me|near me)|how (?:close|near) (?:is|are) (?:it|that|this|they)|how many (?:km|kilomet(?:er|re)s|minutes)(?: is it| away)?|(?:for )?how long (?:to|will it take to|does it take to) (?:get|drive) (?:there|to it)|how long (?:does|will|would) it take`
    + String.raw`|(?:a |the )?map|show (?:me|it)(?: it)? on (?:a|the) map|(?:what|which) (?:street|road|area)(?: is it(?: on| in)?)?|can i walk(?: there| to it)?|(?:the )?(?:store|shop)(?:['’]?s)? name|who is (?:that|it|this)|(?:what(?:['’]?s| is) )?(?:their|the|its) (?:phone |telephone )?number|call (?:them|it)`],
  ['hours', String.raw`when (?:do|does|will) (?:they|it|the store) shut|(?:is|are|will) (?:it|they|the store)(?: be)? (?:still )?open .{2,20}|open (?:today|tomorrow|tonight|now|late|early|(?:on|at|until|till|this) .{2,15}|(?:mon|tues|wednes|thurs|fri|satur|sun)day)`],
  ['when does it end', String.raw`(?:valid|good|on|running) (?:until|till)(?: when)?|(?:until|till)|expiry(?: date)?|expires|(?:is|are) (?:the|this|that|these) (?:prices?|deals?|sale) (?:still )?(?:current|valid|good|on|up to date)`],
  ['what kind is it', String.raw`(?:what|which) country(?: is it from)?|what (?:size|weight) is (?:it|that|the pack|this)|how many (?:are |come )?in (?:a|the|each) (?:pack|package|box|case)|how (?:big|heavy)(?: is (?:it|that|the pack))?|what(?:['’]?s| is) in it`],
  ['can i order it', String.raw`can i (?:reserve|hold|return|book) (?:it|one|that|them)|do they (?:take|accept) .{3,30}|(?:is there|do they have) (?:any )?parking|can they (?:cut|slice|fillet|skin|clean|debone|wrap|weigh|smoke|cook) (?:it|them|that)(?: for me)?`],
  ['is it good', String.raw`(?:would|do) you recommend (?:it|that|this|them)|(?:is|are) (?:it|that|this|they) (?:safe|any good|worth it|nice|tasty)|should i (?:buy|get) (?:it|that|this|them)`],
  ['are you sure', String.raw`(?:that['’]?s|that is|thats|it['’]?s) (?:wrong|not right|incorrect|not true)|wrong|incorrect|really|seriously`],
  ['great', String.raw`(?:that['’]?s |thats |how |very |so |oh )?(?:lovely|brilliant|excellent|amazing|fantastic|wonderful|superb|sweet|helpful|useful|neat)|nice one|good (?:stuff|job|one|to know)|well done|(?:you['’]?re|youre|you are) (?:great|awesome|the best|amazing|helpful)|i (?:like|love) (?:it|that|this)|sounds (?:great|perfect|nice)`],
  ['never mind', String.raw`forget (?:it|that)|cancel|stop|leave it`],
  ['how much is it', String.raw`what|huh|sorry|pardon|(?:say|tell me) (?:that|it) again|repeat(?: that)?|come again`],
  ['how many people', String.raw`for (?:a|my|the|our) (?:whole )?(?:family|group|party|crowd|household)|for (?:everyone|everybody|all of us|company|guests)`],
  ['start over', String.raw`start (?:over|again)|reset|(?:a )?new (?:search|question|chat)|clear(?: (?:it|this|everything|filters))?|begin again`],
];
const LEAD = String.raw`^(?:(?:ok|okay|and|so|well|hmm+|oh|but|sorry|please)[,\s]+)?`;
const TAIL = String.raw`(?:[,\s]+(?:please|then|though|now|thanks))?[\s?.!]*$`;
const TABLE = SAME.map(([same, words]) => ({ same, test: new RegExp(`${LEAD}(?:${words})${TAIL}`) }));

const TIMES: [RegExp, number][] = [[/^(double|twice) (it|that|this)[\s?.!]*$/, 2], [/^triple (it|that)[\s?.!]*$/, 3], [/^half (it|that|of (it|that))[\s?.!]*$/, 0.5]];

/** The same request in words the parser reads. Anything else comes back unchanged. */
export function plainly(said: string, previous: Query | undefined, { offers, gap }: Shown): string {
  if (!previous) return said;
  const times = said.match(/^x ?(\d{1,2})[\s?.!]*$/)?.[1];
  if (times) return `for ${times}`;
  const factor = TIMES.find(([test]) => test.test(said))?.[1];
  if (factor && previous.weight) return `${Math.round(previous.weight.grams * factor)} g`;
  if (factor && previous.people && previous.people * factor >= 1) return `for ${Math.ceil(previous.people * factor)}`;
  // There is no amount to multiply yet.
  if (factor && (offers || gap)) return 'how many people';
  const same = TABLE.find(({ test }) => test.test(said))?.same;
  if (!same || offers) return same ?? said;
  if (gap) {
    // Another store does not have the missing price either. `accepts` has already read “what else” as other salmon.
    if (['next', 'another store', 'anything cheaper', 'when does it end', 'what kind is it', 'are you sure'].includes(same)) return 'how much is it';
    return same;
  }
  // Without a search there is nothing to repeat, to be sure of or to move on from.
  return ['great', 'never mind', 'how many people', 'start over', 'can i order it'].includes(same) ? same : said;
}
