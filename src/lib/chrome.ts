import { colors } from "../styles/tokens";
import { gsap } from "./gsap";

export type Tone = "light" | "dark";
export type DockMode = "hero" | "compact" | "final" | "hidden";

let tone: Tone = "light";
let dock: DockMode = "hero";
const listeners = new Set<(mode: DockMode) => void>();

export const setTone = (next: Tone) => {
  if (next === tone) return;
  tone = next;
  gsap.to(document.querySelectorAll("[data-tone]"), {
    color: next === "dark" ? colors.inkLight : colors.ink,
    duration: 0.5,
    ease: "editorial",
    overwrite: "auto",
  });
};

export const setDock = (next: DockMode) => {
  if (next === dock) return;
  dock = next;
  listeners.forEach((listener) => listener(next));
};

export const subscribeDock = (listener: (mode: DockMode) => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const chrome = (nextTone: Tone, nextDock: DockMode): ScrollTrigger.Vars => ({
  onToggle: (self) => {
    if (!self.isActive) return;
    setTone(nextTone);
    setDock(nextDock);
  },
});
