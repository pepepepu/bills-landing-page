import { useRef } from "react";
import styled from "styled-components";
import { WebAppFrame } from "../components/WebAppFrame";
import type { ScreenKey } from "../config/screens";
import { gsap, pinned, words } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, colors } from "../styles/tokens";
import { Center, Display, Dot, Pinned } from "./shared";

const orbit: { screen: ScreenKey; theme: "light" | "dark"; x: number; y: number; z: number; rx: number; ry: number; rz: number }[] = [
  { screen: "web-entradas-light", theme: "light", x: -0.33, y: -0.25, z: -40, rx: 10, ry: 20, rz: -6 },
  { screen: "web-agenda-light", theme: "light", x: 0.33, y: -0.26, z: -80, rx: 8, ry: -20, rz: 5 },
  { screen: "web-calculadora-light", theme: "light", x: -0.32, y: 0.27, z: -20, rx: -10, ry: 18, rz: 4 },
  { screen: "web-receber-dark", theme: "dark", x: 0.33, y: 0.27, z: -60, rx: -8, ry: -18, rz: -5 },
];

const Hub = styled.div`
  width: min(64vw, 920px);
  z-index: 2;

  ${bp.mobile} {
    width: 88vw;
  }
`;

const Satellite = styled.div`
  width: clamp(200px, 24vw, 380px);
  z-index: 1;

  ${bp.mobile} {
    width: 42vw;
  }
`;

const Message = styled.div`
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 34rem;
  padding: 0 24px;

  p {
    font-size: clamp(1rem, 1.5vw, 1.3rem);
    color: ${colors.inkLightSoft};
    text-align: center;
  }
`;

export function Act5Fan() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, isDesktop, m }) => {
    const hub = one("hub");
    const satellites = q("satellite");
    const subtitle = words(one("auto-sub"));
    const spreadX = isDesktop ? 1 : 0.62;
    const spreadY = isDesktop ? 1 : 1.2;

    gsap.set([hub, ...satellites], { transformPerspective: 1400, transformStyle: "preserve-3d", force3D: true });
    gsap.set(satellites, { opacity: 0, scale: 0.5 });

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "150%") });

    tl.fromTo(hub, { rotateX: 16 * m, scale: 0.9, y: 40 }, { rotateX: 0, scale: 1, y: 0, duration: 1.6, ease: "editorial" }, 0)
      .to(hub, { scale: 0.5, z: -320 * m, rotateX: -10 * m, opacity: 0, duration: 1.6, ease: "power2.in" }, 1.8);
    satellites.forEach((el, i) => {
      const p = orbit[i];
      tl.to(
        el,
        {
          x: () => p.x * window.innerWidth * spreadX,
          y: () => p.y * window.innerHeight * spreadY,
          z: p.z * m,
          rotateX: p.rx * m,
          rotateY: p.ry * m,
          rotateZ: p.rz * m,
          scale: 1,
          opacity: 1,
          duration: 2,
          ease: "editorial",
        },
        2 + i * 0.12,
      );
    });
    tl.fromTo(one("auto-title"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6, ease: "editorial" }, 2.6).from(
      subtitle,
      { yPercent: 115, opacity: 0, duration: 0.9, stagger: 0.05, ease: "editorial" },
      3.3,
    );
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} data-surface="dark">
      <Center>
        {orbit.map((p) => (
          <Satellite key={p.screen} data-gsap="satellite">
            <WebAppFrame screen={p.screen} theme={p.theme} />
          </Satellite>
        ))}
        <Hub data-gsap="hub">
          <WebAppFrame screen="web-home-dark" theme="dark" />
        </Hub>
        <Message>
          <Display data-gsap="auto-title">
            Tudo automático<Dot>.</Dot>
          </Display>
          <p data-gsap="auto-sub">Sem fórmulas quebradas. Sem cobrar ninguém no papel.</p>
        </Message>
      </Center>
    </Pinned>
  );
}
