// The one place that decides whether a price applies now (L2-032, L2-033). Dates are Toronto calendar dates.
import type { Offer } from './catalog.ts';

export type StatusKind = 'upcoming' | 'active' | 'endsToday' | 'expired' | 'stale';
export interface OfferStatus { kind: StatusKind; expiresAt: number; ageDays: number }
export type Dated = Pick<Offer, 'window' | 'verifiedAt'>;

const DAY = 86_400_000;
/** A windowless price stays current through this many days after it was checked. */
const FRESH_DAYS = 7;

const toronto = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Toronto', hourCycle: 'h23',
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
});

/**
 * Asking the time zone database is slow on a phone, and a catalog asks the same few questions for every offer
 * (L2-052.2). The answers never change; the store is emptied when full so that a page left open cannot grow.
 */
function remembered<K, V>(work: (key: K) => V): (key: K) => V {
  const known = new Map<K, V>();
  return (key) => {
    let value = known.get(key);
    if (value === undefined) {
      if (known.size >= 200) known.clear();
      known.set(key, (value = work(key)));
    }
    return value;
  };
}

const wallClock = remembered((instant: number) => {
  const part = Object.fromEntries(toronto.formatToParts(instant).map((p) => [p.type, p.value]));
  return { date: `${part['year']}-${part['month']}-${part['day']}`, utc: Date.UTC(+part['year'], +part['month'] - 1, +part['day'], +part['hour'], +part['minute'], +part['second']) };
});

export const torontoDate = (instant: number): string => wallClock(instant).date;

/** The UTC instant of a whole hour on a Toronto date, with that day's daylight saving offset. */
export const torontoInstant = (date: string, hour = 0): number => instantAt(Date.parse(`${date}T00:00:00Z`) + hour * 3_600_000);

const instantAt = remembered((wanted: number) => {
  const offset = (instant: number) => wallClock(instant).utc - instant;
  return wanted - offset(wanted - offset(wanted));
});

const addDays = (date: string, days: number) => new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10);

export function offerStatus(offer: Dated, deviceNow: number): OfferStatus {
  const verified = Date.parse(offer.verifiedAt);
  // A device clock behind the check cannot make a price look fresher than it was when checked.
  const now = Math.max(deviceNow, verified);
  const today = torontoDate(now);
  const verifiedDay = torontoDate(verified);
  const ageDays = (Date.parse(today) - Date.parse(verifiedDay)) / DAY;
  const { window } = offer;
  if (!window) {
    return { kind: ageDays > FRESH_DAYS ? 'stale' : 'active', expiresAt: torontoInstant(addDays(verifiedDay, FRESH_DAYS + 1)), ageDays };
  }
  const expiresAt = torontoInstant(addDays(window.to, 1));
  const kind = today < window.from ? 'upcoming' : today > window.to ? 'expired' : today === window.to ? 'endsToday' : 'active';
  return { kind, expiresAt, ageDays };
}

export const isCurrent = (status: OfferStatus) => status.kind === 'active' || status.kind === 'endsToday';

/** The data needs checking when nothing applies today or the whole check is more than 7 days old (L2-030.4). */
export function isCatalogStale(verifiedDate: string, offers: Dated[], now: number): boolean {
  const age = (Date.parse(torontoDate(now)) - Date.parse(verifiedDate)) / DAY;
  return age > FRESH_DAYS || statusCounts(offers, now).current === 0;
}

/** Counts by status; `current` includes the offers ending today. */
export function statusCounts(offers: Dated[], now: number) {
  const counts = { current: 0, endsToday: 0, expired: 0, upcoming: 0, stale: 0 };
  for (const offer of offers) {
    const status = offerStatus(offer, now);
    if (isCurrent(status)) counts.current++;
    if (status.kind !== 'active') counts[status.kind]++;
  }
  return counts;
}
