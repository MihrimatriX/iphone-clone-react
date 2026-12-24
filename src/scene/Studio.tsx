import { Environment, Lightformer } from "@react-three/drei";
import { Suspense } from "react";
import { RevealFrame } from "./RevealFrame";

/** "Hotel Room" by Greg Zaal, Poly Haven, CC0: curtained window, warm spots. Metal and glass get a real room to mirror. */
const ROOM_HDRI = "assets/hdri/hotel_room_1k.hdr";
/** Dim: it is night, so the room mostly shows up as reflections, not as light. */
const INTENSITY = 0.2;

/** Long soft boxes just outside the frame: they draw the thin highlights along the phone's edges. */
function EdgeLights() {
  return (
    <>
      <Lightformer form="rect" color="#ffe3c2" intensity={5} position={[-9, 3, 1]} scale={[1.2, 14, 1]} />
      <Lightformer form="rect" color="#cfdcff" intensity={4} position={[9, 2, 1]} scale={[1.2, 14, 1]} />
    </>
  );
}

/** Image-based lighting for the whole scene, baked once. The soft boxes alone stand in while the HDRI streams. */
export function Studio() {
  const shared = { resolution: 512, frames: 1, environmentIntensity: INTENSITY } as const;
  return (
    <Suspense
      fallback={
        <>
          <RevealFrame />
          <Environment {...shared}>
            <color attach="background" args={["#2a2622"]} />
            <EdgeLights />
          </Environment>
        </>
      }
    >
      <Environment {...shared} files={ROOM_HDRI}>
        <EdgeLights />
      </Environment>
    </Suspense>
  );
}
