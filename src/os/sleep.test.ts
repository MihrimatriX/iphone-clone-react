import { expect, test } from "bun:test";
import { alwaysOnActive, alwaysOnEnabled } from "./sleep";

test("shows only while the phone sleeps", () => {
  expect(alwaysOnActive({ alwaysOn: true, lowPower: false, screenOn: false })).toBe(true);
  expect(alwaysOnActive({ alwaysOn: true, lowPower: false, screenOn: true })).toBe(false);
});

test("the setting and Low Power Mode both turn it off", () => {
  expect(alwaysOnEnabled({ alwaysOn: false, lowPower: false })).toBe(false);
  expect(alwaysOnEnabled({ alwaysOn: true, lowPower: true })).toBe(false);
});
