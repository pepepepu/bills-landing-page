import { useRef } from "react";
import styled from "styled-components";
import { InstallmentsCard, ReceivableCard, SplitCard, SummaryCard, VoucherCard } from "../components/GridCards";
import { WebAppFrame } from "../components/WebAppFrame";
import { counter, gsap, money, pinned, words } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, colors, fonts } from "../styles/tokens";
import { Dot, Pinned } from "./shared";

const Plane = styled.div`
  --gap: 6vw;
  position: absolute;
  top: 0;
  left: calc(-100vw - var(--gap));
  display: grid;
  grid-template-columns: repeat(3, 100vw);
  grid-template-rows: repeat(2, 100svh);
  gap: var(--gap);
  transform-origin: calc(150vw + var(--gap)) 50svh;
  transform-style: preserve-3d;
  will-change: transform;
`;

const Hero = styled.div`
  grid-area: 1 / 2;
  position: relative;
  container-type: size;
  background: ${colors.canvas};
  color: ${colors.ink};
`;

const HeroCopy = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  padding: 0 8vw;
  text-align: center;
`;

const Title = styled.h1`
  max-width: 13ch;
  font-family: ${fonts.serif};
  font-size: clamp(3.1rem, 8.4vw, 8.6rem);
  line-height: 1;
  letter-spacing: -0.02em;

  ${bp.mobile} {
    font-size: clamp(2.7rem, 13vw, 4rem);
  }
`;

const Sub = styled.p`
  max-width: 46ch;
  font-size: clamp(1.02rem, 1.4vw, 1.28rem);
  line-height: 1.55;
  color: ${colors.inkSoft};
`;

const Shot = styled.div`
  position: absolute;
  inset: 4cqh 4cqw;
`;

const Summary = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2cqh;
  text-align: center;

  span {
    font-size: max(15px, 2.6cqw);
    font-weight: 600;
    color: ${colors.inkSoft};
  }

  strong {
    font-family: ${fonts.serif};
    font-weight: 400;
    font-size: 13cqw;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }

  small {
    font-size: max(14px, 2.2cqw);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: ${colors.inkSoft};
  }
`;

export function Act1Hero() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, isDesktop, m }) => {
    const plane = one("plane");
    const hero = one("hero");
    const cards = q("grid-card");
    const scale = isDesktop ? 0.44 : 0.72;
    const titleWords = words(one("hero-title"));
    const subWords = words(one("hero-sub"));

    gsap
      .timeline({ delay: 0.15 })
      .from(titleWords, { yPercent: 115, rotateZ: 2 * m, opacity: 0, duration: 1.15, stagger: 0.07, ease: "editorial" })
      .from(subWords, { yPercent: 115, opacity: 0, duration: 0.9, stagger: 0.012, ease: "editorial" }, "-=0.8");

    gsap.set(plane, { transformPerspective: 1400, transformStyle: "preserve-3d", force3D: true });
    gsap.set(hero, { clipPath: "inset(0% round 0px)" });
    gsap.set(cards, { opacity: 0, z: -180, scale: 0.85 });
    gsap.set(one("hero-summary"), { opacity: 0 });
    gsap.set(one("hero-copy"), { clipPath: "inset(-20% -5% -20% -5%)" });

    const lift = () => -(window.innerHeight * 0.5 + window.innerWidth * 0.03) * scale;

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "100%") });

    tl.addLabel("shrink", 0)
      .to(plane, { scale, rotateZ: -6 * m, rotateX: 8 * m, y: lift, duration: 4, ease: "glide" }, "shrink")
      .to(hero, { clipPath: `inset(0% round ${Math.round(28 / scale)}px)`, duration: 3, ease: "glide" }, "shrink")
      .to(one("hero-copy"), { yPercent: -18, rotateZ: -1 * m, clipPath: "inset(-20% -5% 120% -5%)", duration: 1.4 }, "shrink+=0.1")
      .to(one("hero-summary"), { opacity: 1, duration: 1.2 }, "shrink+=1.3");
    counter(tl, q("hero-rest")[0], 0, 978.59, "shrink+=1.3", 2.2);

    tl.addLabel("gridReveal", 3.4)
      .to(cards, { opacity: 1, z: 0, scale: 1, duration: 1.8, ease: "editorial", stagger: { from: "center", amount: 0.25 } }, "gridReveal")
      .fromTo(q("split-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, stagger: 0.15, ease: "editorial" }, "gridReveal+=0.5")
      .fromTo(q("voucher-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, stagger: 0.2, ease: "editorial" }, "gridReveal+=0.6")
      .fromTo(q("grid-parcel"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "editorial" }, "gridReveal+=0.6");
    counter(tl, one("parcel-count"), 0, 3, "gridReveal+=0.6", 1.4, (v) => `${Math.round(v)}/10`);
    counter(tl, one("summary-in"), 0, 6240, "gridReveal+=0.5", 1.4, money);
    counter(tl, one("summary-out"), 0, 5261.41, "gridReveal+=0.5", 1.4, money);

    tl.addLabel("exit", 5.4).to(
      plane,
      {
        y: () => lift() - window.innerHeight * 0.3,
        x: () => -window.innerWidth * 0.05,
        rotateZ: -8 * m,
        duration: 1.6,
        ease: "power1.in",
      },
      "exit",
    );
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} aria-label="Bills" data-surface="dark">
      <Plane data-gsap="plane">
        <SplitCard area="1 / 1" />
        <Hero data-gsap="hero" data-surface="light">
          <HeroCopy data-gsap="hero-copy">
            <Title data-gsap="hero-title">
              As contas? Deixa com o Bills<Dot>.</Dot>
            </Title>
            <Sub data-gsap="hero-sub">
              Entradas, contas, parcelas e o que cada morador paga — organizados mês a mês, sem planilhas quebradas.
            </Sub>
          </HeroCopy>
          <Shot data-gsap="hero-summary">
            <WebAppFrame
              screen="web-home-light"
              fill
              eager
              fallback={
                <Summary>
                  <span>Restante em dezembro</span>
                  <strong data-gsap="hero-rest">R$ 978,59</strong>
                  <small>Entradas R$ 6.240,00 · Saídas R$ 5.261,41</small>
                </Summary>
              }
            />
          </Shot>
        </Hero>
        <InstallmentsCard area="1 / 3" />
        <SummaryCard area="2 / 1" />
        <VoucherCard area="2 / 2" />
        <ReceivableCard area="2 / 3" />
      </Plane>
    </Pinned>
  );
}
