import { TestBed } from '@angular/core/testing';
import { offerStatus } from '../domain/offer-status.ts';
import { CLOCK } from './clock';

// Traces to: L2-032
describe('the injected clock', () => {
  const offer = { window: { from: '2026-12-17', to: '2026-12-24' }, verifiedAt: '2026-12-24T04:10:00-05:00' };

  it('L2-032.1 defaults to the device time', () => {
    const before = Date.now();
    const now = TestBed.inject(CLOCK).now();
    expect(now).toBeGreaterThanOrEqual(before);
    expect(now).toBeLessThanOrEqual(Date.now());
  });

  it('L2-032.1 can be replaced, so expiry is testable', () => {
    let now = Date.parse('2026-12-24T23:59:59-05:00');
    TestBed.configureTestingModule({ providers: [{ provide: CLOCK, useValue: { now: () => now } }] });
    const clock = TestBed.inject(CLOCK);
    expect(offerStatus(offer, clock.now()).kind).toBe('endsToday');
    now += 1000;
    expect(offerStatus(offer, clock.now()).kind).toBe('expired');
  });
});
