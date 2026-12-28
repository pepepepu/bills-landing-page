import { useRef } from "react";
import styled, { keyframes } from "styled-components";
import { InstallmentsCard, ReceivableCard, SplitCard, SummaryCard, VoucherCard } from "../components/GridCards";
import { counter, depth, gsap, money, pinned, words } from "../lib/gsap";
import { links } from "../config/links";
import { useScene } from "../hooks/useScene";
import { bp, colors, fonts, media } from "../styles/tokens";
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
  will-change: transform;

  ${bp.desktop} {
    transform-style: preserve-3d;
  }

  ${bp.mobile} {
    --gap: 14vw;
  }
`;

const Hero = styled.div`
  grid-area: 1 / 2;
  position: relative;
  container-type: size;
  overflow: hidden;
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

  ${bp.phone} {
    gap: 20px;
    padding: 0 24px;
  }
`;

const Title = styled.h1`
  max-width: 13ch;
  font-family: ${fonts.serif};
  font-size: clamp(3.1rem, 8.4vw, 8.6rem);
  line-height: 1.04;
  letter-spacing: -0.02em;

  ${bp.mobile} {
    font-size: clamp(3rem, 14vw, 4.4rem);
  }
`;

const Sub = styled.p`
  max-width: 46ch;
  font-size: clamp(1.02rem, 1.4vw, 1.28rem);
  line-height: 1.55;
  color: ${colors.inkSoft};

  ${bp.phone} {
    font-size: 1.06rem;
  }
`;

const drop = keyframes`
  0% { transform: translateY(0); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateY(12px); opacity: 0; }
