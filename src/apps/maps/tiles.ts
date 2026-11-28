/** Web Mercator slippy-map math (the scheme OpenStreetMap tiles use). Pure, so it is tested on its own. */

export const TILE = 256;
export const ZOOM = { min: 3, max: 18 };
/** Mercator's limit: beyond this latitude the projection runs to infinity. */
const MAX_LAT = 85.0511;

export type LatLon = { lat: number; lon: number };
export type Tile = { key: string; url: string; left: number; top: number };

const worldSize = (zoom: number) => TILE * 2 ** zoom;
const clampLat = (lat: number) => Math.max(-MAX_LAT, Math.min(MAX_LAT, lat));
const wrapLon = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;

/** Lat/lon -> pixel position in the whole world map at `zoom`. */
export function project({ lat, lon }: LatLon, zoom: number): { x: number; y: number } {
  const size = worldSize(zoom);
  const sin = Math.sin((clampLat(lat) * Math.PI) / 180);
  return {
    x: ((lon + 180) / 360) * size,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size,
  };
}

/** Inverse of `project`; longitude wraps around the date line. */
export function unproject(x: number, y: number, zoom: number): LatLon {
  const size = worldSize(zoom);
  const lon = wrapLon((x / size) * 360 - 180);
  const n = Math.PI - (2 * Math.PI * y) / size;
  return { lat: clampLat((180 / Math.PI) * Math.atan(Math.sinh(n))), lon };
}

/** Moves a centre by a screen drag of (dx, dy) px: dragging right shows what lies to the west. */
export function pan(center: LatLon, zoom: number, dx: number, dy: number): LatLon {
  const p = project(center, zoom);
  return unproject(p.x - dx, p.y - dy, zoom);
}

/** Every tile needed to cover a `width` × `height` viewport, positioned relative to its top-left corner. */
export function visibleTiles(center: LatLon, zoom: number, width: number, height: number): Tile[] {
  const c = project(center, zoom);
  const originX = c.x - width / 2;
  const originY = c.y - height / 2;
  const count = 2 ** zoom;
  const tiles: Tile[] = [];
  for (let ty = Math.floor(originY / TILE); ty <= Math.floor((originY + height) / TILE); ty++) {
    if (ty < 0 || ty >= count) continue;
    for (let tx = Math.floor(originX / TILE); tx <= Math.floor((originX + width) / TILE); tx++) {
      const wrapped = ((tx % count) + count) % count;
      tiles.push({
        key: `${zoom}/${tx}/${ty}`,
        url: `https://tile.openstreetmap.org/${zoom}/${wrapped}/${ty}.png`,
        left: tx * TILE - originX,
        top: ty * TILE - originY,
      });
    }
  }
  return tiles;
}

/** Where a lat/lon lands in the viewport (px from its top-left), for pins and the location dot. */
export function toScreen(point: LatLon, center: LatLon, zoom: number, width: number, height: number) {
  const p = project(point, zoom);
  const c = project(center, zoom);
  return { x: p.x - c.x + width / 2, y: p.y - c.y + height / 2 };
}

/** Great-circle distance in km (haversine), for "2,4 km" under a place name. */
export function distanceKm(a: LatLon, b: LatLon): number {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
