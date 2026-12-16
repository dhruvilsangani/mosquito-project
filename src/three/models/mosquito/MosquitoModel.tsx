import { useMemo, useRef } from "react";
import type { ThreeElements } from "@react-three/fiber";
import { CatmullRomCurve3, Quaternion, Shape, Vector3 } from "three";
import type { Group, Vector3Tuple } from "three";
import { mosquitoColors } from "../../../experiences/mosquito-hero/mosquitoConfig";
import { MosquitoAnimation } from "./MosquitoAnimation";
import type { MosquitoRig, Point3 } from "./mosquitoTypes";

const Y_AXIS = new Vector3(0, 1, 0);

type SegmentProps = {
  from: Point3;
  to: Point3;
  radius: number;
  color?: string;
};

function Segment({ from, to, radius, color = mosquitoColors.bodyLight }: SegmentProps) {
  const { center, direction, length } = useMemo(() => {
    const start = new Vector3(...from);
    const end = new Vector3(...to);
    return {
      center: start.clone().add(end).multiplyScalar(0.5),
      direction: new Quaternion().setFromUnitVectors(Y_AXIS, end.clone().sub(start).normalize()),
      length: start.distanceTo(end),
    };
  }, [from, to]);

  return (
    <mesh position={center} quaternion={direction} castShadow>
      <cylinderGeometry args={[radius * 0.72, radius, length, 6]} />
      <meshStandardMaterial color={color} roughness={0.68} metalness={0.08} />
    </mesh>
  );
}

function Joint({ position, radius = 0.023 }: { position: Point3; radius?: number }) {
  return (
    <mesh position={position} castShadow>
      <sphereGeometry args={[radius, 8, 6]} />
      <meshStandardMaterial color={mosquitoColors.bodyLight} roughness={0.62} metalness={0.08} />
    </mesh>
  );
}

