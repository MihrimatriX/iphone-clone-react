import { useDrag } from "@use-gesture/react";
import { type KeyboardEvent, type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { screenScale } from "../../lib/util";
import s from "./Maps.module.css";
import { type LatLon, pan, toScreen, visibleTiles } from "./tiles";

export type Marker = LatLon & { id: string; label: string; selected?: boolean; kind?: "pin" | "me" };

type MapViewProps = {
  center: LatLon;
  zoom: number;
  markers: Marker[];
  onMove: (center: LatLon) => void;
  onZoom: (delta: number) => void;
  onMarker: (id: string) => void;
  children?: ReactNode;
};

/** Wheel notches add up until they reach one zoom step, so a trackpad does not race through levels. */
const WHEEL_STEP = 120;
/** Arrow keys pan by this many px; + and − zoom. */
const KEY_PAN = 96;
const KEY_MOVES: Record<string, [number, number]> = {
  ArrowLeft: [KEY_PAN, 0],
  ArrowRight: [-KEY_PAN, 0],
  ArrowUp: [0, KEY_PAN],
  ArrowDown: [0, -KEY_PAN],
};

/** OpenStreetMap tiles plus pins. Drag pans (live, committed on release), wheel and double tap zoom. */
export function MapView({ center, zoom, markers, onMove, onZoom, onMarker, children }: MapViewProps) {
  const box = useRef<HTMLDivElement>(null);
  const wheel = useRef(0);
  const [size, setSize] = useState({ w: 390, h: 844 });
  const [drag, setDrag] = useState<{ dx: number; dy: number } | null>(null);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const bind = useDrag(
    ({ movement: [mx, my], last, event }) => {
      const k = screenScale(event.target as Element);
      if (!last) return setDrag({ dx: mx / k, dy: my / k });
      setDrag(null);
      onMove(pan(center, zoom, mx / k, my / k));
    },
    // No filterTaps: its click-capture would also swallow taps on pins and buttons after a pan. Keys are ours (below).
    { pointer: { touch: true }, keys: false },
  );

  const onKeyDown = (e: KeyboardEvent) => {
    const move = KEY_MOVES[e.key];
    const zoomStep = e.key === "+" || e.key === "=" ? 1 : e.key === "-" ? -1 : 0;
    if (!move && !zoomStep) return;
    // These keys mean something to the map here, not to the phone (the global +/− change the volume).
    e.preventDefault();
    e.stopPropagation();
    if (move) onMove(pan(center, zoom, move[0], move[1]));
    else onZoom(zoomStep);
  };

  const view = drag ? pan(center, zoom, drag.dx, drag.dy) : center;
  const tiles = visibleTiles(view, zoom, size.w, size.h);

  return (
    <div ref={box} className={s.wrap}>
      <div
        {...bind()}
        className={s.map}
        role="application"
        aria-label="Harita. Ok tuşlarıyla kaydır, artı ve eksiyle yakınlaştır."
        // biome-ignore lint/a11y/noNoninteractiveTabindex: role="application" takes keyboard focus; arrows and +/− drive the map.
        tabIndex={0}
        onKeyDown={onKeyDown}
        onDoubleClick={() => onZoom(1)}
        onWheel={e => {
          wheel.current += e.deltaY;
          if (Math.abs(wheel.current) < WHEEL_STEP) return;
          onZoom(wheel.current > 0 ? -1 : 1);
          wheel.current = 0;
        }}
      >
        {tiles.map(t => (
          <img
            key={t.key}
            className={s.tile}
            src={t.url}
            alt=""
            draggable={false}
            style={{ left: t.left, top: t.top }}
            onError={e => {
              e.currentTarget.style.visibility = "hidden";
            }}
          />
        ))}
        {markers.map(m => {
          const at = toScreen(m, view, zoom, size.w, size.h);
          if (at.x < -40 || at.y < -60 || at.x > size.w + 40 || at.y > size.h + 40) return null;
          return m.kind === "me" ? (
            <span key={m.id} className={s.me} style={{ left: at.x, top: at.y }} role="img" aria-label={m.label} />
          ) : (
            <button
              key={m.id}
              className={s.pin}
              data-selected={m.selected || undefined}
              style={{ left: at.x, top: at.y }}
              onClick={() => onMarker(m.id)}
              onPointerDown={e => e.stopPropagation()}
              aria-label={m.label}
            >
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
}
