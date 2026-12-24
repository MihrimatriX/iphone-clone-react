import { lazy, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { hardware } from "./os/hardware";
import { Shell } from "./os/Shell";
import { useOS } from "./os/store";
import "./ui/tokens.css";

// Dev-only console handle: `os.getState()`, `os.setState({ overlay: "switcher" })`.
if (process.env.NODE_ENV !== "production") Object.assign(window, { os: useOS });

// three.js stays out of the bundle on phones, where flat mode is the default.
const Scene = lazy(() => import("./scene/Scene"));

const SHORTCUTS: Record<string, () => void> = {
  f: () => useOS.setState(s => ({ flat: !s.flat })),
  l: hardware.power,
  "+": () => hardware.volume(1),
  "=": () => hardware.volume(1),
  "-": () => hardware.volume(-1),
  m: hardware.action,
  k: hardware.camera,
  c: () => useOS.setState({ overlay: "control" }),
  n: () => useOS.setState({ overlay: "notifications" }),
  s: () => useOS.setState({ overlay: "switcher" }),
  // Escape peels one layer: an open overlay first, then jiggle mode, then the app.
  Escape: () => {
    const { overlay, jiggle, goHome } = useOS.getState();
    if (overlay) useOS.setState({ overlay: null });
    else if (jiggle) useOS.setState({ jiggle: false });
    else goHome();
  },
};

function useShortcuts() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, [contenteditable]");
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // Letters belong to the field being typed in; Escape leaves the field, and a second Escape goes on as usual.
      if (typing) {
        if (e.key === "Escape" && e.target instanceof HTMLElement) e.target.blur();
        return;
      }
      SHORTCUTS[e.key.length === 1 ? e.key.toLowerCase() : e.key]?.();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
}

/** On a computer the flat screen keeps a bezel and titanium band around it; on a phone it is the phone. */
const framed = !matchMedia("(pointer: coarse)").matches;
const fitScale = () => Math.min(innerWidth / 390, innerHeight / 844) * (framed ? 0.92 : 1);
const BODY = {
  borderRadius: 55,
  boxShadow: "0 0 0 9px #050506, 0 0 0 10px #4d4842, 0 0 0 13px #a39b90, 0 0 0 14px #5f5952, 0 30px 80px 10px rgba(0, 0, 0, 0.6)",
};

/** 2D mode: the screen scaled to fit the viewport. */
function FlatView() {
  const [scale, setScale] = useState(fitScale);
  useEffect(() => {
    const onResize = () => setScale(fitScale());
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, []);
  return (
    <div style={{ position: "fixed", inset: 0, display: "grid", placeItems: "center", background: "var(--scene-bg)" }}>
      <div style={{ width: 390 * scale, height: 844 * scale }}>
        <div style={{ transform: `scale(${scale})`, transformOrigin: "0 0", width: 390, ...(framed && BODY) }}>
          <Shell />
        </div>
      </div>
    </div>
  );
}

function Root() {
  const flat = useOS(s => s.flat);
  useShortcuts();
  return flat ? (
    <FlatView />
  ) : (
    <Suspense fallback={null}>
      <Scene />
    </Suspense>
  );
}

// No StrictMode: drei <Html> owns a nested React root, and StrictMode's double effect
// unmounts it asynchronously after the remount, leaving the phone screen empty.
const container = document.getElementById("root");
if (!container) throw new Error("index.html has no #root element");
// One expression on purpose: without --hot, `import.meta.hot.data` is a fresh object on every read.
// biome-ignore lint/suspicious/noAssignInExpressions: keeps the root across hot reloads (see above).
const root = (import.meta.hot.data.root ??= createRoot(container));
root.render(<Root />);