function Wing({ side }: { side: "left" | "right" }) {
  const wingShape = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-0.16, 0.28, -0.55, 0.65, -0.91, 0.59);
    shape.bezierCurveTo(-0.98, 0.42, -0.63, 0.13, 0, 0);
    return shape;
  }, []);

  const mirror = side === "left" ? 1 : -1;
  const veins = useMemo(() => [
    new CatmullRomCurve3([new Vector3(0, 0, 0.004), new Vector3(-0.28, 0.28, 0.004), new Vector3(-0.91, 0.59, 0.004)]),
    new CatmullRomCurve3([new Vector3(-0.24, 0.2, 0.004), new Vector3(-0.62, 0.21, 0.004), new Vector3(-0.94, 0.43, 0.004)]),
  ], []);

  return (
    <group scale={[mirror, 1, 1]} rotation={[side === "left" ? 0.04 : -0.04, 0, 0]}>
      <mesh>
        <shapeGeometry args={[wingShape]} />
        <meshStandardMaterial
          color={mosquitoColors.wing}
          roughness={0.7}
          metalness={0.03}
          transparent
          opacity={0.3}
          side={2}
          depthWrite={false}
        />
      </mesh>
      {veins.map((curve, index) => (
        <mesh key={index}>
          <tubeGeometry args={[curve, 12, 0.003, 4, false]} />
          <meshBasicMaterial color="#aeb99a" transparent opacity={index === 0 ? 0.34 : 0.26} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

const legSets: ReadonlyArray<readonly [Point3, Point3, Point3]> = [
  [[0.17, -0.1, 0.1], [0.26, -0.4, 0.2], [0.47, -0.7, 0.24]],
  [[0.13, -0.11, -0.1], [0.2, -0.42, -0.2], [0.43, -0.7, -0.24]],
  [[0.02, -0.13, 0.11], [-0.02, -0.47, 0.22], [0.08, -0.82, 0.25]],
  [[0.02, -0.13, -0.11], [-0.04, -0.47, -0.22], [0.05, -0.82, -0.25]],
  [[-0.14, -0.1, 0.1], [-0.28, -0.4, 0.19], [-0.52, -0.68, 0.23]],
  [[-0.14, -0.1, -0.1], [-0.3, -0.41, -0.19], [-0.55, -0.68, -0.23]],
];

function Legs() {
  return (
    <group>
      {legSets.map(([hip, knee, foot], index) => (
        <group key={index}>
          <Joint position={hip} radius={0.021} />
          <Segment from={hip} to={knee} radius={0.009} />
          <Joint position={knee} radius={0.012} />
          <Segment from={knee} to={foot} radius={0.006} />
        </group>
      ))}
    </group>
  );
}

function Antennae() {
  return (
    <group>
      {([-1, 1] as const).map((side) => (
        <group key={side} scale={[1, 1, side]}>
          <Segment from={[0.57, 0.07, 0.075]} to={[0.72, 0.31, 0.09]} radius={0.009} color={mosquitoColors.bodyLight} />
          <Segment from={[0.72, 0.31, 0.09]} to={[0.92, 0.41, 0.1]} radius={0.006} color={mosquitoColors.bodyLight} />
          <Joint position={[0.72, 0.31, 0.09]} radius={0.01} />
        </group>
      ))}
    </group>
  );
}

function Abdomen() {
  const segments = [
    { x: -0.27, scale: [0.17, 0.095, 0.095] as Vector3Tuple, color: mosquitoColors.body },
    { x: -0.47, scale: [0.17, 0.09, 0.09] as Vector3Tuple, color: mosquitoColors.bodyShadow },
    { x: -0.66, scale: [0.16, 0.08, 0.08] as Vector3Tuple, color: mosquitoColors.body },
    { x: -0.84, scale: [0.14, 0.07, 0.07] as Vector3Tuple, color: mosquitoColors.bodyShadow },
    { x: -1, scale: [0.1, 0.052, 0.052] as Vector3Tuple, color: mosquitoColors.body },
  ];

  return (
    <group>
      {segments.map((segment, index) => (
        <mesh key={segment.x} position={[segment.x, 0, 0]} scale={segment.scale} castShadow>
          <sphereGeometry args={[1, 12, 10]} />
          <meshStandardMaterial color={segment.color} roughness={0.7} metalness={0.06} />
          {index === 1 || index === 3 ? <mesh position={[0.74, 0, 0]} scale={[0.11, 1.035, 1.035]}>
            <sphereGeometry args={[1, 12, 10]} />
            <meshStandardMaterial color="#75805d" roughness={0.72} metalness={0.03} />
          </mesh> : null}
        </mesh>
      ))}
      <mesh position={[-1.11, -0.005, 0]} rotation={[0, 0, -0.04]}>
        <coneGeometry args={[0.045, 0.16, 8]} />
        <meshStandardMaterial color={mosquitoColors.bodyShadow} roughness={0.72} />
      </mesh>
    </group>
  );
}

export type MosquitoModelProps = ThreeElements["group"];

/** Procedural specimen rig. Replace this component with a GLTF-backed rig without changing the scene interface. */
export function MosquitoModel(props: MosquitoModelProps) {
  const rootRef = useRef<Group>(null);
  const leftWingRef = useRef<Group>(null);
  const rightWingRef = useRef<Group>(null);
  const abdomenRef = useRef<Group>(null);
  const antennaeRef = useRef<Group>(null);
  const legsRef = useRef<Group>(null);

  const rig: MosquitoRig = {
    root: rootRef,
    leftWing: leftWingRef,
    rightWing: rightWingRef,
    abdomen: abdomenRef,
    antennae: antennaeRef,
    legs: legsRef,
  };

  return (
    <group {...props}>
      <group ref={rootRef} rotation={[0.02, -0.12, -0.08]} scale={0.72}>
        <group ref={abdomenRef}>
          <Abdomen />
        </group>

        <mesh position={[0.04, 0, 0]} scale={[0.27, 0.14, 0.13]} castShadow>
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color={mosquitoColors.body} roughness={0.63} metalness={0.13} />
        </mesh>
        <mesh position={[0.11, 0.1, 0]} scale={[0.18, 0.03, 0.09]}>
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial color={mosquitoColors.bodyLight} roughness={0.65} metalness={0.08} />
        </mesh>

        <mesh position={[0.43, 0.025, 0]} scale={[0.12, 0.105, 0.105]} castShadow>
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color={mosquitoColors.bodyLight} roughness={0.56} metalness={0.1} />
        </mesh>
        {([-1, 1] as const).map((side) => (
          <mesh key={side} position={[0.47, 0.035, side * 0.085]} scale={[0.03, 0.035, 0.022]}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial color={mosquitoColors.eye} roughness={0.3} metalness={0.26} />
          </mesh>
        ))}

        <Segment from={[0.54, 0.015, 0]} to={[0.87, -0.015, 0]} radius={0.018} color={mosquitoColors.bodyLight} />
        <Segment from={[0.87, -0.015, 0]} to={[1.2, -0.045, 0]} radius={0.007} color={mosquitoColors.bodyLight} />

        <group ref={leftWingRef} position={[0.015, 0.105, 0.075]}>
          <Wing side="left" />
        </group>
        <group ref={rightWingRef} position={[0.015, 0.105, -0.075]}>
          <Wing side="right" />
        </group>

        <group ref={antennaeRef}>
          <Antennae />
        </group>
        <group ref={legsRef}>
          <Legs />
        </group>
        <MosquitoAnimation rig={rig} />
      </group>
    </group>
  );
}

