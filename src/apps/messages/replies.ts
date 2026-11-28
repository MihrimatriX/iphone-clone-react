/**
 * Rule-based auto reply for the Messages app.
 * Gets the text the user just sent and returns the contact's answer, or null to stay silent
 * (then no "yazıyor…" bubble is shown). The caller already handles the delay, the typing
 * bubble, saving the message and the notification when the user has left the app.
 */
type Rule = { match: RegExp; reply: string | ((text: string) => string) };

const RULES: Rule[] = [
  { match: /\b(merhaba|selam|slm|hey|naber|hi|hello)\b/, reply: "Selam! 👋 Nasılsın?" },
  { match: /nasılsın|naber|ne haber/, reply: "İyiyim, teşekkürler. Sen nasılsın?" },
  { match: /\b(görüşürüz|bye|hoşça ?kal|iyi geceler)\b/, reply: "Görüşürüz! 👋" },
  { match: /\b(iyiyim|iyi|süper|harika)\b/, reply: "Sevindim 😊" },
  { match: /teşekkür|sağ ?ol|eyvallah|thanks/, reply: "Rica ederim!" },
  { match: /saat kaç/, reply: () => `Saat ${new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}.` },
  { match: /(akşam|yemek|kahve|buluş)/, reply: "Olur, saat kaçta?" },
  { match: /\?$/, reply: "Hmm, emin değilim. Biraz düşüneyim 🤔" },
];

/** Lower-cased in Turkish so "İ" and "I" match their own small letters. */
const normalize = (text: string) => text.trim().toLocaleLowerCase("tr-TR");

export function autoReply(text: string): string | null {
  const said = normalize(text);
  if (!said) return null;
  const rule = RULES.find(r => r.match.test(said));
  if (!rule) return said.length > 3 ? "👍" : null;
  return typeof rule.reply === "string" ? rule.reply : rule.reply(said);
}
