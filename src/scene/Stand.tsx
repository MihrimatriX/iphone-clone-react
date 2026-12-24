import { RoundedBox } from "@react-three/drei";
import { type ReactNode, useMemo } from "react";
import { CatmullRomCurve3, LatheGeometry, Vector2, Vector3 } from "three";
import { PHONE } from "./geometry";

const X_AXIS = new Vector3(1, 0, 0);
/** Phone lean on the stand, from vertical. */
export const LEAN = (14 * Math.PI) / 180;

const BASE = { r: 4, h: 0.9, z: -1.1 };
/** Magnetic charging puck behind the phone's centre; ends below the camera plateau. */
const PUCK = { r: 2.8, d: 0.55 };
const ARM = { w: 1.9, d: 0.5, below: 2.7 };
const ALUMINIUM = { color: "#c9c8c6", metalness: 1, roughness: 0.34 };

/** The phone floats: this is where its bottom-back edge hangs, clear of the base (world). */
const MOUNT = new Vector3(0, 3, 0.4);
/** Screen centre and its outward normal in world space, for camera framing. */
export const SCREEN_CENTER = new Vector3(0, PHONE.h / 2, PHONE.d / 2).applyAxisAngle(X_AXIS, -LEAN).add(MOUNT);
export const SCREEN_NORMAL = new Vector3(0, 0, 1).applyAxisAngle(X_AXIS, -LEAN);

/** A disc of radius r and height h with softly rounded rims, standing on y = 0. */
function disc(r: number, h: number, edge: number) {
  const corner = (cy: number, from: number) =>
    Array.from({ length: 7 }, (_, i) => {
      const a = from + (i / 6) * (Math.PI / 2);
      return new Vector2(r - edge + Math.cos(a) * edge, cy + Math.sin(a) * edge);
    });
  return new LatheGeometry([new Vector2(0, 0), ...corner(edge, -Math.PI / 2), ...corner(h - edge, 0), new Vector2(0, h)], 96);
}

/** Braided cable leaving the back of the base and running off behind the laptop. */
const CABLE = [
  [0, 0.35, BASE.z - BASE.r + 0.2],
  [0.6, 0.18, -8.5],
  [4, 0.18, -14],
  [2, 0.18, -24],
  [-5, 0.18, -33],
  [-4, 0.18, -48],
] as const;

/** MagSafe-style charging stand: weighted aluminium base, slim arm and a soft-touch puck that holds the phone in the air. */
export function Stand() {
  const { base, puck, cable } = useMemo(
    () => ({
      base: disc(BASE.r, BASE.h, 0.18),
      puck: disc(PUCK.r, PUCK.d, 0.12),
      cable: new CatmullRomCurve3(CABLE.map(p => new Vector3(...p))),
    }),
    [],
  );
  return (
    <group>
      <mesh geometry={base} position-z={BASE.z} castShadow receiveShadow>
        <meshStandardMaterial {...ALUMINIUM} />
      </mesh>
      <mesh castShadow receiveShadow>
        <tubeGeometry args={[cable, 160, 0.17, 10]} />
        <meshStandardMaterial color="#d9d7d2" roughness={0.85} />
      </mesh>
      <group position={MOUNT} rotation-x={-LEAN}>
        <mesh geometry={puck} position={[0, PHONE.h / 2, 0]} rotation-x={-Math.PI / 2} castShadow>
          <meshStandardMaterial color="#e9e8e5" roughness={0.6} />
        </mesh>
        <RoundedBox
          args={[ARM.w, PHONE.h / 2 + ARM.below + 1, ARM.d]}
          radius={0.2}
          position={[0, (PHONE.h / 2 - ARM.below + 1) / 2, -PUCK.d - ARM.d / 2 + 0.05]}
          castShadow
        >
          <meshStandardMaterial {...ALUMINIUM} />
        </RoundedBox>
      </group>
    </group>
  );
}

/** Holds its children (the phone, centred on its own origin) against the puck. */
export function Mount({ children }: { children: ReactNode }) {
  return (
    <group position={MOUNT} rotation-x={-LEAN}>
      <group position={[0, PHONE.h / 2, PHONE.d / 2]}>{children}</group>
    </group>
  );
}
