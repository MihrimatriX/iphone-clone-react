import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import type { Mesh, MeshStandardMaterial } from "three";
import { useOS } from "../os/store";
import { TITANIUM } from "./geometry";

/**
 * "Apple iPhone 15 Pro Max Black" by polyman (sketchfab.com/Polyman_3D), CC BY 4.0. Draco-compressed;
 * the decoder is served locally rather than from Google's CDN.
 */
const MODEL = "assets/models/iphone_15_pro_max/iphone.glb";
const DRACO = "assets/draco/";
/** What the live DOM screen replaces: the display, and the Dynamic Island pill with its camera dot. */
const HIDDEN = new Set(["xXDHkMplTIDAXLN", "DjdhycfQYjKMDyn", "usFLmqcyrnltBUr"]);
const FLASH = "IkoiNqATMVoZFKD";
/** The side band. The model ships in black titanium; this part is re-finished in natural titanium. */
const BAND = "GuYJryuYunhpphO";
/** Raw units are cm. The front glass sits at z −0.616 and the back near +0.21; this centres the body. */
const BODY_OFFSET = -0.203;
const FLASH_EMISSIVE = { on: 8, off: 1 };

/** The phone model, turned to face +z, its band re-finished in natural titanium. */
export function IPhone() {
  const { scene } = useGLTF(MODEL, DRACO);
  const flashlight = useOS(s => s.flashlight);
  const invalidate = useThree(s => s.invalidate);
  const { object, flash } = useMemo(() => {
    const copy = scene.clone();
    let flash: MeshStandardMaterial | null = null;
    copy.traverse(o => {
      const mesh = o as Mesh;
      if (!mesh.isMesh) return;
      mesh.visible = !HIDDEN.has(mesh.name);
      mesh.castShadow = true;
      const material = (mesh.material as MeshStandardMaterial).clone();
      if (mesh.name === FLASH) flash = material;
      if (mesh.name === BAND) {
        material.setValues({ ...TITANIUM, map: null, roughnessMap: null, metalnessMap: null });
      }
      mesh.material = material;
    });
    return { object: copy, flash: flash as MeshStandardMaterial | null };
  }, [scene]);

  useEffect(() => {
    if (flash) flash.emissiveIntensity = flashlight ? FLASH_EMISSIVE.on : FLASH_EMISSIVE.off;
    invalidate();
  }, [flash, flashlight, invalidate]);

  return <primitive object={object} rotation-y={Math.PI} position-z={BODY_OFFSET} scale={100} />;
}

useGLTF.preload(MODEL, DRACO);
