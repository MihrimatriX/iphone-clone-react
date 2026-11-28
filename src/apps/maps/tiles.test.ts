import { describe, expect, test } from "bun:test";
import { distanceKm, pan, project, toScreen, unproject, visibleTiles } from "./tiles";

const istanbul = { lat: 41.0082, lon: 28.9784 };

describe("slippy map math", () => {
  test("projects the origin to the centre of the world", () => {
    expect(project({ lat: 0, lon: 0 }, 0)).toEqual({ x: 128, y: 128 });
  });

  test("unproject undoes project", () => {
    const p = project(istanbul, 12);
    const back = unproject(p.x, p.y, 12);
    expect(back.lat).toBeCloseTo(istanbul.lat, 6);
    expect(back.lon).toBeCloseTo(istanbul.lon, 6);
  });

  test("dragging right moves the centre west", () => {
    expect(pan(istanbul, 10, 100, 0).lon).toBeLessThan(istanbul.lon);
    expect(pan(istanbul, 10, 0, 100).lat).toBeGreaterThan(istanbul.lat);
  });

  test("covers the viewport with tiles and puts the centre in the middle", () => {
    const tiles = visibleTiles(istanbul, 12, 390, 844);
    expect(tiles.length).toBeGreaterThanOrEqual(2 * 4);
    expect(tiles.every(t => t.url.startsWith("https://tile.openstreetmap.org/12/"))).toBe(true);
    expect(toScreen(istanbul, istanbul, 12, 390, 844)).toEqual({ x: 195, y: 422 });
  });

  test("wraps tile x across the date line and skips rows off the map", () => {
    const tiles = visibleTiles({ lat: 80, lon: 179.9 }, 3, 600, 600);
    expect(tiles.every(t => /\/3\/[0-7]\/[0-7]\.png$/.test(t.url))).toBe(true);
  });

  test("measures distances", () => {
    expect(distanceKm(istanbul, { lat: 39.9334, lon: 32.8597 })).toBeCloseTo(350, -1);
  });
});
