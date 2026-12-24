import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

/**
 * Suspense fallback for frameloop="demand": nothing redraws when what it stands in for finishes loading. The
 * fallback is removed in the very commit that reveals it, so its cleanup is the moment to ask for a frame.
 */
export function RevealFrame() {
  const invalidate = useThree(s => s.invalidate);
  useEffect(() => () => invalidate(), [invalidate]);
  return null;
}
