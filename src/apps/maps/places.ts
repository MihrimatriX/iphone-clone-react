import type { LatLon } from "./tiles";

export type Place = LatLon & { id: string; name: string; sub: string };

/** Pinned on the map and searchable offline. */
export const PLACES: Place[] = [
  { id: "galata", name: "Galata Kulesi", sub: "Beyoğlu, İstanbul", lat: 41.0256, lon: 28.9741 },
  { id: "kiz", name: "Kız Kulesi", sub: "Üsküdar, İstanbul", lat: 41.0211, lon: 29.0041 },
  { id: "ayasofya", name: "Ayasofya", sub: "Fatih, İstanbul", lat: 41.0086, lon: 28.9802 },
  { id: "moda", name: "Moda Sahili", sub: "Kadıköy, İstanbul", lat: 40.979, lon: 29.025 },
  { id: "belgrad", name: "Belgrad Ormanı", sub: "Sarıyer, İstanbul", lat: 41.18, lon: 28.985 },
  { id: "anitkabir", name: "Anıtkabir", sub: "Çankaya, Ankara", lat: 39.925, lon: 32.8369 },
];

const norm = (text: string) => text.toLocaleLowerCase("tr-TR");

export const localMatches = (query: string) => PLACES.filter(p => norm(`${p.name} ${p.sub}`).includes(norm(query.trim())));

type NominatimHit = { place_id: number; lat: string; lon: string; name?: string; display_name: string };

/** OpenStreetMap's Nominatim geocoder (no key; their policy allows light, user-triggered searches like this). */
export async function searchOnline(query: string, signal?: AbortSignal): Promise<Place[]> {
  const params = new URLSearchParams({ q: query, format: "json", limit: "6", "accept-language": "tr" });
  const res = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, { signal });
  if (!res.ok) throw new Error(`Nominatim ${res.status}`);
  const hits = (await res.json()) as NominatimHit[];
  return hits.map(h => {
    const [first = h.display_name, ...rest] = h.display_name.split(", ");
    return { id: `osm-${h.place_id}`, name: h.name || first, sub: rest.slice(0, 3).join(", "), lat: Number(h.lat), lon: Number(h.lon) };
  });
}
