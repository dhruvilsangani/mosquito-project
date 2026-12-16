import { Canvas } from "@react-three/fiber";
import { mosquitoScene } from "./mosquitoConfig";
import type { PointerSnapshot } from "./usePointerTracking";
import { MosquitoController } from "./MosquitoController";

type MosquitoSceneProps = {
  active: boolean;
  pointer: { current: PointerSnapshot };
  reducedMotion: boolean;
};

export default function MosquitoScene({ active, pointer, reducedMotion }: MosquitoSceneProps) {
  return (
    <Canvas
      className="mosquito-canvas"
      aria-hidden="true"
      dpr={[1, mosquitoScene.maxDpr]}
      camera={{ position: [0, 0, mosquitoScene.cameraZ], fov: mosquitoScene.cameraFov, near: 0.1, far: 20 }}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={null}
      onCreated={({ gl, scene, camera }) => {
        if (reducedMotion) gl.render(scene, camera);
      }}
    >
      <ambientLight intensity={0.8} color="#d9dfc9" />
      <directionalLight position={[2.5, 3.5, 4]} intensity={2.15} color="#f8f6f0" />
      <directionalLight position={[-2, 0.4, -2.5]} intensity={1.3} color="#a6b477" />
      <pointLight position={[0.8, 1.5, 2.4]} intensity={0.65} distance={5} color="#d8f344" />
      <MosquitoController pointer={pointer} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
