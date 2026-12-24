import { useTexture } from "@react-three/drei";
import { useMemo } from "react";
import { RepeatWrapping, SRGBColorSpace } from "three";

/** Desk top at y = 0, front edge at z = front, back edge against the wall. */
export const DESK = { w: 130, d: 64, thickness: 3, front: 18, height: 74 };
const ROOM = { w: 400, h: 220 };
const LEG = 5;

const BACK = DESK.front - DESK.d;

/**
 * A Poly Haven PBR set from public/assets/textures/<id>/: colour, OpenGL normal, and the packed
 * AO/roughness/metalness ("arm") map, tiled `repeat` times. Texture size is ~1 m, i.e. 100 scene units.
 */
function usePbr(id: string, repeat: [number, number]) {
  const dir = `assets/textures/${id}`;
  const { map, normalMap, arm } = useTexture({ map: `${dir}/diff.jpg`, normalMap: `${dir}/nor.jpg`, arm: `${dir}/arm.jpg` });
  // biome-ignore lint/correctness/useExhaustiveDependencies: callers pass `repeat` as a literal; the textures are what changes.
  return useMemo(() => {
    for (const t of [map, normalMap, arm]) {
      t.wrapS = t.wrapT = RepeatWrapping;
      t.repeat.set(...repeat);
      t.anisotropy = 8;
    }
    map.colorSpace = SRGBColorSpace;
    return { map, normalMap, aoMap: arm, roughnessMap: arm, metalnessMap: arm, metalness: 1 };
    // `repeat` is a literal at each call site, so the cached textures are configured once.
  }, [map, normalMap, arm]);
}

/** Walnut desk on four legs, a parquet floor below and a plastered wall behind; dithered so dark gradients don't band. */
export function Desk() {
  const walnut = usePbr("black_walnut_veneer_01", [DESK.w / 100, DESK.d / 100]);
  const parquet = usePbr("herringbone_parquet", [ROOM.w / 120, ROOM.w / 120]);
  const plaster = usePbr("painted_plaster_wall", [ROOM.w / 150, ROOM.h / 150]);
  const legs = [-1, 1].flatMap(sx =>
    [-1, 1].map(sz => [sx * (DESK.w / 2 - LEG), -DESK.height / 2, (DESK.front + BACK) / 2 + sz * (DESK.d / 2 - LEG)] as const),
  );
  return (
    <group>
      <mesh position={[0, -DESK.thickness / 2, DESK.front - DESK.d / 2]} receiveShadow castShadow>
        <boxGeometry args={[DESK.w, DESK.thickness, DESK.d]} />
        {/* Satin varnish over the veneer: a soft clearcoat sheen where the lamp hits. */}
        <meshPhysicalMaterial {...walnut} color="#7f6554" clearcoat={0.25} clearcoatRoughness={0.35} dithering />
      </mesh>
      {legs.map(p => (
        <mesh key={p.join()} position={p} castShadow>
          <boxGeometry args={[LEG, DESK.height - DESK.thickness, LEG]} />
          <meshStandardMaterial {...walnut} color="#7f6554" />
        </mesh>
      ))}
      <mesh position={[0, -DESK.height, 0]} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[ROOM.w, ROOM.w]} />
        <meshStandardMaterial {...parquet} color="#8a7d72" dithering />
      </mesh>
      <mesh position={[0, ROOM.h / 2 - DESK.height, BACK]} receiveShadow>
        <planeGeometry args={[ROOM.w, ROOM.h]} />
        {/* Tinted toward a deep slate so the warm lamp reads against it. */}
        <meshStandardMaterial {...plaster} color="#838994" dithering />
      </mesh>
    </group>
  );
}
