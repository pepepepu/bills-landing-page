import { gsap } from "./gsap";

export function watchSurface(header: HTMLElement) {
  let current = "";
  const probe = () => {
    const hit = document
      .elementsFromPoint(window.innerWidth / 2, header.offsetHeight / 2)
      .find((el) => !header.contains(el));
    const tone = hit?.closest<HTMLElement>("[data-surface]")?.dataset.surface ?? "light";
    if (tone === current) return;
    current = tone;
    header.dataset.tone = tone;
  };
  gsap.ticker.add(probe);
  probe();
  return () => gsap.ticker.remove(probe);
}
