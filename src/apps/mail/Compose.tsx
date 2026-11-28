import { type FormEvent, useEffect, useState } from "react";
import { haptic } from "../../lib/haptics";
import { whoosh } from "../../lib/sound";
import { useOS } from "../../os/store";
import { Sheet } from "../../ui/Sheet";
import s from "./Mail.module.css";
import { sendMail } from "./mail";

export type Draft = { to: string; subject: string; body: string };
export const EMPTY_DRAFT: Draft = { to: "", subject: "", body: "" };

/** New mail or reply. Recipients come from Contacts as suggestions, but any name or address is accepted. */
export function Compose({ open, initial, onClose }: { open: boolean; initial: Draft; onClose: () => void }) {
  const contacts = useOS(st => st.contacts);
  const [draft, setDraft] = useState(initial);
  // biome-ignore lint/correctness/useExhaustiveDependencies: `initial` is a fresh object each render; reset only when the sheet opens.
  useEffect(() => {
    if (open) setDraft(initial);
  }, [open]);
  const edit = (key: keyof Draft) => (e: { target: { value: string } }) => setDraft(d => ({ ...d, [key]: e.target.value }));

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.to.trim()) return;
    sendMail({ to: draft.to.trim(), subject: draft.subject.trim() || "(Konu yok)", body: draft.body });
    whoosh();
    haptic("success");
    useOS.getState().showToast("envelope", "Gönderildi");
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose} title="Yeni E-posta">
      <form className={s.compose} onSubmit={send}>
        <label className={s.field}>
          <span>Kime:</span>
          <input value={draft.to} onChange={edit("to")} list="mail-contacts" autoComplete="off" aria-label="Kime" />
        </label>
        <datalist id="mail-contacts">
          {contacts.map(c => (
            <option key={c.id} value={c.name} />
          ))}
        </datalist>
        <label className={s.field}>
          <span>Konu:</span>
          <input value={draft.subject} onChange={edit("subject")} aria-label="Konu" />
        </label>
        <textarea className={s.body} value={draft.body} onChange={edit("body")} aria-label="İleti" placeholder="İleti" rows={8} />
        <button type="submit" className={s.send} disabled={!draft.to.trim()}>
          Gönder
        </button>
      </form>
    </Sheet>
  );
}
