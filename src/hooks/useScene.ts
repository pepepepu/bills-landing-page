import { useLayoutEffect, useRef, type RefObject } from "react";
import { gsap } from "../lib/gsap";
import { media } from "../styles/tokens";

export type Scene = {
  root: HTMLElement;
  q: (key: string) => HTMLElement[];
  one: (key: string) => HTMLElement;
  isDesktop: boolean;
  isPhone: boolean;
  reduced: boolean;
  m: number;
};

export function useScene(ref: RefObject<HTMLElement | null>, build: (scene: Scene) => void) {
  const buildRef = useRef(build);
  buildRef.current = build;

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add(
      { isDesktop: media.desktop, isMobile: media.mobile, isPhone: media.phone, reduced: media.reduced },
      (ctx) => {
        const { isDesktop = false, isPhone = false, reduced = false } = ctx.conditions ?? {};
        const q = (key: string) =>
          Array.from(root.querySelectorAll<HTMLElement>(`[data-gsap="${key}"]`));
        buildRef.current({
          root,
          q,
          one: (key) => q(key)[0],
          isDesktop,
          isPhone,
          reduced,
          m: reduced || isPhone ? 0 : 1,
        });
      },
    );
    return () => mm.revert();
  }, [ref]);
}
