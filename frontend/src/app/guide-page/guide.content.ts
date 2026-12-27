// The guide's own words (L2-028). Anything about safety or eating fish raw stands beside its named source, and
// nothing here says what is on sale: that is worked out from the catalog, with the date it was verified.
import type { Format, Species } from '../domain/catalog.ts';

export interface Source {
  name: string;
  url: string;
}

export interface Statement {
  text: string;
  source: Source;
}

export interface Topic {
  id: string;
  heading: string;
  intro: string;
  /** What to ask at the counter. */
  ask: string;
  cuts?: string;
  lookFor?: string;
  facts?: Statement[];
  /** Which offers the availability line speaks of. */
  offers: { species: Species } | { formats: Format[] };
}

const CANADA = 'https://www.canada.ca/en/health-canada/services';
const NOAA = 'https://www.fisheries.noaa.gov/species';

const DEFROSTING: Source = { name: 'Health Canada: Safely defrosting foods', url: `${CANADA}/general-food-safety-tips/defrosting-safety.html` };
const SAFER_CHOICES: Source = {
  name: 'Health Canada: Safer food choices for people at greater risk of food poisoning',
  url: `${CANADA}/publications/food-nutrition/safer-food-choices-people-greater-risk-food-poisoning.html`,
};

export const TOPICS: Topic[] = [
  {
    id: 'atlantic',
    heading: 'Atlantic',
    intro: 'The everyday fillet at Mississauga counters. Rich, mild and forgiving in a hot pan.',
    ask: 'When did this arrive, and was it ever frozen?',
    cuts: 'fillet, side, steak, portion, tail.',
    lookFor: 'firm flesh that springs back, clear white lines, a clean sea smell.',
    offers: { species: 'atlantic' },
  },
  {
    id: 'coho',
    heading: 'Coho',
    intro: 'A Pacific salmon with a clean finish, good for a weeknight side or fillet.',
    ask: 'Is this wild or farmed, and where from?',
    cuts: 'fillet, side, smoked.',
    lookFor: 'even colour and a label stating wild or farmed. When a flyer does not say, we show “Unspecified”.',
    facts: [{ text: 'Its flesh is reddish-orange, paler than Chinook or Sockeye.', source: { name: 'NOAA Fisheries: Coho Salmon', url: `${NOAA}/coho-salmon` } }],
    offers: { species: 'coho' },
  },
  {
    id: 'sockeye',
    heading: 'Sockeye',
    intro: 'Firm and full-flavoured. It turns dry quickly, so take it off the heat early.',
    ask: 'Is this previously frozen?',
    facts: [{ text: 'It has the reddest flesh of the wild salmon species.', source: { name: 'NOAA Fisheries: Sockeye Salmon', url: `${NOAA}/sockeye-salmon` } }],
    offers: { species: 'sockeye' },
  },
  {
    id: 'chinook',
    heading: 'Chinook (King)',
    intro: 'The big, oily one, with meaty flakes. Treat it gently and keep the heat moderate.',
    ask: 'Do you have fresh Chinook today, and at what price?',
    facts: [{ text: 'The meat is almost always red, apart from a rare white-fleshed kind.', source: { name: 'NOAA Fisheries: Chinook Salmon', url: `${NOAA}/chinook-salmon` } }],
    offers: { species: 'chinook' },
  },
  {
    id: 'steelhead',
    heading: 'Steelhead',
    intro: 'Steelhead is rainbow trout (Oncorhynchus mykiss), sold as “Steelhead Salmon”. It cooks like salmon and is often found smoked.',
    ask: 'Is this steelhead trout, and was it farmed?',
    lookFor: 'the species on the package. Where we cannot read it in our proof, we mark it “Species not confirmed”.',
    offers: { species: 'steelhead' },
  },
  {
    id: 'sashimi',
    heading: 'Sashimi-grade',
    intro: '“Sashimi-grade” and “sushi-grade” are a seller’s words. Read them as that seller’s claim.',
    ask: 'How was this handled, and by when should it be eaten?',
    facts: [
      {
        text: 'Angelo’s Waterfront states that its sushi-grade Atlantic salmon “can be used for raw consumption for sushi or sashimi within 48 hours of purchase.” That is the retailer’s claim, not filet’s advice.',
        source: { name: "Angelo's Waterfront: sushi-grade fillet", url: 'https://angeloswaterfront.ca/fresh-atlantic-salmon-fillet/' },
      },
      {
        text: 'People who are pregnant, 60 or older, 5 or younger, or who have a weakened immune system are advised to avoid raw or undercooked fish, like fish tartare and sushi.',
        source: SAFER_CHOICES,
      },
    ],
    offers: { formats: ['sashimi_grade_fillet'] },
  },
  {
    id: 'whole',
    heading: 'Whole dressed',
    intro: 'A low price per kilogram, but not all of it is dinner: the head, frame and fins are in the weight.',
    ask: 'Can you fillet it for me, and is there a charge?',
    offers: { formats: ['whole_dressed'] },
  },
  {
    id: 'smoked',
    heading: 'Smoked and lox',
    intro: 'Cold-smoked salmon is silky and sold sliced; hot-smoked pieces flake. Lox is cured. Small packs hide high per-kilogram prices, so compare by weight.',
    ask: 'What does this pack weigh?',
    lookFor: 'a printed weight. Without one we show the price “as sold” and never rank it.',
    facts: [
      {
        text: 'People who are pregnant, 60 or older, 5 or younger, or who have a weakened immune system are advised to avoid refrigerated hot- and cold-smoked fish unless it is cooked.',
        source: SAFER_CHOICES,
      },
    ],
    offers: { formats: ['smoked_cold', 'smoked_chunks'] },
  },
  {
    id: 'frozen',
    heading: 'Frozen packs',
    intro: 'The steadiest way to keep salmon in the house. Look for tight packaging with little frost.',
    ask: 'When was it frozen, and how much is ice glaze?',
    lookFor: 'the bag weight. Weights differ, so compare per kilogram, not per bag.',
    facts: [{ text: 'Thaw fish in the fridge, in the microwave or in cold water in a sealed package, not on the counter.', source: DEFROSTING }],
    offers: { formats: ['frozen_value_pack'] },
  },
];

export const AT_HOME: Statement[] = [
  {
    text: 'Cook raw fish within two to three days of buying it, or freeze it.',
    source: { name: 'Health Canada: Food safety and you', url: `${CANADA}/general-food-safety-tips/food-safety-you.html` },
  },
  {
    text: 'Cook fish to an internal temperature of 70°C (158°F).',
    source: { name: 'Health Canada: Safe cooking temperatures', url: `${CANADA}/general-food-safety-tips/safe-internal-cooking-temperatures.html` },
  },
];
