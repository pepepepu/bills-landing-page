import { gsap } from "./gsap";

export function watchSurface(header: HTMLElement) {
  let current = "";
  const probe = () => {
    const hit = document
      .elementsFromPoint(window.innerWidth / 2, header.offsetHeight / 2)
      .find((el) => !header.contains(el));
    const solid = Boolean(hit?.closest("[data-solid-header]"));
    const tone = solid ? "light" : (hit?.closest<HTMLElement>("[data-surface]")?.dataset.surface ?? "light");
    const next = `${tone}:${solid}`;
    if (next === current) return;
    current = next;
    header.dataset.tone = tone;
    header.dataset.solid = String(solid);
  };
  gsap.ticker.add(probe);
  probe();
  return () => gsap.ticker.remove(probe);
}
