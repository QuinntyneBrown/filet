// How long a flyer price has left (L2-004), rounded up to the minute so that a current price never reads "0 min".
export interface Remaining { days: number; hours: number; minutes: number; total: number }

export function remaining(expiresAt: number, now: number): Remaining {
  const total = Math.max(1, Math.ceil((expiresAt - now) / 60_000));
  return { days: Math.floor(total / 1440), hours: Math.floor(total / 60) % 24, minutes: total % 60, total };
}
