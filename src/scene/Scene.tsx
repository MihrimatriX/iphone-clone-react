import { ContactShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useCallback, useRef, useState } from "react";
import { setConsoleFunction } from "three";
import { Shell } from "../os/Shell";
import { CAMERA, Controls } from "./Controls";
import { Decor } from "./Decor";
import { Desk } from "./Desk";
import { FairyLights } from "./FairyLights";
import { Lamp } from "./Lamp";
import { Laptop } from "./Laptop";
import { Lights } from "./Lights";
import { Phone } from "./Phone";
import { Props } from "./Props";
import s from "./Scene.module.css";
import { Mount, Stand } from "./Stand";
import { Studio } from "./Studio";
import { Warm } from "./Warm";

// Third-party noise only: R3F 9 still constructs THREE.Clock (deprecated in r183) and ANGLE on
// Windows reports HLSL precision notes as shader "warnings". Everything else is forwarded.
const THREE_NOISE = /Clock: This module has been deprecated|Program Info Log:[\s\S]*X4122/;
setConsoleFunction((type, message, ...params) => {
  if (type === "warn" && THREE_NOISE.test([message, ...params].join(" "))) return;
  console[type](message, ...params);
});

export default function Scene() {
  // biome-ignore lint/style/noNonNullAssertion: drei portals and Controls want a non-null RefObject; the div mounts before they read it.
  const stage = useRef<HTMLDivElement>(null!);
  // The phone and the room stream in and warm up on their own, so neither waits for the other.
  const [ready, setReady] = useState({ phone: false, room: false });
  const onPhone = useCallback(() => setReady(r => ({ ...r, phone: true })), []);
  const onRoom = useCallback(() => setReady(r => ({ ...r, room: true })), []);
  return (
    <div ref={stage} className={s.stage} data-ready={ready.phone || undefined}>
      <Canvas
        // Supersampled on ordinary displays: thin metal edges and the lamp's springs crawl at 1x.
        dpr={[1.5, 2]}
        frameloop="demand"
        shadows="percentage"
        gl={{ alpha: true, antialias: true }}
        camera={{ fov: CAMERA.fov, near: 1, far: 600, position: [0, 0, 34] }}
      >
        {/* Everything fades to the room tone outside the lamp's reach. */}
        <fog attach="fog" args={["#0b0a0c", 70, 190]} />
        <Studio />
        <Lights on={ready.room} />
        <Suspense fallback={null}>
          <Warm onReady={onRoom}>
            <Desk />
            <Lamp />
            <Laptop />
            <FairyLights />
            <Decor />
            <Props />
          </Warm>
        </Suspense>
        <Warm>
          <Stand />
        </Warm>
        <Mount>
          <Phone screen={<Shell />} portal={stage} onReady={onPhone} />
        </Mount>
        {/* Baked once (frames={1}), and again when the phone or the room arrives. */}
        <ContactShadows
          key={`${ready.phone}-${ready.room}`}
          position={[0, 0.01, -14]}
          opacity={0.6}
          scale={[130, 64]}
          resolution={1024}
          blur={2}
          far={20}
          frames={1}
        />
        <Controls stage={stage} />
      </Canvas>
      <p className={s.hint}>Sürükle: döndür · Çift tık: ekrana odaklan · F: düz mod · L: kilit · +/−: ses · M: eylem · K: kamera</p>
    </div>
  );
}
