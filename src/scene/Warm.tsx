import { useThree } from "@react-three/fiber";
import { type ReactNode, useEffect, useRef } from "react";
import type { Group } from "three";

/**
 * Keeps its children hidden until the GPU driver has compiled their shaders in the background, then shows
 * them and asks for a frame. Rendering them straight away compiles on the main thread instead, which freezes
 * the page for many seconds on a first visit (worst on Windows).
 *
 * Programs depend on the lights in the scene, so every light must be mounted outside, from the start:
 * a light that arrives later throws all this work away.
 */
export function Warm({ children, onReady }: { children: ReactNode; onReady?: () => void }) {
  const group = useRef<Group>(null);
  const { gl, scene, camera, invalidate } = useThree();
  useEffect(() => {
    const g = group.current;
    if (!g) return;
    let mounted = true;
    void gl.compileAsync(g, camera, scene).then(() => {
      if (!mounted) return;
      g.visible = true;
      onReady?.();
      invalidate();
    });
    return () => {
      mounted = false;
    };
  }, [gl, scene, camera, invalidate, onReady]);
  return (
    <group ref={group} visible={false}>
      {children}
    </group>
  );
}
