import { useOS } from "../../os/store";
import { AppFrame } from "../../ui/AppFrame";
import { AppIcon } from "../../ui/AppIcon";
import { Icon } from "../../ui/icons";
import s from "./AppStore.module.css";
import { type StoreApp, storeAppById, storeApps } from "./catalog";
import { GetButton } from "./GetButton";
import { Product } from "./Product";

const FEATURED = "renk-paleti";

/** Icon, name and tagline open the product page; the pill installs / opens. */
function AppRow({ app, onOpen }: { app: StoreApp; onOpen: () => void }) {
  return (
    <div className={s.row}>
      <button className={s.rowMain} onClick={onOpen}>
        <AppIcon icon={app.icon} accent={app.accent} size={56} />
        <span className={s.rowText}>
          <b>{app.name}</b>
          <small>{app.tagline}</small>
        </span>
      </button>
      <GetButton id={app.id} onOpen={onOpen} />
    </div>
  );
}

export default function AppStore() {
  const openId = useOS(st => st.storeAppId);
  const setOpen = (storeAppId: string | null) => useOS.setState({ storeAppId });
  const open = storeAppById(openId);
  if (open) return <Product app={open} onBack={() => setOpen(null)} />;
  const featured = storeAppById(FEATURED) ?? storeApps[0];

  return (
    <AppFrame title="Bugün">
      <article className={s.featured}>
        <button className={s.cover} style={{ background: featured.accent }} onClick={() => setOpen(featured.id)}>
          <small>GÜNÜN UYGULAMASI</small>
          <h2>{featured.name}</h2>
          <Icon name={featured.icon} size={150} className={s.coverGlyph} />
        </button>
        <AppRow app={featured} onOpen={() => setOpen(featured.id)} />
      </article>
      <h2 className={s.heading}>Tüm Uygulamalar</h2>
      <div className={s.list}>
        {storeApps.map(app => (
          <AppRow key={app.id} app={app} onOpen={() => setOpen(app.id)} />
        ))}
      </div>
    </AppFrame>
  );
}
