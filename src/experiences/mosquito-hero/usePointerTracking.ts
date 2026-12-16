import { useEffect, useRef } from "react";

export type PointerSnapshot = {
  x: number;
  y: number;
  active: boolean;
  hitSignal: number;
};

/** Tracks input without placing a full-area DOM overlay over copy, links, or scrolling. */
export function usePointerTracking(target: { current: HTMLDivElement | null }) {
  const pointer = useRef<PointerSnapshot>({ x: 0, y: 0, active: false, hitSignal: 0 });

  useEffect(() => {
    const element = target.current;
    if (!element) return;
    const isUsableArtPoint = (x: number, y: number) => {
      const rect = element.getBoundingClientRect();
      if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) return false;
      const under = document.elementFromPoint(x, y);
      return !under?.closest(".hero-copy, .hero-foot, header, a, button, input, textarea, select");
    };
    const onMove = (event: PointerEvent) => {
      const current = pointer.current;
      current.x = event.clientX;
      current.y = event.clientY;
      current.active = isUsableArtPoint(event.clientX, event.clientY) && event.pointerType !== "touch";
    };
    const onClick = (event: MouseEvent) => {
      pointer.current.x = event.clientX;
      pointer.current.y = event.clientY;
      if (isUsableArtPoint(event.clientX, event.clientY)) pointer.current.hitSignal += 1;
    };
    const onUp = () => { pointer.current.active = false; };
    const onScroll = () => {
      pointer.current.active = pointer.current.active && isUsableArtPoint(pointer.current.x, pointer.current.y);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [target]);

  return pointer;
}
