import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "../lib/gsap";
import { media } from "../styles/tokens";

export function useTilt(ref: RefObject<HTMLElement | null>, strength = 1) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(media.hover, () => {
      const area = el.closest("section") ?? document.body;
      gsap.set(el, { transformPerspective: 1400, transformStyle: "preserve-3d", force3D: true });
      const vars = { duration: 0.9, ease: "power3.out" };
      const rx = gsap.quickTo(el, "rotationX", vars);
      const ry = gsap.quickTo(el, "rotationY", vars);
      const x = gsap.quickTo(el, "x", vars);
      const y = gsap.quickTo(el, "y", vars);
      const move = (event: PointerEvent) => {
        const box = area.getBoundingClientRect();
        const nx = (event.clientX - box.left) / box.width - 0.5;
        const ny = (event.clientY - box.top) / box.height - 0.5;
        ry(nx * 12 * strength);
        rx(-ny * 9 * strength);
        x(nx * 18 * strength);
        y(ny * 14 * strength);
      };
      const leave = () => {
        rx(0);
        ry(0);
        x(0);
        y(0);
      };
      area.addEventListener("pointermove", move as EventListener);
      area.addEventListener("pointerleave", leave);
      return () => {
        area.removeEventListener("pointermove", move as EventListener);
        area.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  }, [ref, strength]);
}
