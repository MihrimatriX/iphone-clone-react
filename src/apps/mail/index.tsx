import { type CSSProperties, useState } from "react";
import { haptic } from "../../lib/haptics";
import { cx, fmtAgo } from "../../lib/util";
import { useOS } from "../../os/store";
import type { Mail, Mailbox } from "../../os/types";
import { AppFrame } from "../../ui/AppFrame";
import { Glass } from "../../ui/Glass";
import { Icon } from "../../ui/icons";
import { Compose, type Draft, EMPTY_DRAFT } from "./Compose";
import s from "./Mail.module.css";
import { MAILBOXES, mailsIn, previewOf, quoted, replySubject, unreadCount } from "./mail";
import { Reader } from "./Reader";

function MailRow({ mail, onOpen }: { mail: Mail; onOpen: () => void }) {
  const who = mail.box === "sent" ? `Kime: ${mail.to}` : mail.from;
  return (
    <li>
      <button className={s.row} onClick={onOpen}>
        <span className={cx(s.dot, !mail.read && s.unread)} aria-label={mail.read ? undefined : "Okunmamış"} role="img" />
        <span className={s.rowText}>
          <span className={s.rowTop}>
            <b>{who}</b>
            {mail.flagged && <Icon name="flag" size={13} className={s.flag} label="Bayraklı" />}
            <small>{fmtAgo(mail.at)}</small>
          </span>
          <span className={s.rowSubject}>{mail.subject}</span>
          <span className={s.preview}>{previewOf(mail)}</span>
        </span>
      </button>
    </li>
  );
}

export default function MailApp() {
  const mails = useOS(st => st.mails);
  const [box, setBox] = useState<Mailbox>("inbox");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [compose, setCompose] = useState<Draft | null>(null);
  const open = mails.find(m => m.id === openId);
  const startCompose = (draft: Draft) => {
    haptic("light");
    setCompose(draft);
  };
  const sheet = <Compose open={compose !== null} initial={compose ?? EMPTY_DRAFT} onClose={() => setCompose(null)} />;

  if (open) {
    const reply = () =>
      startCompose({ to: open.box === "sent" ? open.to : open.from, subject: replySubject(open.subject), body: quoted(open) });
    return (
      <>
        <Reader mail={open} onBack={() => setOpenId(null)} onReply={reply} />
        {sheet}
      </>
    );
  }

  const shown = mailsIn(mails, box, query);
  const unread = unreadCount(mails);
  const index = MAILBOXES.findIndex(b => b.id === box);
  return (
    <AppFrame
      title="Posta"
      footer={
        <div className={s.footer}>
          <span>{unread ? `${unread} okunmamış` : "Şimdi güncellendi"}</span>
          <Glass interactive shape="circle" className={s.composeButton} aria-label="Yeni e-posta" onClick={() => startCompose(EMPTY_DRAFT)}>
            <Icon name="compose" size={20} />
          </Glass>
        </div>
      }
    >
      <div className={s.segmented} role="tablist" style={{ "--i": index } as CSSProperties}>
        {MAILBOXES.map(b => (
          <button key={b.id} role="tab" aria-selected={b.id === box} className={s.segment} onClick={() => setBox(b.id)}>
            {b.label}
          </button>
        ))}
      </div>
      <Glass shape="pill" className={s.search}>
        <Icon name="search" size={16} />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Ara" aria-label="Postada ara" />
      </Glass>
      <ul className={s.list}>
        {shown.map(m => (
          <MailRow key={m.id} mail={m} onOpen={() => setOpenId(m.id)} />
        ))}
      </ul>
      {shown.length === 0 && <p className={s.empty}>{query ? "Sonuç yok" : "Bu klasör boş"}</p>}
      {sheet}
    </AppFrame>
  );
}
