import { Component, Suspense, lazy, useEffect, useRef, useState, type ErrorInfo, type ReactNode, type RefObject } from "react";
import { usePointerTracking } from "./usePointerTracking";

const MosquitoScene = lazy(() => import("./MosquitoScene"));

type SceneErrorBoundaryProps = {
  children: ReactNode;
};

type SceneErrorBoundaryState = {
  failed: boolean;
};

class SceneErrorBoundary extends Component<SceneErrorBoundaryProps, SceneErrorBoundaryState> {
  state: SceneErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep the rest of the landing page usable if the scene fails.
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

function useSceneActive(target: RefObject<HTMLDivElement | null>) {
  const [intersecting, setIntersecting] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === "undefined" || document.visibilityState === "visible",
  );

  useEffect(() => {
    const element = target.current;
    if (!element) return;

    const handleVisibility = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", handleVisibility);

    if (!("IntersectionObserver" in window)) {
      return () => document.removeEventListener("visibilitychange", handleVisibility);
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIntersecting(Boolean(entry?.isIntersecting));
    }, { rootMargin: "80px" });
    observer.observe(element);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [target]);

  return intersecting && tabVisible;
}

export function MosquitoHero() {
  const artRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const active = useSceneActive(artRef);
  const pointer = usePointerTracking(artRef);

  return (
    <div className="hero-art" ref={artRef} role="group" aria-label="Interactive animated mosquito specimen">
      <div className="orbit orbit-one" aria-hidden="true" />
      <div className="orbit orbit-two" aria-hidden="true" />
      <div className="mosquito-scene" aria-hidden="true">
        <SceneErrorBoundary>
          <Suspense fallback={null}>
            <MosquitoScene active={active && !reducedMotion} pointer={pointer} reducedMotion={reducedMotion} />
          </Suspense>
        </SceneErrorBoundary>
      </div>
      <span className="art-note note-top">COMMON. ANNOYING. WORTH UNDERSTANDING.</span>
    </div>
  );
}
