import { Component, Suspense, lazy, useEffect, useRef, useState, type ErrorInfo, type ReactNode, type RefObject } from "react";
import { MosquitoFallback } from "./MosquitoFallback";

const MosquitoScene = lazy(() => import("./MosquitoScene"));

type SceneErrorBoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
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
    // Keep the static illustration visible if the WebGL scene cannot initialize.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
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

  return (
    <div className="hero-art" ref={artRef} role="img" aria-label="An animated scientific specimen of a mosquito">
      <div className="orbit orbit-one" aria-hidden="true" />
      <div className="orbit orbit-two" aria-hidden="true" />
      <div className="mosquito-scene" aria-hidden="true">
        {reducedMotion ? <MosquitoFallback /> : (
          <SceneErrorBoundary fallback={<MosquitoFallback />}>
            <Suspense fallback={<MosquitoFallback />}>
              <MosquitoScene active={active} />
            </Suspense>
          </SceneErrorBoundary>
        )}
      </div>
      <span className="art-note note-top">COMMON. ANNOYING. WORTH UNDERSTANDING.</span>
      <span className="art-note note-bottom">FIG. 01 — THE UNINVITED GUEST</span>
    </div>
  );
}
