import { useRef } from "react";
import styled from "styled-components";
import { chrome } from "../lib/chrome";
import { end, gsap, pinned, words } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { category, colors } from "../styles/tokens";
import { Center, Display, Pinned } from "./shared";

const layers = [
  { bg: category.seller, x: -0.27, y: -0.16, z: -220, rx: 16, ry: 26, rz: -12, s: 1.5, d: 3.6 },
  { bg: colors.accent, x: 0.28, y: -0.22, z: -120, rx: -12, ry: -24, rz: 13, s: 1.15, d: 2.8 },
  { bg: colors.canvas, x: 0.12, y: 0.3, z: -40, rx: 18, ry: -12, rz: -6, s: 1.05, d: 2.2 },
];

const Layer = styled.span`
  width: clamp(260px, 32vw, 460px);
  height: calc(clamp(3.4rem, 6vw, 5.4rem) * 3);
  border-radius: 24px;
`;

const Title = styled(Display)`
  z-index: 4;
  padding: 0 24px;
`;

export function Act7Climax() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, m, isDesktop }) => {
    const planes = q("layer");
    const title = words(one("final-title"));
    const spread = isDesktop ? 1 : 0.55;

    gsap.set(planes, { transformPerspective: 1400, transformStyle: "preserve-3d", force3D: true });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinned(root, "80%", chrome("dark", "final")),
    });

    tl.addLabel("expand", 0).fromTo(planes, { scale: 0.92 }, { scale: 1.08, duration: 1.2, ease: "editorial" }, "expand");
    planes.forEach((plane, i) => {
      const l = layers[i];
      tl.to(
        plane,
        {
          x: () => l.x * window.innerWidth * spread,
          y: () => l.y * window.innerHeight,
          z: l.z * m,
          rotateX: l.rx * m,
          rotateY: l.ry * m,
          rotateZ: l.rz * m,
          scale: l.s * (isDesktop ? 1 : 0.7),
          duration: l.d,
          ease: "editorial",
        },
        "expand+=1",
      );
    });
    tl.addLabel("reveal", 2.6).from(
      title,
      { yPercent: 115, rotateZ: 2 * m, opacity: 0, duration: 1.6, stagger: 0.12, ease: "editorial" },
      "reveal",
    );
    end(tl);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark}>
      <Center>
        {layers.map((l, i) => (
          <Layer key={l.bg} data-gsap="layer" style={{ background: l.bg, zIndex: 3 - i }} />
        ))}
        <Title data-gsap="final-title">
          sua casa em dia<span style={{ color: colors.accent }}>.</span>
        </Title>
      </Center>
    </Pinned>
  );
}
