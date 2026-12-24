import type { OS } from "./store";

/** Always-On Display is available: switched on in Settings and, as on iOS, not in Low Power Mode. */
export const alwaysOnEnabled = (os: Pick<OS, "alwaysOn" | "lowPower">) => os.alwaysOn && !os.lowPower;

/** The phone is asleep and showing the dimmed lock screen. */
export const alwaysOnActive = (os: Pick<OS, "alwaysOn" | "lowPower" | "screenOn">) => !os.screenOn && alwaysOnEnabled(os);
