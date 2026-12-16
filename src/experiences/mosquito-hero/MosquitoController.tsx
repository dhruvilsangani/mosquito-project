import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { Group, PerspectiveCamera, Plane, Raycaster, Vector2, Vector3 } from "three";
import { MosquitoModel } from "../../three/models/mosquito/MosquitoModel";
import { mosquitoInteraction, mosquitoSwarmOrientations, mosquitoSwarmPositions, mosquitoSwarmScale } from "./mosquitoConfig";
import type { PointerSnapshot } from "./usePointerTracking";

type MosquitoControllerProps = {
  pointer: { current: PointerSnapshot };
  reducedMotion: boolean;
};

const ndc = new Vector2();
const cursor = new Vector3();
const screen = new Vector3();
const raycaster = new Raycaster();
const movementPlane = new Plane(new Vector3(0, 0, 1), 0);
const smoothStep = (value: number) => value * value * (3 - 2 * value);

export function MosquitoController({ pointer, reducedMotion }: MosquitoControllerProps) {
  const mosquitoes = useRef<Array<Group | null>>([]);
  const velocities = useRef(mosquitoSwarmPositions.map(() => new Vector2()));
  const handledClick = useRef(0);
  const entranceElapsed = useRef(mosquitoSwarmPositions.map(() => 0));
  const entranceComplete = useRef(mosquitoSwarmPositions.map(() => reducedMotion));
  const disappearRemaining = useRef(mosquitoSwarmPositions.map(() => 0));
  const respawnRemaining = useRef(mosquitoSwarmPositions.map(() => 0));
  const reappearRemaining = useRef(mosquitoSwarmPositions.map(() => 0));
  const { camera, gl } = useThree();

  useFrame((_, frameDelta) => {
    const dt = Math.min(frameDelta, 0.05);
    const rect = gl.domElement.getBoundingClientRect();
    const perspectiveCamera = camera as PerspectiveCamera;
    const halfHeight = Math.tan((perspectiveCamera.fov * Math.PI) / 360) * camera.position.z;
    const halfWidth = halfHeight * (rect.width / Math.max(rect.height, 1));
    const worldPerPixelX = (halfWidth * 2) / Math.max(rect.width, 1);
    const worldPerPixelY = (halfHeight * 2) / Math.max(rect.height, 1);
    const boundRadius = Math.max(0.2, Math.min(halfWidth, halfHeight) * 0.84 - mosquitoSwarmScale * 0.72);

    if (pointer.current.active) {
      ndc.set(
        ((pointer.current.x - rect.left) / rect.width) * 2 - 1,
        -((pointer.current.y - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(ndc, camera);
      raycaster.ray.intersectPlane(movementPlane, cursor);
    }

    let closestIndex = -1;
    let closestHit = Number.POSITIVE_INFINITY;
    if (pointer.current.hitSignal !== handledClick.current) {
      handledClick.current = pointer.current.hitSignal;
      mosquitoes.current.forEach((insect, index) => {
        if (!insect?.visible || !entranceComplete.current[index] || (disappearRemaining.current[index] ?? 0) > 0) return;
        insect.getWorldPosition(screen).project(camera);
        const x = rect.left + (screen.x + 1) * rect.width / 2;
        const y = rect.top + (1 - screen.y) * rect.height / 2;
        const hitX = mosquitoSwarmScale * 0.87 * 0.72 / worldPerPixelX + mosquitoInteraction.hitPaddingPx;
        const hitY = mosquitoSwarmScale * 0.6 * 0.72 / worldPerPixelY + mosquitoInteraction.hitPaddingPx;
        const hitDistance = Math.hypot((pointer.current.x - x) / hitX, (pointer.current.y - y) / hitY);
        if (hitDistance <= 1 && hitDistance < closestHit) {
          closestIndex = index;
          closestHit = hitDistance;
        }
      });
      if (closestIndex >= 0) {
        disappearRemaining.current[closestIndex] = mosquitoInteraction.disappearSeconds;
        velocities.current[closestIndex]?.set(0, 0);
      }
    }

    let nearestIndex = -1;
    let nearestDistance = mosquitoInteraction.repulsionRadius;
    if (pointer.current.active) {
      mosquitoes.current.forEach((insect, index) => {
        if (!insect?.visible || !entranceComplete.current[index]) return;
        const distance = Math.hypot(insect.position.x - cursor.x, insect.position.y - cursor.y);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
    }

    mosquitoes.current.forEach((insect, index) => {
      if (!insect) return;
      const velocity = velocities.current[index];
      if (!velocity) return;
      const home = mosquitoSwarmPositions[index];
      if (!home) return;

      if (!entranceComplete.current[index]) {
        const elapsed = (entranceElapsed.current[index] ?? 0) + dt;
        entranceElapsed.current[index] = elapsed;
        const entranceDelay = index * 0.025;
        const progress = Math.max(0, Math.min(1, (elapsed - entranceDelay) / mosquitoInteraction.reappearSeconds));
        insect.scale.setScalar(mosquitoSwarmScale * smoothStep(progress));
        if (progress >= 1) entranceComplete.current[index] = true;
        return;
      }

      if (!insect.visible) {
        respawnRemaining.current[index] = (respawnRemaining.current[index] ?? 0) - dt;
        if ((respawnRemaining.current[index] ?? 0) <= 0) {
          insect.position.set(home[0], home[1], 0);
          velocity.set(0, 0);
          insect.scale.setScalar(0);
          insect.visible = true;
          reappearRemaining.current[index] = mosquitoInteraction.reappearSeconds;
        }
        return;
      }

      if ((disappearRemaining.current[index] ?? 0) > 0) {
        const remaining = disappearRemaining.current[index] ?? 0;
        const progress = 1 - remaining / mosquitoInteraction.disappearSeconds;
        insect.scale.setScalar(mosquitoSwarmScale * (1 - smoothStep(progress)));
        disappearRemaining.current[index] = remaining - dt;
        if (disappearRemaining.current[index] <= 0) {
          insect.scale.setScalar(0);
          insect.visible = false;
          respawnRemaining.current[index] = mosquitoInteraction.respawnSeconds;
        }
        return;
      }

      if ((reappearRemaining.current[index] ?? 0) > 0) {
        const remaining = reappearRemaining.current[index] ?? 0;
        const progress = 1 - remaining / mosquitoInteraction.reappearSeconds;
        insect.scale.setScalar(mosquitoSwarmScale * smoothStep(progress));
        reappearRemaining.current[index] = remaining - dt;
        if (reappearRemaining.current[index] <= 0) insect.scale.setScalar(mosquitoSwarmScale);
        return;
      }

      const offsetX = insect.position.x - home[0];
      const offsetY = insect.position.y - home[1];
      let forceX = -offsetX * mosquitoInteraction.returnStrength;
      let forceY = -offsetY * mosquitoInteraction.returnStrength;

      if (index === nearestIndex) {
        const awayX = insect.position.x - cursor.x;
        const awayY = insect.position.y - cursor.y;
        const distance = Math.hypot(awayX, awayY);
        const strength = 1 - distance / mosquitoInteraction.repulsionRadius;
        const inverseDistance = 1 / Math.max(distance, 0.04);
        forceX += awayX * inverseDistance * strength * mosquitoInteraction.repulsionStrength;
        forceY += awayY * inverseDistance * strength * mosquitoInteraction.repulsionStrength;
      }

      const radius = Math.hypot(insect.position.x, insect.position.y);
      const edgeStart = boundRadius * 0.78;
      if (radius > edgeStart) {
        const edgeStrength = (radius - edgeStart) / Math.max(boundRadius - edgeStart, 0.01);
        forceX -= (insect.position.x / Math.max(radius, 0.01)) * edgeStrength * mosquitoInteraction.returnStrength * 3;
        forceY -= (insect.position.y / Math.max(radius, 0.01)) * edgeStrength * mosquitoInteraction.returnStrength * 3;
      }

      velocity.x += forceX * dt;
      velocity.y += forceY * dt;
      velocity.multiplyScalar(Math.exp(-mosquitoInteraction.damping * dt));
      if (velocity.length() > mosquitoInteraction.maxSpeed) velocity.setLength(mosquitoInteraction.maxSpeed);

      insect.position.x += velocity.x * dt;
      insect.position.y += velocity.y * dt;
      const distanceFromCenter = Math.hypot(insect.position.x, insect.position.y);
      if (distanceFromCenter > boundRadius) {
        insect.position.x *= boundRadius / distanceFromCenter;
        insect.position.y *= boundRadius / distanceFromCenter;
      }

    });
  });

  return (
    <group>
      {mosquitoSwarmPositions.map((position, index) => (
        <group
          key={index}
          ref={(group) => { mosquitoes.current[index] = group; }}
          position={[position[0], position[1], 0]}
          rotation={[0, 0, mosquitoSwarmOrientations[index] ?? 0]}
          scale={reducedMotion ? mosquitoSwarmScale : 0}
        >
          <MosquitoModel />
        </group>
      ))}
    </group>
  );
}
