import type { ComponentType } from "react";
import s from "./AppIcon.module.css";
import { Icon, type IconName } from "./icons";

type AppIconProps = {
  icon: IconName;
  accent: string;
  size?: number;
  /** Full-bleed artwork instead of the glyph (see AppFaces). */
  Face?: ComponentType<{ size: number }>;
  badge?: number;
};

/** Rounded-square app icon: background is any CSS paint, with artwork or a glyph on top. */
export function AppIcon({ icon, accent, size = 62, Face, badge = 0 }: AppIconProps) {
  return (
    <div className={s.icon} style={{ width: size, height: size, background: accent }}>
      <span className={s.face}>{Face ? <Face size={size} /> : <Icon name={icon} size={size * 0.56} />}</span>
      {badge > 0 && (
        <span role="img" aria-label={`${badge} bildirim`} className={s.badge}>
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </div>
  );
}
