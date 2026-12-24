import type { ComponentType, ReactNode } from "react";
import { useNow } from "../lib/util";

/**
 * Full-bleed app icon artwork on a 60×60 grid, drawn from scratch for this project: solid, layered shapes
 * over the tile's own background (the app's `accent` in the registry).
 */
const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true">
    {children}
  </svg>
);

/** `count` copies of a shape spread evenly round the icon's centre. */
const around = (count: number, draw: (i: number) => ReactNode) =>
  Array.from({ length: count }, (_, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: a fixed ring, one shape per angle.
    <g key={i} transform={`rotate(${(i * 360) / count} 30 30)`}>
      {draw(i)}
    </g>
  ));

const Phone = () => (
  <Art>
    <path
      transform="rotate(45 30 30)"
      fill="#fff"
      d="M10.5 26.500c0-3.6 2-5.5 5-5.500h3.600c3 0 4.6 1.7 4.6 4.300v2.500c0 1.5.8 2.2 2.2 2.200h8.200c1.4 0 2.2-.7 2.2-2.200v-2.500c0-2.6 1.6-4.3 4.6-4.300h3.600c3 0 5 1.9 5 5.500C49.5 35 41 40.5 30 40.500S10.5 35 10.5 26.500z"
    />
  </Art>
);

const Messages = () => (
  <Art>
    <path
      fill="#fff"
      d="M30 12.500c11.3 0 20 7.1 20 16.200s-8.7 16.2-20 16.200c-2.3 0-4.5-.3-6.5-.8-2.2 1.9-5.3 3.3-8.9 3.4-.7 0-1-.7-.6-1.2 1.5-1.6 2.5-3.5 2.7-5.400C12.5 38 10 33.6 10 28.700c0-9.1 8.7-16.2 20-16.200z"
    />
  </Art>
);

const Safari = () => (
  <Art>
    {around(36, i => (
      <path d={i % 3 === 0 ? "M30 6.500v5" : "M30 6.500v2.8"} stroke="#fff" strokeWidth="1" opacity={i % 3 === 0 ? 1 : 0.7} />
    ))}
    <g transform="rotate(42 30 30)">
      <path d="M30 10.500l4.4 19.500h-8.800z" fill="#ff4b3e" />
      <path d="M30 49.500l4.4-19.500h-8.800z" fill="#fff" />
      <path d="M30 10.500l4.4 19.500H30zM30 49.500l4.4-19.500H30z" fill="#000" opacity="0.12" />
    </g>
  </Art>
);

const Music = () => (
  <Art>
    <g fill="#fff">
      <path d="M22.8 18.600c0-1.3.8-2.3 2-2.600l17.4-3.900c1.5-.3 2.8.7 2.8 2.200v23h-3.600V21.900l-15 3.300v16.500h-3.600z" />
      <ellipse cx="20.3" cy="42" rx="6.2" ry="5" transform="rotate(-16 20.3 42)" />
      <ellipse cx="38.9" cy="37.6" rx="6.2" ry="5" transform="rotate(-16 38.9 37.6)" />
    </g>
  </Art>
);

const PETALS = ["#ff9f0a", "#ffd60a", "#9bd92c", "#30c48d", "#32a5e6", "#5b6cf0", "#b75bd8", "#ff5a6e"];
const Photos = () => (
  <Art>
    <g style={{ isolation: "isolate" }}>
      {around(PETALS.length, i => (
        <circle cx="30" cy="18.5" r="8.6" fill={PETALS[i]} style={{ mixBlendMode: "multiply" }} opacity="0.9" />
      ))}
    </g>
  </Art>
);

const Camera = () => (
  <Art>
    <path
      fill="#2b2b2e"
      d="M21.5 17.500l1.9-3.200c.6-1 1.6-1.6 2.8-1.600h7.600c1.2 0 2.2.6 2.8 1.600l1.9 3.200h6c3 0 5.5 2.4 5.5 5.500v17.500c0 3-2.5 5.5-5.5 5.500h-29C12.5 46 10 43.5 10 40.500V23c0-3.1 2.5-5.5 5.5-5.500z"
    />
    <circle cx="30" cy="31" r="10.3" fill="#e9e9ec" />
    <circle cx="30" cy="31" r="8" fill="#17181c" />
    <circle cx="30" cy="31" r="5" fill="#26324d" />
    <circle cx="27.6" cy="28.5" r="1.7" fill="#b9cdf7" opacity="0.9" />
    <circle cx="44" cy="23.5" r="1.7" fill="#ffd60a" />
  </Art>
);

const Weather = () => (
  <Art>
    <defs>
      <linearGradient id="face-sun" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe45c" />
        <stop offset="1" stopColor="#ffb800" />
      </linearGradient>
      <linearGradient id="face-cloud" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#dcebff" />
      </linearGradient>
    </defs>
    <circle cx="23" cy="23.5" r="10.5" fill="url(#face-sun)" />
    <path
      fill="url(#face-cloud)"
      d="M22.5 45c-5 0-9-3.7-9-8.3 0-4.5 3.7-8.1 8.4-8.3 1.7-4.2 5.9-7 10.7-7 5.9 0 10.8 4.2 11.5 9.8 3.6.5 6.4 3.5 6.4 7 0 3.8-3.3 6.8-7.4 6.800z"
    />
  </Art>
);

const Notes = () => (
  <Art>
    <rect width="60" height="17" fill="url(#face-notes)" />
    <defs>
      <linearGradient id="face-notes" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffdf52" />
        <stop offset="1" stopColor="#ffc700" />
      </linearGradient>
    </defs>
    <path d="M3 20.500h54" stroke="#b9b4a5" strokeWidth="1.4" strokeDasharray="0 3.6" strokeLinecap="round" />
    <path d="M0 30.500h60M0 40.500h60M0 50.500h60" stroke="#d3d0c8" strokeWidth="1" />
  </Art>
);

