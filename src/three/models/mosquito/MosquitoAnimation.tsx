import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { MosquitoRig } from "./mosquitoTypes";
import { mosquitoMotion } from "../../../experiences/mosquito-hero/mosquitoConfig";

type MosquitoAnimationProps = {
  rig: MosquitoRig;
};

export function MosquitoAnimation({ rig }: MosquitoAnimationProps) {
  const timeRef = useRef(0);
  useFrame((_, delta) => {
    timeRef.current += Math.min(delta, 0.05);
    const time = timeRef.current;
    const root = rig.root.current;
    const leftWing = rig.leftWing.current;
    const rightWing = rig.rightWing.current;
    const abdomen = rig.abdomen.current;
    const antennae = rig.antennae.current;
    const legs = rig.legs.current;

    if (root) {
      root.position.y = Math.sin(time * mosquitoMotion.hoverSpeed) * mosquitoMotion.hoverHeight;
      root.rotation.z = Math.sin(time * 0.7) * mosquitoMotion.bodyRoll;
      root.rotation.y = Math.sin(time * 0.43) * mosquitoMotion.bodyYaw;
    }
    if (leftWing) leftWing.rotation.x = Math.sin(time * mosquitoMotion.wingSpeed) * mosquitoMotion.wingAmplitude;
    if (rightWing) rightWing.rotation.x = -Math.sin(time * mosquitoMotion.wingSpeed) * mosquitoMotion.wingAmplitude;
    if (abdomen) abdomen.rotation.z = Math.sin(time * 1.15) * mosquitoMotion.abdomenSway;
    if (antennae) antennae.rotation.z = Math.sin(time * 1.7) * mosquitoMotion.antennaSway;
    if (legs) legs.rotation.z = Math.sin(time * 1.1) * mosquitoMotion.legSway;
  });

  return null;
}
