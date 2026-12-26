// One-tap directions from the anchor postal code to a store's verified street address (L2-002.4).
const ORIGIN = 'L5A 4E6, Mississauga, ON';
const plus = (text: string) => encodeURIComponent(text).replace(/%20/g, '+').replace(/%2C/g, ',');

export function directionsUrls(address: string): { google: string; apple: string } {
  const destination = encodeURIComponent(address);
  return {
    google: `https://www.google.com/maps/dir/?api=1&origin=${plus(ORIGIN)}&destination=${destination}`,
    apple: `https://maps.apple.com/?saddr=${plus(ORIGIN)}&daddr=${destination}`,
  };
}
