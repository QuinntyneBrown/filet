// Traces to: L2-019
import { describe, expect, it } from 'vitest';
import { place, project, spread } from './geo';

const anchor = { lat: 43.571173, lon: -79.602794 };

describe('radar projection', () => {
  it('L2-019.2 puts a store north of the anchor above the centre and one east of it to the right', () => {
    const north = place(project(anchor, { lat: anchor.lat + 0.05, lon: anchor.lon }), 20);
    expect(north.y).toBeLessThan(0);
    expect(Math.abs(north.x)).toBeLessThan(1e-6);
    const east = place(project(anchor, { lat: anchor.lat, lon: anchor.lon + 0.05 }), 20);
    expect(east.x).toBeGreaterThan(0);
    expect(Math.abs(east.y)).toBeLessThan(1);
  });

  it('L2-019.1 measures straight-line distance on the sphere', () => {
    expect(project(anchor, { lat: anchor.lat + 0.09, lon: anchor.lon }).km).toBeCloseTo(10.0, 1);
  });

  it('L2-019.4 moves crowded markers apart and leaves a lone one where it is', () => {
    const [a, b, c] = spread([{ x: 10, y: 10 }, { x: 10, y: 10 }, { x: 200, y: 0 }], 44);
    expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(43.9);
    expect(c).toEqual({ x: 200, y: 0 });
  });
});
