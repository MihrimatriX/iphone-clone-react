import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { type ReactNode, type RefObject, Suspense, useEffect, useMemo, useRef } from "react";
import { type Group, Matrix4 } from "three";
import { useShallow } from "zustand/react/shallow";
import { appById } from "../apps/registry";
import { alwaysOnActive } from "../os/sleep";
import { type OS, useOS } from "../os/store";
import { wallpaperOf } from "../os/wallpapers";
import { PHONE, PX, REFLECTION_ONLY, roundedRect, SCREEN, SCREEN_LAYER } from "./geometry";
import { HardwareButtons } from "./HardwareButtons";
import { IPhone } from "./IPhone";
import { Warm } from "./Warm";

const SHAKE = { freq: 42, decay: 12 };
/** The lit screen is a real area light on the stand and desk, scaled by brightness. */
const GLOW = { intensity: 2.2, alwaysOn: 0.04, darkApp: "#aab4c8", lightApp: "#ffffff" };
/** The flash LED's light, thrown out of the back. */
const FLASH = { position: [0.62, 6.96, -0.95] as const, intensity: 40, distance: 14, color: "#fff2d8" };
/** Cover glass is anti-reflective: over a lit screen the room is barely there, over a dark one it is a black mirror. */
const GLASS = { lit: 0.1, off: 1 };
/** Quiet time after the last camera move before the screen is re-rasterised crisp. */
const SETTLE_MS = 180;

/**
 * Chrome re-rasterises the CSS3D screen at every new scale while the camera moves, so glyphs snap to a
 * different pixel grid each frame and text shimmers. `will-change: transform` pins the raster during
 * motion (smooth, slightly soft); dropping it once the camera rests gives one crisp raster at the final scale.
 */
function usePinnedRasterWhileMoving(layer: RefObject<HTMLDivElement | null>) {
  const last = useRef(new Matrix4());
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(idle.current), []);
  useFrame(({ camera }) => {
    const el = layer.current;
    if (!el || last.current.equals(camera.matrixWorld)) return;
    last.current.copy(camera.matrixWorld);
    el.style.willChange = "transform";
    clearTimeout(idle.current);
    idle.current = setTimeout(() => (el.style.willChange = ""), SETTLE_MS);
  });
}

/** What the screen and flash give off right now: the open app's page, or the wallpaper's own colour. */
function screenLight(os: OS) {
  const app = os.locked ? undefined : appById(os.openApp);
  let glowColor = wallpaperOf(os.wallpaper).glow;
  if (app) glowColor = app.dark || os.dark ? GLOW.darkApp : GLOW.lightApp;
  const asleep = alwaysOnActive(os) ? GLOW.alwaysOn : 0;
  return { lit: os.screenOn, glow: os.screenOn ? os.brightness : asleep, glowColor, flashlight: os.flashlight };
}

/** The phone, centred on its origin: the iPhone model with the live DOM screen in place of its display, plus buttons. */
export function Phone({ screen, portal, onReady }: { screen: ReactNode; portal: RefObject<HTMLElement>; onReady?: () => void }) {
  const group = useRef<Group>(null);
  const layer = useRef<HTMLDivElement>(null);
  usePinnedRasterWhileMoving(layer);
  const invalidate = useThree(s => s.invalidate);
  const { lit, glow, glowColor, flashlight } = useOS(useShallow(screenLight));
  // biome-ignore lint/correctness/useExhaustiveDependencies: the light values are triggers: redraw the demand-driven canvas when they change.
  useEffect(() => invalidate(), [lit, glow, glowColor, flashlight, invalidate]);
  const screenHole = useMemo(() => roundedRect(SCREEN.w, SCREEN.h, SCREEN.radius), []);

  // frameloop="demand": a haptic impulse has to request frames itself.
  useEffect(
    () =>
      useOS.subscribe((s, prev) => {
        if (s.shake !== prev.shake) invalidate();
      }),
    [invalidate],
  );

  // The phone rests on its stand; only a haptic impulse moves it, as a short decaying buzz.
  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const { amp, at } = useOS.getState().shake;
    const since = (performance.now() - at) / 1000;
    const shake = amp * Math.exp(-since * SHAKE.decay) * Math.sin(since * SHAKE.freq);
    // Time-based, not value-based: sin() crosses zero, so |shake| alone would stop the loop early.
    const active = amp > 0 && since * SHAKE.decay < 6;
    g.position.x = active ? shake : 0;
    g.rotation.z = active ? shake * 0.3 : 0;
    if (active) invalidate();
  });

  return (
    <group ref={group}>
      <Suspense fallback={null}>
        <Warm onReady={onReady}>
          <IPhone />
          <HardwareButtons />
          {/*
            Cover glass over the DOM screen. The canvas sits above the DOM (occlude="blending"), so a black,
            reflection-only layer here adds highlights on top of the live screen: the lamp, the room, Fresnel at grazing angles.
          */}
          <mesh position-z={PHONE.d / 2 + 0.03} raycast={() => null}>
            <shapeGeometry args={[screenHole, 24]} />
            <meshPhysicalMaterial
              color="#000"
              roughness={0.06}
              metalness={0}
              specularIntensity={lit ? GLASS.lit : GLASS.off}
              {...REFLECTION_ONLY}
            />
          </mesh>
        </Warm>
      </Suspense>
      <Html
        ref={layer}
        wrapperClass={SCREEN_LAYER}
        transform
        occlude="blending"
        geometry={<shapeGeometry args={[screenHole, 24]} />}
        distanceFactor={PX * 400}
        // Clear of the front glass by more than depth precision at max orbit distance, or the glass z-fights through.
        position-z={PHONE.d / 2 + 0.01}
        zIndexRange={[10, 0]}
        // A fixed portal: the default target switches once R3F connects events, remounting the screen root.
        portal={portal}
      >
        {screen}
      </Html>
      {/* Area lights shine along −z; the half turn points this one out of the screen. */}
      <rectAreaLight
        args={[undefined, undefined, SCREEN.w, SCREEN.h]}
        color={glowColor}
        intensity={GLOW.intensity * glow}
        position-z={PHONE.d / 2 + 0.05}
        rotation-y={Math.PI}
      />
      <pointLight {...FLASH} intensity={flashlight ? FLASH.intensity : 0} />
    </group>
  );
}
