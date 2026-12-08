import { haptic } from "../../lib/haptics";
import { useOS } from "../../os/store";
import { AppFrame } from "../../ui/AppFrame";
import { AppIcon } from "../../ui/AppIcon";
import { Row, Section } from "../../ui/List";
import s from "./AppStore.module.css";
import type { StoreApp } from "./catalog";
import { GetButton, uninstall } from "./GetButton";

/** Product page. Uninstalling lives here: the home screen has no jiggle-mode delete badge. */
export function Product({ app, onBack }: { app: StoreApp; onBack: () => void }) {
  const installed = useOS(st => st.installed.includes(app.id));
  const remove = () => {
    haptic("warning");
    uninstall(app.id);
  };

  return (
    <AppFrame onBack={onBack} backLabel="Bugün">
      <div className={s.head}>
        <AppIcon icon={app.icon} accent={app.accent} size={112} />
        <div className={s.headText}>
          <h1>{app.name}</h1>
          <p>{app.tagline}</p>
          <GetButton id={app.id} />
        </div>
      </div>
      <Section>
        <p className={s.para}>{app.description}</p>
      </Section>
      <Section header="Yenilikler">
        {app.features.map(f => (
          <Row key={f} label={<span className={s.wrap}>{f}</span>} icon="check" iconColor="var(--tint)" />
        ))}
      </Section>
      <Section header="Etiketler">
        <div className={s.para}>
          <span className={s.chips}>
            {app.tags.map(tag => (
              <span key={tag} className={s.chip}>
                {tag}
              </span>
            ))}
          </span>
        </div>
      </Section>
      <Section header="Bilgiler">
        <Row label="Geliştirici" detail={app.developer} />
        <Row label="Kategori" detail={app.category} />
        <Row label="Sürüm" detail={app.version} />
        <Row label="Fiyat" detail="Ücretsiz" />
      </Section>
      {installed && (
        <Section footer="Ana ekrandaki simgesi de kaldırılır.">
          <Row label="Uygulamayı Kaldır" destructive onClick={remove} />
        </Section>
      )}
    </AppFrame>
  );
}
