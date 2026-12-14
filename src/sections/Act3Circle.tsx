import { useRef } from "react";
import styled from "styled-components";
import { setDock, setTone } from "../lib/chrome";
import { gsap, pinned } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { colors } from "../styles/tokens";
import { Pinned } from "./shared";

const Wipe = styled.div`
  position: absolute;
  inset: 0;
  background: ${colors.canvas};
  clip-path: circle(0% at 50% 94%);
`;

export function Act3Circle() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, one }) => {
    gsap.fromTo(
      one("wipe"),
      { clipPath: "circle(0% at 50% 94%)" },
      {
        clipPath: "circle(155% at 50% 94%)",
        ease: "power2.inOut",
        scrollTrigger: pinned(root, "80%", {
          onUpdate: (self) => {
            if (self.isActive) setTone(self.progress >= 0.48 ? "light" : "dark");
          },
          onToggle: (self) => {
            if (self.isActive) setDock("compact");
          },
        }),
      },
    );
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} aria-hidden>
      <Wipe data-gsap="wipe" />
    </Pinned>
  );
}
