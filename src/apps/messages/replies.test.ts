import { describe, expect, test } from "bun:test";
import { autoReply } from "./replies";

describe("autoReply", () => {
  test("greets back, whatever the case", () => {
    expect(autoReply("Merhaba")).toBe("Selam! 👋 Nasılsın?");
    expect(autoReply("  SELAM ")).toBe("Selam! 👋 Nasılsın?");
  });

  test("a farewell wins over a word it contains", () => {
    expect(autoReply("İyi geceler")).toBe("Görüşürüz! 👋");
  });

  test("answers thanks and plans", () => {
    expect(autoReply("Çok teşekkürler")).toBe("Rica ederim!");
    expect(autoReply("Akşam yemeğe çıkalım mı")).toBe("Olur, saat kaçta?");
  });

  test("tells the time", () => {
    expect(autoReply("saat kaç?")).toMatch(/^Saat \d{2}:\d{2}\.$/);
  });

  test("falls back to a thumbs up, and stays quiet on blanks and very short texts", () => {
    expect(autoReply("Bugün hava çok güzel")).toBe("👍");
    expect(autoReply("ok")).toBeNull();
    expect(autoReply("   ")).toBeNull();
  });
});
