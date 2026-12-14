import type { MouseEvent } from "react";
import { media } from "../styles/tokens";

export const smoothTo = (target: string) => (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();
  const el = target === "#top" ? null : document.querySelector(target);
  const top = el ? el.getBoundingClientRect().top + window.scrollY - 72 : 0;
  const instant = window.matchMedia(media.reduced).matches;
  window.scrollTo({ top: Math.max(top, 0), behavior: instant ? "auto" : "smooth" });
};
