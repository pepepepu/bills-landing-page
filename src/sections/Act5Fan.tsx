import { useRef } from "react";
import styled from "styled-components";
import { IPhone16Mockup } from "../components/IPhone16Mockup";
import { PhoneShot } from "../components/PhoneScreen";
import type { ScreenKey } from "../config/screens";
import { depth, gsap, pinned, words } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, colors, fonts } from "../styles/tokens";
import { Center, Dot, Pinned } from "./shared";

type Orbit = { screen: ScreenKey; theme: "light" | "dark"; desk: [number, number]; mob: [number, number]; phone: [number, number]; z: number; rx: number; ry: number; rz: number };

const orbit: Orbit[] = [
  { screen: "mobile-entradas-light", theme: "light", desk: [-0.4, -0.06], mob: [-0.27, -0.27], phone: [-0.2, -0.27], z: -40, rx: 6, ry: 22, rz: -6 },
  { screen: "mobile-cartoes-light", theme: "light", desk: [-0.28, 0.1], mob: [0.27, -0.27], phone: [0.2, -0.27], z: -100, rx: -6, ry: 16, rz: 4 },
  { screen: "mobile-compras-dark", theme: "dark", desk: [0.28, -0.08], mob: [-0.27, 0.27], phone: [-0.2, 0.27], z: -100, rx: 6, ry: -16, rz: -4 },
  { screen: "mobile-receber-dark", theme: "dark", desk: [0.4, 0.08], mob: [0.27, 0.27], phone: [0.2, 0.27], z: -40, rx: -6, ry: -22, rz: 6 },
];

const Phone = styled.div`
  z-index: 1;
  --phone-w: min(150px, 12vw, 17svh);

  ${bp.mobile} {
    --phone-w: 22vw;
  }

  ${bp.phone} {
    --phone-w: min(25vw, 11.5svh);
  }
`;

const Hub = styled(Phone)`
  z-index: 2;
  --phone-w: min(260px, 26svh);

  ${bp.mobile} {
    --phone-w: 46vw;
  }

  ${bp.phone} {
    --phone-w: min(58vw, 28svh);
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

  h2 {
    font-family: ${fonts.serif};
    font-size: clamp(2.6rem, 6.4vw, 6.4rem);
    line-height: 1;
    letter-spacing: -0.02em;
    text-align: center;
    color: ${colors.inkLight};
  }

  ${bp.phone} {
    gap: 12px;

    h2 {
      font-size: clamp(2.6rem, 12vw, 3.4rem);
      line-height: 1.06;
    }
  }

  p {
    font-size: clamp(1rem, 1.5vw, 1.3rem);
    color: ${colors.inkLightSoft};
    text-align: center;
  }
`;

export function Act5Fan() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, isDesktop, isPhone, m }) => {
    const hub = one("hub");
    const phones = q("orbit");
    const subtitle = words(one("auto-sub"));

    depth([hub, ...phones], !isPhone);
    gsap.set(phones, { opacity: 0, scale: 0.6 });

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "150%") });

    tl.fromTo(hub, { rotateX: 14 * m, scale: 0.92, y: 40 }, { rotateX: 0, scale: 1, y: 0, duration: 1.4, ease: "editorial" }, 0)
      .to(hub, { scale: 0.55, z: -320 * m, rotateY: 20 * m, opacity: 0, duration: 1.4, ease: "power2.in" }, 1.6);
    phones.forEach((el, i) => {
      const p = orbit[i];
      const [x, y] = isDesktop ? p.desk : isPhone ? p.phone : p.mob;
      tl.to(
        el,
        {
          x: () => x * window.innerWidth,
          y: () => y * window.innerHeight,
          z: p.z * m,
          rotateX: p.rx * m,
          rotateY: p.ry * m,
          rotateZ: p.rz * m,
          scale: 1,
          opacity: 1,
          duration: 1.8,
          ease: "editorial",
        },
        1.8 + i * 0.1,
      );
    });
    tl.fromTo(one("auto-title"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4, ease: "editorial" }, 2.3).from(
      subtitle,
      { yPercent: 115, autoAlpha: 0, duration: 0.8, stagger: 0.05, ease: "editorial" },
      2.9,
    );
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} data-surface="dark">
      <Center>
        {orbit.map((p) => (
          <Phone key={p.screen} data-gsap="orbit">
            <IPhone16Mockup theme={p.theme} onDark width="var(--phone-w)">
              <PhoneShot screen={p.screen} />
            </IPhone16Mockup>
          </Phone>
        ))}
        <Hub data-gsap="hub">
          <IPhone16Mockup theme="dark" onDark width="var(--phone-w)">
            <PhoneShot screen="mobile-home-dark" />
          </IPhone16Mockup>
        </Hub>
        <Message>
          <h2 data-gsap="auto-title">
            Tudo automático<Dot>.</Dot>
          </h2>
          <p data-gsap="auto-sub">Sem fórmulas quebradas. Sem cobrar ninguém no papel.</p>
        </Message>
      </Center>
    </Pinned>
  );
}
