// What leaves the site when a deal is shared: offer facts and the card address, and nothing else (L2-027.1).
export interface ShareData {
  title: string;
  text: string;
  url: string;
}

export interface SharedOffer {
  product: string;
  store: string;
  /** The price in the chosen unit, with the unit: "$19.58/kg". */
  price: string;
  /** In dates, not "tonight": the message may be read on another day. */
  validity: string;
  verifiedOn: string;
}

export function buildShareData({ product, store, price, validity, verifiedOn }: SharedOffer, url: string): ShareData {
  return { title: `${product} at ${store}`, text: `${product} at ${store}: ${price}. ${validity}. Verified on ${verifiedOn}.`, url };
}
