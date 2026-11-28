import { useOS } from "../../os/store";
import type { Mail, Mailbox } from "../../os/types";

export const MAILBOXES: { id: Mailbox; label: string }[] = [
  { id: "inbox", label: "Gelen" },
  { id: "sent", label: "Gönderilen" },
  { id: "trash", label: "Çöp" },
];

export const unreadCount = (mails: Mail[]) => mails.filter(m => m.box === "inbox" && !m.read).length;

/** Newest first; the query matches sender, recipient, subject and body, ignoring Turkish case. */
export function mailsIn(mails: Mail[], box: Mailbox, query = ""): Mail[] {
  const q = query.trim().toLocaleLowerCase("tr-TR");
  const hit = (m: Mail) => !q || [m.from, m.to, m.subject, m.body].some(text => text.toLocaleLowerCase("tr-TR").includes(q));
  return mails.filter(m => m.box === box && hit(m)).sort((a, b) => b.at - a.at);
}

/** "Konu" -> "Ynt: Konu", without stacking prefixes on long threads. */
export const replySubject = (subject: string) => (/^ynt:/i.test(subject) ? subject : `Ynt: ${subject}`);

/** The quoted original under a reply, like every mail client does. */
export const quoted = (mail: Mail) => `\n\n${mail.from} yazdı:\n${mail.body.replace(/^/gm, "> ")}`;

/** First line of the body for list previews. */
export const previewOf = (mail: Mail) => mail.body.replace(/\s+/g, " ").trim();

export const setMails = (fn: (mails: Mail[]) => Mail[]) => useOS.setState(st => ({ mails: fn(st.mails) }));
export const updateMail = (id: string, patch: Partial<Mail>) => setMails(mails => mails.map(m => (m.id === id ? { ...m, ...patch } : m)));

/** Inbox and sent mail go to the trash first; deleting from the trash is for good. */
export function removeMail(mail: Mail) {
  if (mail.box === "trash") setMails(mails => mails.filter(m => m.id !== mail.id));
  else updateMail(mail.id, { box: "trash" });
}

export function sendMail(draft: { to: string; subject: string; body: string }) {
  const sent: Mail = { id: crypto.randomUUID(), box: "sent", from: "ben", read: true, flagged: false, at: Date.now(), ...draft };
  setMails(mails => [sent, ...mails]);
}
