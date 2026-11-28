import { describe, expect, test } from "bun:test";
import { codeCells, fmtMoney } from "./data";

describe("wallet data", () => {
  test("barcode pattern is stable per seed and differs between seeds", () => {
    expect(codeCells("flight")).toEqual(codeCells("flight"));
    expect(codeCells("flight")).not.toEqual(codeCells("concert"));
    expect(codeCells("x", 5)).toHaveLength(25);
  });

  test("formats Turkish lira", () => {
    expect(fmtMoney(412.4)).toMatch(/412,40/);
  });
});