const Reminders = () => (
  <Art>
    {["#0a84ff", "#ff9f0a", "#ff453a"].map((color, i) => (
      <g key={color} transform={`translate(0 ${16 + i * 14})`}>
        <circle cx="14" r="4.2" fill="none" stroke={color} strokeWidth="1.3" />
        <circle cx="14" r="2.6" fill={color} />
        <path d="M23 0h27" stroke="#c9c9ce" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    ))}
  </Art>
);

const Contacts = () => (
  <Art>
    <path d="M52 0h8v60h-8z" fill="#f6f4f0" />
    {["#ff9f0a", "#30c48d", "#0a84ff", "#8e8e93"].map((color, i) => (
      <rect key={color} x="53" y={7 + i * 12.5} width="7" height="9" rx="1.5" fill={color} opacity="0.85" />
    ))}
    <circle cx="26" cy="23" r="8.5" fill="#77706a" />
    <path d="M8.5 50c1-9.5 8.3-15.5 17.5-15.500S42.5 40.5 43.5 50z" fill="#77706a" />
  </Art>
);

const Settings = () => (
  <Art>
    <g stroke="#44444a" fill="none">
      {around(24, () => (
        <path d="M30 9.500v4" strokeWidth="2.6" />
      ))}
      <circle cx="30" cy="30" r="16" strokeWidth="3" />
      {around(3, () => (
        <path d="M30 25.500V15" strokeWidth="3.2" />
      ))}
      <circle cx="30" cy="30" r="5" strokeWidth="3" />
    </g>
  </Art>
);

const AppStore = () => (
  <Art>
    <g stroke="#fff" strokeWidth="4.4" strokeLinecap="round" fill="none">
      <path d="M33.5 14.500L20 38M26.5 14.500l15.7 27.400M12.5 38h21M40 38h7.500M17 43.200l-1.2 2.1" />
    </g>
  </Art>
);

const Mail = () => (
  <Art>
    <rect x="9.5" y="16.5" width="41" height="28" rx="5" fill="#fff" />
    <path
      d="M11.5 19l15.7 14.200c1.6 1.5 4 1.5 5.6 0L48.5 19M11.5 42.300l12.2-11.600M48.5 42.300L36.3 30.7"
      stroke="#2f8dff"
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
    />
  </Art>
);

const Maps = () => (
  <Art>
    <path d="M0 0h26L14 60H0z" fill="#a5dd94" />
    <path d="M38 0h22v22c-10 3-19-3-22-22z" fill="#8bcbfa" />
    <path d="M60 34L0 46v8l60-12z" fill="#fff" />
    <path d="M30-2L17 62" stroke="#fff" strokeWidth="7.5" />
    <path d="M30-2L17 62" stroke="#ffcf3f" strokeWidth="4.6" />
    <path d="M36 12c6.1 0 11 4.7 11 10.600C47 30.5 36 41 36 41S25 30.5 25 22.600C25 16.7 29.9 12 36 12z" fill="#ff4b3e" />
    <circle cx="36" cy="22.5" r="4.2" fill="#fff" />
  </Art>
);

const Calculator = () => (
  <Art>
    <rect x="10" y="9" width="40" height="11" rx="3.5" fill="#8f9196" opacity="0.55" />
    {[27.5, 38, 48.5].flatMap(y =>
      [14.5, 24.8, 35.2, 45.5].map(x => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.3" fill={x > 40 ? "#ff9f0a" : "#d6d6da"} />),
    )}
  </Art>
);

/** Like the real one, the Clock icon tells the time. */
function Clock() {
  const now = new Date(useNow(1000));
  const minute = now.getMinutes() + now.getSeconds() / 60;
  const hand = (deg: number, d: string, width: number, color = "#111") => (
    <path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" transform={`rotate(${deg} 30 30)`} />
  );
  return (
    <Art>
      <circle cx="30" cy="30" r="25" fill="#fff" />
      {around(12, i => (
        <path d="M30 7.500v3" stroke="#111" strokeWidth={i % 3 === 0 ? 1.8 : 0.9} />
      ))}
      {hand((now.getHours() % 12) * 30 + minute / 2, "M30 30V18", 2.6)}
      {hand(minute * 6, "M30 30V11.5", 2)}
      {hand(now.getSeconds() * 6, "M30 34V9.5", 0.9, "#ff9500")}
      <circle cx="30" cy="30" r="1.8" fill="#ff9500" />
    </Art>
  );
}

const Wallet = () => (
  <Art>
    <g>
      {["#3b9dff", "#ffcc33", "#4cd07d", "#ff6a5c"].map((color, i) => (
        <rect key={color} x="9" y={11 + i * 5.5} width="42" height="26" rx="4" fill={color} />
      ))}
    </g>
    <path
      d="M9 32.500h12.500c1.4 0 2.3.8 2.9 2 1 2.2 3.1 3.5 5.6 3.500s4.6-1.3 5.6-3.500c.6-1.2 1.5-2 2.9-2H51V45c0 2.5-1.8 4.5-4.3 4.500H13.300C10.8 49.5 9 47.5 9 45z"
      fill="#e8e3da"
    />
  </Art>
);

export const FACES = {
  phone: Phone,
  messages: Messages,
  safari: Safari,
  music: Music,
  photos: Photos,
  camera: Camera,
  weather: Weather,
  notes: Notes,
  reminders: Reminders,
  contacts: Contacts,
  settings: Settings,
  appstore: AppStore,
  mail: Mail,
  maps: Maps,
  calculator: Calculator,
  clock: Clock,
  wallet: Wallet,
} satisfies Record<string, ComponentType>;
