import { isCatalogStale, isCurrent, offerStatus } from './offer-status.ts';

const verifiedAt = '2026-12-24T04:10:00-05:00';
const windowed = (from: string, to: string) => ({ window: { from, to }, verifiedAt });
const shelf = { window: null, verifiedAt };
const at = (instant: string) => Date.parse(instant);
const kind = (offer: Parameters<typeof offerStatus>[0], instant: string) => offerStatus(offer, at(instant)).kind;

// Traces to: L2-032
describe('flyer windows in Toronto time', () => {
  it('L2-032.1 ends today until Toronto midnight, then has expired', () => {
    const offer = windowed('2026-12-17', '2026-12-24');
    expect(kind(offer, '2026-12-25T04:59:59Z')).toBe('endsToday');
    expect(kind(offer, '2026-12-25T05:00:00Z')).toBe('expired');
  });

  it('L2-032.2 is upcoming until Toronto midnight of its first day', () => {
    const offer = windowed('2026-12-25', '2026-12-31');
    expect(kind(offer, '2026-12-25T04:59:59Z')).toBe('upcoming');
    expect(kind(offer, '2026-12-25T05:00:00Z')).toBe('active');
  });

  it('L2-032.3 applies daylight saving time to the expiry instant', () => {
    const offer = windowed('2027-03-08', '2027-03-14');
    expect(offerStatus(offer, at('2027-03-10T12:00:00Z')).expiresAt).toBe(at('2027-03-15T04:00:00Z'));
  });

  it('L2-032.5 uses the verification time when the device clock is earlier', () => {
    // On this device it is still 17 December, before the offer had started.
    expect(kind(windowed('2026-12-24', '2026-12-30'), '2026-12-17T12:00:00-05:00')).toBe('active');
    expect(kind(windowed('2026-12-18', '2026-12-21'), '2026-12-19T12:00:00-05:00')).toBe('expired');
  });
});

// Traces to: L2-033
describe('prices without a flyer window', () => {
  it('L2-033.1 is current through the seventh day after verification', () => {
    const status = offerStatus(shelf, at('2026-12-31T23:59:59-05:00'));
    expect(status).toMatchObject({ kind: 'active', ageDays: 7, expiresAt: at('2027-01-01T00:00:00-05:00') });
  });

  it('L2-033.2 is stale, and so not current, from the eighth day', () => {
    const status = offerStatus(shelf, at('2027-01-01T00:00:00-05:00'));
    expect(status).toMatchObject({ kind: 'stale', ageDays: 8 });
    expect(isCurrent(status)).toBe(false);
  });

  it('L2-033.3 keeps a flyer price current inside its window however old its check is', () => {
    const status = offerStatus(windowed('2026-12-17', '2027-01-01'), at('2027-01-01T12:00:00-05:00'));
    expect(status).toMatchObject({ kind: 'endsToday', ageDays: 8 });
    expect(isCurrent(status)).toBe(true);
  });
});

// Traces to: L2-030
describe('L2-030.4 when the data needs checking', () => {
  const offers = [{ window: { from: '2026-12-17', to: '2027-01-31' }, verifiedAt: '2026-12-24T04:10:00-05:00' }];
  const noon = (date: string) => Date.parse(`${date}T12:00:00-05:00`);

  it('is from the eighth day after the check', () => {
    expect(isCatalogStale('2026-12-24', offers, noon('2026-12-31'))).toBe(false);
    expect(isCatalogStale('2026-12-24', offers, noon('2027-01-01'))).toBe(true);
  });

  it('is at once when no offer applies', () => {
    expect(isCatalogStale('2026-12-24', [], noon('2026-12-24'))).toBe(true);
  });
});
