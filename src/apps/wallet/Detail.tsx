import { useState } from "react";
import { haptic } from "../../lib/haptics";
import { cx, fmtAgo } from "../../lib/util";
import { useOS } from "../../os/store";
import { AppFrame } from "../../ui/AppFrame";
import { Glass } from "../../ui/Glass";
import { Icon } from "../../ui/icons";
import { Row, Section } from "../../ui/List";
import { CardFace } from "./CardFace";
import { codeCells, fmtMoney, type Pass, type PayCard } from "./data";
import { pay } from "./pay";
import s from "./Wallet.module.css";

export function CardDetail({ card, onBack }: { card: PayCard; onBack: () => void }) {
  const isDefault = useOS(st => st.defaultCard === card.id);
  const payments = useOS(st => st.payments);
  const [paid, setPaid] = useState(false);
  const history = [...payments.filter(p => p.card === card.id).map(p => ({ ...p, icon: "pay" as const })), ...card.txns].sort(
    (a, b) => b.at - a.at,
  );

  const startPay = () => {
    haptic("medium");
    setPaid(false);
    pay(card.id, () => setPaid(true));
  };
  const makeDefault = () => {
    haptic("success");
    useOS.setState({ defaultCard: card.id });
  };

  return (
    <AppFrame onBack={onBack} backLabel="Cüzdan">
      <CardFace card={card} className={s.hero} />
      <div className={s.actions}>
        <Glass interactive shape="pill" className={s.payButton} onClick={startPay}>
          <Icon name={paid ? "check" : "faceid"} size={20} />
          {paid ? "Ödendi" : "Face ID ile öde"}
        </Glass>
      </div>
      <Section footer={isDefault ? "Ödemelerde bu kart kullanılır." : undefined}>
        {isDefault ? (
          <Row label="Varsayılan kart" detail={<Icon name="check" size={18} />} />
        ) : (
          <Row label="Varsayılan kart yap" onClick={makeDefault} />
        )}
      </Section>
      <Section header="Son İşlemler">
        {history.map(t => (
          <Row
            key={t.id}
            label={t.merchant}
            sub={fmtAgo(t.at)}
            detail={fmtMoney(t.amount)}
            icon={t.icon === "pay" ? "wifi" : "card"}
            iconColor="var(--gray)"
          />
        ))}
      </Section>
    </AppFrame>
  );
}

/** Decorative barcode: a square grid from codeCells, drawn as one SVG path so it stays crisp at any zoom. */
function Code({ seed }: { seed: string }) {
  const size = 21;
  const d = codeCells(seed, size)
    .map((on, i) => (on ? `M${i % size} ${Math.floor(i / size)}h1v1h-1z` : ""))
    .join("");
  return (
    <svg className={s.code} viewBox={`-1 -1 ${size + 2} ${size + 2}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect x={-1} y={-1} width={size + 2} height={size + 2} fill="#fff" />
      <path d={d} fill="#000" />
    </svg>
  );
}

export function PassDetail({ pass, onBack }: { pass: Pass; onBack: () => void }) {
  const route = Array.isArray(pass.headline) ? pass.headline : null;
  return (
    <AppFrame onBack={onBack} backLabel="Cüzdan">
      <article className={cx(s.passFull, s.onDark)} style={{ background: pass.art }}>
        <header className={s.passTop}>
          <b>{pass.title}</b>
        </header>
        {route ? (
          <div className={s.route}>
            <span>{route[0]}</span>
            <Icon name="airplane" size={26} />
            <span>{route[1]}</span>
          </div>
        ) : (
          <h2 className={s.eventName}>{pass.headline}</h2>
        )}
        <dl className={s.fields}>
          {pass.fields.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Code seed={pass.id} />
      </article>
    </AppFrame>
  );
}
