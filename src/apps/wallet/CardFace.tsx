import { cx } from "../../lib/util";
import { Icon } from "../../ui/icons";
import type { Pass, PayCard } from "./data";
import s from "./Wallet.module.css";

/** Front of a payment card: issuer, chip and the last four digits only. */
export function CardFace({ card, className }: { card: PayCard; className?: string }) {
  return (
    <div
      className={cx(s.card, card.dark && s.onDark, className)}
      style={{ background: card.art }}
      role="img"
      aria-label={`${card.name}, son dört hane ${card.last4}`}
    >
      <span className={s.issuer}>{card.issuer}</span>
      <span className={s.chip} />
      <span className={s.number}>•••• {card.last4}</span>
      <Icon name="wifi" size={20} className={s.contactless} />
    </div>
  );
}

/** Front of a pass in the stack: just its colour band and title; the detail shows the rest. */
export function PassFace({ pass, className }: { pass: Pass; className?: string }) {
  const headline = Array.isArray(pass.headline) ? pass.headline.join(" → ") : pass.headline;
  return (
    <div
      className={cx(s.card, s.onDark, s.pass, className)}
      style={{ background: pass.art }}
      role="img"
      aria-label={`${pass.title}, ${headline}`}
    >
      <span className={s.issuer}>{pass.title}</span>
      <span className={s.passHeadline}>{headline}</span>
    </div>
  );
}
