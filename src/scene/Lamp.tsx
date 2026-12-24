import { Vector3 } from "three";
import { Model } from "./Decor";

const Y = new Vector3(0, 1, 0);
/** Where the lamp's pin enters the desk, and its turn so the head reaches over towards the phone. */
const MOUNT = new Vector3(-29, 0, -25);
const TURN = -2.09;
/** Bulb centre in the model (cm), from its "_light" primitive's bounds. */
const BULB = new Vector3(-0.45, 69.55, -17.65).applyAxisAngle(Y, TURN).add(MOUNT);
const TARGET = new Vector3(0, 3, 0);
/** Where the light sits: just below the bulb, toward the target, so the bulb's own mesh never covers it. */
export const BULB_LIGHT = BULB.clone().add(TARGET.clone().sub(BULB).setLength(6));

/** Arm desk lamp pinned to the back-left of the desk. */
export function Lamp() {
  return <Model id="desk_lamp_arm_01" position={MOUNT.toArray()} rotation={TURN} />;
}
