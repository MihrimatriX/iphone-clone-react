import { useEffect } from "react";
import { haptic } from "../../lib/haptics";
import type { Mail } from "../../os/types";
import { AppFrame } from "../../ui/AppFrame";
import { Avatar } from "../../ui/Avatar";
import { Glass } from "../../ui/Glass";
import { Icon } from "../../ui/icons";
import s from "./Mail.module.css";
import { MAILBOXES, removeMail, updateMail } from "./mail";

const fmtFull = (t: number) =>
  new Date(t).toLocaleString("tr-TR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** One mail. Opening it marks it read; the toolbar flags, deletes or replies. */
export function Reader({ mail, onBack, onReply }: { mail: Mail; onBack: () => void; onReply: () => void }) {
  useEffect(() => {
    if (!mail.read) updateMail(mail.id, { read: true });
  }, [mail.id, mail.read]);

  const toggleFlag = () => {
    haptic("light");
    updateMail(mail.id, { flagged: !mail.flagged });
  };
  const remove = () => {
    haptic("warning");
    removeMail(mail);
    onBack();
  };
  const sender = mail.box === "sent" ? mail.to : mail.from;

  return (
    <AppFrame
      onBack={onBack}
      backLabel={MAILBOXES.find(b => b.id === mail.box)?.label}
      trailing={
        <Glass
          interactive
          shape="circle"
          className={s.navButton}
          aria-label={mail.flagged ? "Bayrağı kaldır" : "Bayrakla"}
          aria-pressed={mail.flagged}
          onClick={toggleFlag}
        >
          <Icon name="flag" size={18} style={{ color: mail.flagged ? "var(--orange)" : undefined }} />
        </Glass>
      }
      footer={
        <Glass shape="pill" className={s.toolbar}>
          <button onClick={remove} aria-label={mail.box === "trash" ? "Kalıcı olarak sil" : "Çöpe at"}>
            <Icon name="trash" size={20} />
          </button>
          <button onClick={onReply} aria-label="Yanıtla">
            <Icon name="reply" size={20} />
          </button>
        </Glass>
      }
    >
      <article className={s.reader}>
        <h1 className={s.subject}>{mail.subject}</h1>
        <header className={s.meta}>
          <Avatar name={sender} size={40} />
          <span>
            <b>{mail.box === "sent" ? "ben" : mail.from}</b>
            <small>
              Kime: {mail.to} · {fmtFull(mail.at)}
            </small>
          </span>
        </header>
        <p className={s.text}>{mail.body}</p>
      </article>
    </AppFrame>
  );
}
