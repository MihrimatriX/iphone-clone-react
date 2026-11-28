import { describe, expect, test } from "bun:test";
import type { Mail } from "../../os/types";
import { mailsIn, quoted, replySubject, unreadCount } from "./mail";

const base: Mail = { id: "", box: "inbox", from: "Elif", to: "ben", subject: "", body: "", at: 0, read: false, flagged: false };
const mails: Mail[] = [
  { ...base, id: "a", subject: "Kahvaltı", body: "Cumartesi?", at: 1 },
  { ...base, id: "b", subject: "Sunum", from: "Kerem", at: 3, read: true },
  { ...base, id: "c", subject: "İade", box: "trash", at: 2 },
  { ...base, id: "d", subject: "Teklif", box: "sent", from: "ben", to: "Kerem", at: 4, read: true },
];

describe("mail helpers", () => {
  test("lists one mailbox, newest first", () => {
    expect(mailsIn(mails, "inbox").map(m => m.id)).toEqual(["b", "a"]);
    expect(mailsIn(mails, "trash").map(m => m.id)).toEqual(["c"]);
  });

  test("searches sender, recipient, subject and body with Turkish casing", () => {
    expect(mailsIn(mails, "inbox", "CUMARTESİ").map(m => m.id)).toEqual(["a"]);
    expect(mailsIn(mails, "sent", "kerem").map(m => m.id)).toEqual(["d"]);
    expect(mailsIn(mails, "inbox", "yok")).toEqual([]);
  });

  test("counts only unread inbox mail", () => {
    expect(unreadCount(mails)).toBe(1);
  });

  test("prefixes replies once and quotes the original", () => {
    expect(replySubject("Sunum")).toBe("Ynt: Sunum");
    expect(replySubject("Ynt: Sunum")).toBe("Ynt: Sunum");
    expect(quoted({ ...base, body: "a\nb" })).toBe("\n\nElif yazdı:\n> a\n> b");
  });
});
