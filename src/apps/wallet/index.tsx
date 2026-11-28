import { useState } from "react";
import { haptic } from "../../lib/haptics";
import { AppFrame } from "../../ui/AppFrame";
import { CardFace, PassFace } from "./CardFace";
import { CardDetail, PassDetail } from "./Detail";
import { CARDS, cardById, PASSES, passById } from "./data";
import s from "./Wallet.module.css";

/** Cards and passes as overlapping stacks; tapping one opens it. */
export default function Wallet() {
  const [openId, setOpenId] = useState<string | null>(null);
  const card = cardById(openId);
  const pass = passById(openId);
  const close = () => setOpenId(null);
  const open = (id: string) => {
    haptic("light");
    setOpenId(id);
  };

  if (card) return <CardDetail card={card} onBack={close} />;
  if (pass) return <PassDetail pass={pass} onBack={close} />;

  return (
    <AppFrame title="Cüzdan">
      <ul className={s.stack} aria-label="Kartlar">
        {CARDS.map(c => (
          <li key={c.id}>
            <button className={s.stackItem} onClick={() => open(c.id)}>
              <CardFace card={c} />
            </button>
          </li>
        ))}
      </ul>
      <h2 className={s.heading}>Biletler</h2>
      <ul className={s.stack} aria-label="Biletler">
        {PASSES.map(p => (
          <li key={p.id}>
            <button className={s.stackItem} onClick={() => open(p.id)}>
              <PassFace pass={p} />
            </button>
          </li>
        ))}
      </ul>
    </AppFrame>
  );
}
