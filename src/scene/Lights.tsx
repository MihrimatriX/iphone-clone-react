import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { SpotLight } from "three";
import { BULB_LIGHT } from "./Lamp";
import { LaptopGlow } from "./Laptop";

/** Warm bulb ~70 cm up; its soft-edged pool is the scene's key light and vignette. */
const LAMP = { intensity: 7500, angle: 0.36, penumbra: 1, color: "#ffd9a8" };
/** Bulbs don't snap on: brightness closes ~this share of the gap every second. */
const WARM_UP = 5;

/** The desk lamp's light, which comes on once the room is there to be lit. */
function LampLight({ on }: { on: boolean }) {
  const light = useRef<SpotLight>(null);
  const invalidate = useThree(s => s.invalidate);
  useEffect(() => {
    if (on) invalidate();
  }, [on, invalidate]);
  useFrame((_, dt) => {
    const l = light.current;
    if (!l || !on || l.intensity === LAMP.intensity) return;
    l.intensity += (LAMP.intensity - l.intensity) * (1 - Math.exp(-Math.min(dt, 0.05) * WARM_UP));
    if (LAMP.intensity - l.intensity < 5) l.intensity = LAMP.intensity;
    invalidate();
  });
  return (
    // Default target is the origin, i.e. the stand's foot.
    <spotLight
      ref={light}
      position={BULB_LIGHT}
      {...LAMP}
      intensity={0}
      castShadow
      shadow-mapSize={2048}
      shadow-bias={-0.0002}
      shadow-normalBias={0.03}
      shadow-radius={6}
      shadow-camera-near={5}
      shadow-camera-far={160}
    />
  );
}

/** Every light in the room, mounted from the first frame (see Warm for why they are not next to their models). */
export function Lights({ on }: { on: boolean }) {
  return (
    <group>
      <LampLight on={on} />
      <LaptopGlow />
      {/* Fairy lights washing the wall. */}
      {[-31, 31].map(x => (
        <pointLight key={x} position={[x, 11, -40.5]} intensity={420} distance={80} color="#ffb45e" />
      ))}
      {/* Cool moonlight from an unseen window. */}
      <directionalLight position={[60, 70, -80]} intensity={0.45} color="#8fa8ff" />
    </group>
  );
}
