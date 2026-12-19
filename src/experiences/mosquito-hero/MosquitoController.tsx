import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Group, Mesh, PerspectiveCamera, Plane, Raycaster, Vector2, Vector3 } from "three";
import { MosquitoModel } from "../../three/models/mosquito/MosquitoModel";
import { mosquitoInteraction, mosquitoSwarmOrientations, mosquitoSwarmPositions, mosquitoSwarmScale } from "./mosquitoConfig";
import type { PointerSnapshot } from "./usePointerTracking";

type MosquitoControllerProps = {
  pointer: { current: PointerSnapshot };
  reducedMotion: boolean;
};

const ndc = new Vector2();
const cursor = new Vector3();
const raycaster = new Raycaster();
const movementPlane = new Plane(new Vector3(0, 0, 1), 0);
const smoothStep = (value: number) => value * value * (3 - 2 * value);
const fullTurn = Math.PI * 2;

export function MosquitoController({ pointer, reducedMotion }: MosquitoControllerProps) {
  const mosquitoes = useRef<Array<Group | null>>([]);
  const velocities = useRef(mosquitoSwarmPositions.map(() => new Vector2()));
  const flightPatterns = useMemo(() => mosquitoSwarmPositions.map(() => ({
    phaseX: Math.random() * fullTurn,
    phaseY: Math.random() * fullTurn,
    frequencyX: 0.55 + Math.random() * 0.9,
    frequencyY: 0.55 + Math.random() * 0.9,
    strengthX: 0.24 + Math.random() * 0.16,
    strengthY: 0.24 + Math.random() * 0.16,
  })), []);
  const depthVariations = useMemo(() => mosquitoSwarmPositions.map((_, index) => ({
    scale: 0.84 + ((index * 7) % 9) * 0.035,
    opacity: 0.72 + ((index * 5) % 8) * 0.035,
    z: -0.18 + ((index * 3) % 7) * 0.06,
  })), []);
  const time = useRef(0);
  const handledClick = useRef(0);
  const entranceElapsed = useRef(mosquitoSwarmPositions.map(() => 0));
  const entranceComplete = useRef(mosquitoSwarmPositions.map(() => reducedMotion));
  const clickRipple = useRef({ x: 0, y: 0, remaining: 0, maxDistance: 1 });
  const { camera, gl, size } = useThree();
  const perspectiveCamera = camera as PerspectiveCamera;
  const halfHeight = Math.tan((perspectiveCamera.fov * Math.PI) / 360) * camera.position.z;
  const halfWidth = halfHeight * (size.width / Math.max(size.height, 1));

  useFrame((_, frameDelta) => {
    const dt = Math.min(frameDelta, 0.05);
    time.current += dt;
    const rect = gl.domElement.getBoundingClientRect();
    const halfHeightNow = Math.tan((perspectiveCamera.fov * Math.PI) / 360) * camera.position.z;
    const halfWidthNow = halfHeightNow * (rect.width / Math.max(rect.height, 1));
    const clicked = pointer.current.hitSignal !== handledClick.current;
    if (pointer.current.active || clicked) {
      ndc.set(
        ((pointer.current.x - rect.left) / rect.width) * 2 - 1,
        -((pointer.current.y - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(ndc, camera);
      raycaster.ray.intersectPlane(movementPlane, cursor);
    }
    if (clicked) {
      handledClick.current = pointer.current.hitSignal;
      clickRipple.current.x = cursor.x;
      clickRipple.current.y = cursor.y;
      clickRipple.current.remaining = mosquitoInteraction.clickRippleSeconds;
      clickRipple.current.maxDistance = Math.max(...mosquitoSwarmPositions.map(([x, y]) =>
        Math.hypot(x * halfWidthNow * 0.82 - cursor.x, y * halfHeightNow * 0.82 - cursor.y),
      ));
    }

    const boundX = Math.max(0.2, halfWidthNow * 0.88 - mosquitoSwarmScale * 0.72);
    const boundY = Math.max(0.2, halfHeightNow * 0.88 - mosquitoSwarmScale * 0.72);
    const clickElapsed = mosquitoInteraction.clickRippleSeconds - clickRipple.current.remaining;

    mosquitoes.current.forEach((insect, index) => {
      if (!insect) return;
      const velocity = velocities.current[index];
      const normalizedHome = mosquitoSwarmPositions[index];
      if (!velocity || !normalizedHome) return;
      const homeX = normalizedHome[0] * halfWidthNow * 0.82;
      const homeY = normalizedHome[1] * halfHeightNow * 0.82;

      if (!entranceComplete.current[index]) {
        const elapsed = (entranceElapsed.current[index] ?? 0) + dt;
        entranceElapsed.current[index] = elapsed;
        const delay = index * 0.025;
        const progress = Math.max(0, Math.min(1, (elapsed - delay) / mosquitoInteraction.entranceSeconds));
        insect.scale.setScalar(mosquitoSwarmScale * (depthVariations[index]?.scale ?? 1) * smoothStep(progress));
        if (progress >= 1) entranceComplete.current[index] = true;
        return;
      }

      const awayX = insect.position.x - cursor.x;
      const awayY = insect.position.y - cursor.y;
      const cursorDistance = Math.hypot(awayX, awayY);
      let forceX = -(insect.position.x - homeX) * mosquitoInteraction.returnStrength;
      let forceY = -(insect.position.y - homeY) * mosquitoInteraction.returnStrength;
      const flight = flightPatterns[index];
      if (flight) {
        forceX += Math.sin(time.current * flight.frequencyX + flight.phaseX) * flight.strengthX;
        forceY += Math.cos(time.current * flight.frequencyY + flight.phaseY) * flight.strengthY;
      }

      for (let otherIndex = 0; otherIndex < mosquitoes.current.length; otherIndex += 1) {
        if (otherIndex === index || !entranceComplete.current[otherIndex]) continue;
        const other = mosquitoes.current[otherIndex];
        if (!other) continue;
        const separationX = insect.position.x - other.position.x;
        const separationY = insect.position.y - other.position.y;
        const separationDistance = Math.hypot(separationX, separationY);
        if (separationDistance > 0 && separationDistance < mosquitoInteraction.separationRadius) {
          const separationForce = (1 - separationDistance / mosquitoInteraction.separationRadius) * mosquitoInteraction.separationStrength;
          forceX += (separationX / separationDistance) * separationForce;
          forceY += (separationY / separationDistance) * separationForce;
        }
      }

      if (pointer.current.active && cursorDistance < mosquitoInteraction.repulsionRadius) {
        const influence = smoothStep(1 - cursorDistance / mosquitoInteraction.repulsionRadius);
        const inverseDistance = 1 / Math.max(cursorDistance, 0.04);
        forceX += awayX * inverseDistance * influence * mosquitoInteraction.repulsionStrength;
        forceY += awayY * inverseDistance * influence * mosquitoInteraction.repulsionStrength;
      }

      if (clickRipple.current.remaining > 0) {
        const rippleX = insect.position.x - clickRipple.current.x;
        const rippleY = insect.position.y - clickRipple.current.y;
        const rippleDistance = Math.hypot(rippleX, rippleY);
        const waveProgress = clickElapsed / mosquitoInteraction.clickRippleSeconds;
        const waveFront = 0.12 + waveProgress * Math.max(clickRipple.current.maxDistance - 0.12, 0.1);
        const waveStrength = Math.exp(-(((rippleDistance - waveFront) / mosquitoInteraction.clickRippleWidth) ** 2));
        const inverseDistance = 1 / Math.max(rippleDistance, 0.04);
        forceX += rippleX * inverseDistance * waveStrength * mosquitoInteraction.repulsionStrength * 3.2;
        forceY += rippleY * inverseDistance * waveStrength * mosquitoInteraction.repulsionStrength * 3.2;
      }

      const edgeDistance = Math.hypot(insect.position.x / boundX, insect.position.y / boundY);
      if (edgeDistance > 0.78) {
        const edgeStrength = (edgeDistance - 0.78) / 0.22;
        forceX -= (insect.position.x / boundX) * edgeStrength * mosquitoInteraction.returnStrength * 2;
        forceY -= (insect.position.y / boundY) * edgeStrength * mosquitoInteraction.returnStrength * 2;
      }

      velocity.x += forceX * dt;
      velocity.y += forceY * dt;
      velocity.multiplyScalar(Math.exp(-mosquitoInteraction.damping * dt));
      if (velocity.length() > mosquitoInteraction.maxSpeed) velocity.setLength(mosquitoInteraction.maxSpeed);

      insect.position.x += velocity.x * dt;
      insect.position.y += velocity.y * dt;
      const normalizedDistance = Math.hypot(insect.position.x / boundX, insect.position.y / boundY);
      if (normalizedDistance > 1) {
        insect.position.x /= normalizedDistance;
        insect.position.y /= normalizedDistance;
      }
    });

    if (clickRipple.current.remaining > 0) {
      clickRipple.current.remaining = Math.max(0, clickRipple.current.remaining - dt);
    }
  });

  return (
    <group>
      {mosquitoSwarmPositions.map(([x, y], index) => (
        <group
          key={index}
          ref={(group) => {
            mosquitoes.current[index] = group;
            const variation = depthVariations[index];
            group?.traverse((object) => {
              if (!(object instanceof Mesh)) return;
              const materials = Array.isArray(object.material) ? object.material : [object.material];
              materials.forEach((material) => {
                material.transparent = true;
                material.opacity = variation?.opacity ?? 1;
                material.depthWrite = false;
              });
            });
          }}
          position={[x * halfWidth * 0.82, y * halfHeight * 0.82, depthVariations[index]?.z ?? 0]}
          rotation={[0, 0, mosquitoSwarmOrientations[index % mosquitoSwarmOrientations.length] ?? 0]}
          scale={reducedMotion ? mosquitoSwarmScale * (depthVariations[index]?.scale ?? 1) : 0}
        >
          <MosquitoModel />
        </group>
      ))}
    </group>
  );
}
