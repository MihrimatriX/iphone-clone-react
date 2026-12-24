import { useShallow } from "zustand/react/shallow";
import { fmtDate, fmtTime, useNow } from "../lib/util";
import s from "./AlwaysOn.module.css";
import lock from "./LockScreen.module.css";
import { alwaysOnEnabled } from "./sleep";
import { useOS } from "./store";
import { wallpaperOf } from "./wallpapers";

/** Always-On Display: the lock screen's clock over a barely lit wallpaper, in the same place so waking is seamless.
 * Stays mounted while the phone is awake: the layer it sits in fades out over the real lock screen. */
export function AlwaysOn() {
  const { on, asleep, wallpaper, notifs } = useOS(
    useShallow(st => ({ on: alwaysOnEnabled(st), asleep: !st.screenOn, wallpaper: st.wallpaper, notifs: st.notifs.length })),
  );
  const now = useNow(asleep ? 1000 : 10_000);
  if (!on) return null;
  return (
    <div className={s.display}>
      <div className={s.wallpaper} style={{ background: wallpaperOf(wallpaper).css }} />
      <div className={`${lock.clock} ${s.clock}`}>
        <span className={lock.date}>{fmtDate(now)}</span>
        <span className={lock.time}>{fmtTime(now)}</span>
      </div>
      {notifs > 0 && <span className={s.count}>{notifs} Bildirim</span>}
    </div>
  );
}
