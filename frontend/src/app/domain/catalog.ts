// The shape of the published catalog (data/catalog.schema.json). Types only, plus the closed value lists.
export const SPECIES = ['atlantic', 'coho', 'chinook', 'sockeye', 'pink', 'pinkPacific', 'pacificUnnamed', 'steelhead'] as const;
export const FORMATS = [
  'fresh_fillet_skin_on', 'fresh_fillet_skinless', 'fresh_fillet_unspecified', 'fresh_portion', 'fresh_side', 'fresh_steak',
  'fresh_tail', 'frozen_marinated_or_tataki', 'frozen_value_pack', 'sashimi_grade_fillet', 'smoked_chunks', 'smoked_cold', 'whole_dressed',
] as const;

export type Species = (typeof SPECIES)[number];
export type Format = (typeof FORMATS)[number];
export type Basis = 'lb' | 'kg' | '100g' | 'pack' | 'unweighed';
export type Range = { min: number; max: number };

export interface Store {
  id: string; name: string; chain: string; status: 'open' | 'regional_outside_mississauga'; city: string; inMississauga: boolean;
  address: string; phone: string; hours: string | null; holidayNote: string; flyerCycle: string; counterType: string; tips: string;
  coordinates: { lat: number; lon: number }; drivingKm: number; driveMin: Range; transitMin: Range; transitRoute: string;
  walkNote?: string; auditNote: string; sourceUrls: (string | null)[]; verifiedDate: string;
}

export interface Offer {
  id: string; storeId: string; productName: string; species: Species; speciesConfirmed: boolean;
  harvest: 'farmed' | 'wild' | 'unspecified'; format: Format;
  freshness: 'fresh' | 'frozen' | 'frozen_or_previously_frozen' | 'smoked_chilled' | 'smoked_frozen';
  origin: string | null; price: number; basis: Basis; advertisedUnit: string; packageGrams: Range | null;
  window: { from: string; to: string } | null; verification: string; verifiedAt: string; sourceUrl: string | null;
  printedMetric?: string; proofImage?: string; caveat?: string; loyaltyPrice?: number; memberCondition?: string;
  yield?: { percent: number; sourceNote: string; sourceUrl?: string };
  recordedNormalized?: { perLb: number; perKg: number; per100g: number; perServing: number };
}

export interface Catalog {
  metadata: { edition: string; schemaVersion: string; verifiedDate: string; verifiedAt: string; currency: 'CAD'; constants: { lbToKg: number; servingGrams: number } };
  anchor: { postalCode: string; lat: number; lon: number };
  stores: Store[];
  offers: Offer[];
  notes: { id: string; storeName: string; storeId: string | null; text: string }[];
}
