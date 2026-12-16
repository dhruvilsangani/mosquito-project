import { Canvas } from "@react-three/fiber";
import { mosquitoScene } from "./mosquitoConfig";
import { MosquitoFallback } from "./MosquitoFallback";
import { MosquitoModel } from "../../three/models/mosquito/MosquitoModel";

type MosquitoSceneProps = {
  active: boolean;
};

export default function MosquitoScene({ active }: MosquitoSceneProps) {
  return (
    <Canvas
      className="mosquito-canvas"
      aria-hidden="true"
      dpr={[1, mosquitoScene.maxDpr]}
      camera={{ position: [0, 0, mosquitoScene.cameraZ], fov: mosquitoScene.cameraFov, near: 0.1, far: 20 }}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={<MosquitoFallback />}
    >
      <ambientLight intensity={0.8} color="#d9dfc9" />
      <directionalLight position={[2.5, 3.5, 4]} intensity={2.15} color="#f8f6f0" />
      <directionalLight position={[-2, 0.4, -2.5]} intensity={1.3} color="#a6b477" />
      <pointLight position={[0.8, 1.5, 2.4]} intensity={0.65} distance={5} color="#d8f344" />
      <MosquitoModel />
    </Canvas>
  );
}
