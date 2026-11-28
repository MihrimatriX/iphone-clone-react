/** Wallet content. Banks, merchants and passes are made up; card art is CSS gradients. */
import type { NonEmpty } from "../../lib/util";

export type Txn = { id: string; merchant: string; amount: number; at: number; icon: "cup" | "cart" | "bus" | "film" | "pay" };
export type PayCard = { id: string; name: string; issuer: string; last4: string; art: string; dark: boolean; txns: Txn[] };
export type Pass = {
  id: string;
  kind: "boarding" | "event" | "loyalty";
  title: string;
  art: string;
  /** Label/value pairs shown on the pass front, in order. */
  fields: [string, string][];
  /** Big header line: route for flights, event name otherwise. */
  headline: [string, string] | string;
};

const hour = 3_600_000;
const now = Date.now();
const txn = (id: string, merchant: string, amount: number, hoursAgo: number, icon: Txn["icon"]): Txn => ({
  id,
  merchant,
  amount,
  at: now - hoursAgo * hour,
  icon,
});

export const CARDS: NonEmpty<PayCard> = [
  {
    id: "lale",
    name: "Lale Bank Kredi",
    issuer: "Lale Bank",
    last4: "4821",
    art: "linear-gradient(135deg, #2a1a5e 0%, #7b2ff7 55%, #f107a3 100%)",
    dark: true,
    txns: [txn("t1", "Köşe Kahvecisi", 85, 2, "cup"), txn("t2", "Market", 412.4, 20, "cart"), txn("t3", "Sinema", 260, 50, "film")],
  },
  {
    id: "deniz",
    name: "Deniz Banka Kartı",
    issuer: "Deniz Bank",
    last4: "0937",
    art: "linear-gradient(135deg, #0f9b8e 0%, #43c6ac 50%, #f8ffae 100%)",
    dark: false,
    txns: [txn("t4", "Toplu Taşıma", 27, 5, "bus"), txn("t5", "Kitapçı", 340, 72, "cart")],
  },
];

export const PASSES: Pass[] = [
  {
    id: "flight",
    kind: "boarding",
    title: "Bulut Havayolları",
    art: "linear-gradient(160deg, #1e3c72, #2a5298)",
    headline: ["IST", "ESB"],
    fields: [
      ["Uçuş", "BH 2417"],
      ["Kapı", "B12"],
      ["Koltuk", "14A"],
      ["Biniş", "19:40"],
    ],
  },
  {
    id: "concert",
    kind: "event",
    title: "Açıkhava Konseri",
    art: "linear-gradient(160deg, #ff512f, #dd2476)",
    headline: "Sentez Kulübü · Canlı",
    fields: [
      ["Tarih", "12 Ara"],
      ["Kapı", "18:30"],
      ["Blok", "C"],
      ["Sıra", "7"],
    ],
  },
];

export const cardById = (id: string | null) => CARDS.find(c => c.id === id);
export const passById = (id: string | null) => PASSES.find(p => p.id === id);

export const fmtMoney = (amount: number) => amount.toLocaleString("tr-TR", { style: "currency", currency: "TRY" });

/**
 * A deterministic square pattern for the pass barcode area: decorative, not a real QR code.
 * Each cell is on or off from a small string hash, so the same pass always looks the same.
 */
export function codeCells(seed: string, size = 21): boolean[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return Array.from({ length: size * size }, (_, i) => {
    h = Math.imul(h ^ i, 16777619);
    return ((h >>> 0) & 0xff) > 120;
  });
}