`;

const Cue = styled.span`
  position: absolute;
  left: 50%;
  bottom: calc(28px + env(safe-area-inset-bottom, 0px));
  width: 22px;
  height: 36px;
  margin-left: -11px;
  border: 1.5px solid ${colors.cta};
  border-radius: 999px;
  pointer-events: none;

  &::after {
    content: "";
    position: absolute;
    top: 7px;
    left: 50%;
    width: 4px;
    height: 7px;
    margin-left: -2px;
    border-radius: 999px;
    background: ${colors.cta};
    animation: ${drop} 1.6s cubic-bezier(0.5, 0, 0.3, 1) infinite;
  }

  ${bp.phone} {
    bottom: calc(22px + env(safe-area-inset-bottom, 0px));
  }

  @media ${media.reduced} {
    &::after {
      animation: none;
    }
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;

  ${bp.phone} {
    gap: 10px;
  }
`;

const Demo = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: 0 24px;
  border-radius: 999px;
  border: 1px solid rgba(41, 40, 38, 0.32);
  font-weight: 600;
  white-space: nowrap;

  &:hover {
    border-color: ${colors.ink};
  }

  ${bp.phone} {
    height: 48px;
    padding: 0 18px;
  }
`;

const Register = styled(Demo)`
  border-color: ${colors.cta};
  background: ${colors.cta};
  color: ${colors.onCta};

  &:hover {
    border-color: ${colors.cta};
    background: ${colors.ctaHover};
  }
`;

const Pain = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 7cqh 6cqw;
  font-family: ${fonts.sans};

  ${bp.mobile} {
    padding: 9cqh 8cqw;
  }
`;

const PainLabel = styled.span`
  font-size: max(14px, 2.6cqw);
  font-weight: 600;
  letter-spacing: 0.08em;
  color: ${colors.cta};

  ${bp.mobile} {
    font-size: 4cqw;
  }
`;

const PainTitle = styled.p`
  font-family: ${fonts.serif};
  font-size: 9cqw;
  line-height: 1.04;
  letter-spacing: -0.01em;
  text-wrap: balance;
  color: ${colors.ink};

  ${bp.mobile} {
    font-size: 11cqw;
  }
`;

const PainLead = styled.p`
  font-size: max(14px, 2.8cqw);
  font-weight: 500;
  color: ${colors.inkSoft};

  ${bp.mobile} {
    font-size: 4.4cqw;
  }
`;

export function Act1Hero() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, isDesktop, m }) => {
    const compact = !isDesktop;
    const plane = one("plane");
    const hero = one("hero");
    const cards = q("grid-card");
    const scale = isDesktop ? 0.4 : 0.8;
    const titleWords = words(one("hero-title"));
    const subWords = words(one("hero-sub"));
    const pain = q("hero-pain");

    gsap
      .timeline({ delay: 0.15 })
      .from(titleWords, { yPercent: 115, rotateZ: 2 * m, autoAlpha: 0, duration: 1.15, stagger: 0.07, ease: "editorial" })
      .from(subWords, { yPercent: 115, autoAlpha: 0, duration: 0.9, stagger: 0.012, ease: "editorial" }, "-=0.8")
      .from(one("hero-actions"), { y: 20, autoAlpha: 0, duration: 0.8, ease: "editorial" }, "-=0.6");

    depth(plane, isDesktop);
    gsap.set(hero, { clipPath: "inset(0% round 0px)" });
    gsap.set(cards, compact ? { autoAlpha: 0, y: 40 } : { autoAlpha: 0, z: -180, scale: 0.85 });
    gsap.set(pain, { autoAlpha: 0, y: 30 });

    const lift = () =>
      compact ? 0 : -(window.innerHeight * 0.5 + window.innerWidth * 0.03) * scale + 28;

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "100%") });

    tl.addLabel("shrink", 0)
      .to(plane, { scale, rotateZ: -6 * m, rotateX: 8 * m, y: lift, duration: 4, ease: "glide" }, "shrink")
      .to(hero, { clipPath: `inset(0% round ${Math.round(28 / scale)}px)`, duration: 3, ease: "glide" }, "shrink")
      .to(one("hero-cue"), { autoAlpha: 0, duration: 0.3 }, "shrink")
      .to(one("hero-copy"), { yPercent: -12, autoAlpha: 0, duration: 1.2 }, "shrink+=0.1")
      .set(hero, { attr: { "data-surface": "dark" } }, "shrink+=0.6")
      .to(pain, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.15, ease: "editorial" }, "shrink+=1.4");

    tl.addLabel("gridReveal", 3.4)
      .to(cards, compact ? { autoAlpha: 1, y: 0, duration: 1.4, ease: "editorial" } : { autoAlpha: 1, z: 0, scale: 1, duration: 1.8, ease: "editorial", stagger: { from: "center", amount: 0.25 } }, "gridReveal")
      .fromTo(q("split-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, stagger: 0.15, ease: "editorial" }, "gridReveal+=0.5")
      .fromTo(q("voucher-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, stagger: 0.2, ease: "editorial" }, "gridReveal+=0.6")
      .fromTo(q("grid-parcel"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "editorial" }, "gridReveal+=0.6");
    counter(tl, one("parcel-count"), 0, 3, "gridReveal+=0.6", 1.4, (v) => `${Math.round(v)}/10`);
    counter(tl, one("summary-in"), 0, 6240, "gridReveal+=0.5", 1.4, money);
    counter(tl, one("summary-out"), 0, 5261.41, "gridReveal+=0.5", 1.4, money);

    tl.addLabel("exit", 5.4).to(
      plane,
      compact
        ? { y: () => -(window.innerHeight + window.innerWidth * 0.14) * scale, duration: 1.6, ease: "power1.inOut" }
        : {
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
              As contas? Deixa com o bills<Dot>.</Dot>
            </Title>
            <Sub data-gsap="hero-sub">
              Entradas, contas, parcelas e o que cada morador paga, organizados mês a mês e sem planilhas quebradas.
            </Sub>
            <Actions data-gsap="hero-actions">
              <Register href={links.register}>Criar conta</Register>
              <Demo href={links.demo}>Ver demonstração</Demo>
            </Actions>
          </HeroCopy>
          <Cue data-gsap="hero-cue" aria-hidden />
          <Pain aria-hidden>
            <PainLabel data-gsap="hero-pain">TODO MÊS</PainLabel>
            <PainTitle data-gsap="hero-pain">Quanto ainda dá pra gastar hoje?</PainTitle>
            <PainLead data-gsap="hero-pain">Sem surpresa no dia 20.</PainLead>
          </Pain>
        </Hero>
        <InstallmentsCard area="1 / 3" />
        <SummaryCard area="2 / 1" />
        <VoucherCard area="2 / 2" />
        <ReceivableCard area="2 / 3" />
      </Plane>
    </Pinned>
  );
}
