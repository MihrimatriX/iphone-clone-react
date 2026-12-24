import { useMemo } from "react";
import { AdditiveBlending, CatmullRomCurve3, Vector3 } from "three";
import { DESK } from "./Desk";
import { glowTexture } from "./textures";

/** Two swags of warm bulbs pinned along the wall above the desk. */
const STRING = { from: -62, to: 62, swags: 2, top: 17, sag: 4, bulbs: 15, z: DESK.front - DESK.d + 2.5 };
const WARM = "#ffb45e";
/** Filament colour: just short of white, so the halo carries the warmth. */
const FILAMENT = "#ffe6bd";

/** Points along each swag: a sine dip between pins approximates the hanging catenary. */
function stringPoints(): Vector3[] {
  const span = (STRING.to - STRING.from) / STRING.swags;
  const points: Vector3[] = [];
  for (let s = 0; s < STRING.swags; s++) {
    for (let i = s === 0 ? 0 : 1; i <= STRING.bulbs; i++) {
      const t = i / STRING.bulbs;
      points.push(new Vector3(STRING.from + span * (s + t), STRING.top - STRING.sag * Math.sin(Math.PI * t), STRING.z));
    }
  }
  return points;
}

/** Warm fairy lights: a dark wire, and glowing bulbs with soft halos. Their light on the wall is in Lights. */
export function FairyLights() {
  const { curve, bulbs } = useMemo(() => {
    const points = stringPoints();
    // Bulbs hang between the pins, not on them.
    return { curve: new CatmullRomCurve3(points), bulbs: points.filter((_, i) => i % STRING.bulbs !== 0) };
  }, []);
  const glow = useMemo(glowTexture, []);
  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 240, 0.07, 6]} />
        <meshStandardMaterial color="#111" roughness={0.6} />
      </mesh>
      {bulbs.map(p => (
        <group key={p.x} position={[p.x, p.y - 0.5, p.z + 0.3]}>
          <mesh>
            <sphereGeometry args={[0.24, 16, 12]} />
            <meshBasicMaterial color={FILAMENT} toneMapped={false} fog={false} />
          </mesh>
          <sprite scale={[6, 6, 1]}>
            <spriteMaterial
              map={glow}
              color={WARM}
              blending={AdditiveBlending}
              depthWrite={false}
              transparent
              opacity={0.5}
              toneMapped={false}
              fog={false}
            />
          </sprite>
        </group>
      ))}
    </group>
  );
}
