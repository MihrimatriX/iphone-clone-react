import { expect, test } from "bun:test";
import { wallpaperOf, wallpapers } from "./wallpapers";

test("every wallpaper is one well-formed SVG over a fallback colour", () => {
  for (const { css } of wallpapers) {
    const [, encoded, fallback] = css.match(/^url\("data:image\/svg\+xml,([^"]+)"\) center \/ cover, (#[0-9a-f]{6})$/) ?? [];
    expect(fallback).toBeDefined();
    const svg = decodeURIComponent(encoded ?? "");
    // Every gradient that is used is defined, and nothing is left undefined by a missing fold.
    for (const [, id] of svg.matchAll(/url\(#(\w+)\)/g)) expect(svg).toContain(`id="${id}"`);
    expect(svg).not.toContain("undefined");
  }
});

test("a stale saved index falls back to the first wallpaper", () => {
  expect(wallpaperOf(99)).toBe(wallpapers[0]);
});
