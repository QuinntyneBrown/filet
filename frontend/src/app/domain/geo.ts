// Where a store sits on the radar: bearing and straight-line distance from the anchor. No map service.

export interface Point { x: number; y: number }
export interface Bearing { bearing: number; km: number }
type LatLon = { lat: number; lon: number };

const EARTH_KM = 6371;
const radians = (degrees: number) => (degrees * Math.PI) / 180;

/** Great-circle distance (haversine) and initial bearing, clockwise from north in radians. */
export function project(anchor: LatLon, point: LatLon): Bearing {
  const from = radians(anchor.lat);
  const to = radians(point.lat);
  const east = radians(point.lon - anchor.lon);
  const h = Math.sin((to - from) / 2) ** 2 + Math.cos(from) * Math.cos(to) * Math.sin(east / 2) ** 2;
  const bearing = Math.atan2(Math.sin(east) * Math.cos(to), Math.cos(from) * Math.sin(to) - Math.sin(from) * Math.cos(to) * Math.cos(east));
  return { bearing, km: 2 * EARTH_KM * Math.asin(Math.sqrt(h)) };
}

/** The radius of the outer ring in map units. */
export const OUTER_RADIUS = 280;

/** Square-root scale, so the crowded middle gets the room: a ring's radius grows with the root of its distance. */
export const radiusFor = (km: number, outerKm: number) => OUTER_RADIUS * Math.sqrt(km / outerKm);

/** North is up and east is right; SVG's y grows downwards. */
export function place({ bearing, km }: Bearing, outerKm: number): Point {
  const radius = radiusFor(km, outerKm);
  return { x: radius * Math.sin(bearing), y: -radius * Math.cos(bearing) };
}

/** Pushes markers apart until none are closer than `gap`; the same input always gives the same picture. */
export function spread(points: Point[], gap: number): Point[] {
  const at = points.map((point) => ({ ...point }));
  for (let round = 0; round < 200; round++) {
    let moved = false;
    for (let i = 0; i < at.length; i++) {
      for (let j = i + 1; j < at.length; j++) {
        const dx = at[j].x - at[i].x;
        const dy = at[j].y - at[i].y;
        const apart = Math.hypot(dx, dy);
        if (apart >= gap - 0.1) continue;
        // Two on the same spot part along a direction of their own.
        const [ux, uy] = apart ? [dx / apart, dy / apart] : [Math.cos(j), Math.sin(j)];
        const push = (gap - apart) / 2;
        at[i].x -= ux * push;
        at[i].y -= uy * push;
        at[j].x += ux * push;
        at[j].y += uy * push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return at;
}
