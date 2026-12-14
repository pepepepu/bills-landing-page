import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styled from "styled-components";
import {
  AndroidLogo,
  AppleLogo,
  Compass,
  DotsThreeVertical,
  DownloadSimple,
  Export,
  GoogleChromeLogo,
  PlusSquare,
  type Icon,
} from "@phosphor-icons/react";
import { IPhone16Mockup } from "../components/IPhone16Mockup";
import { AndroidMockup } from "../components/AndroidMockup";
import { AndroidChrome, AndroidHome, IosHome, IosSafari } from "../components/InstallScreens";
import { Tilt } from "../components/Tilt";
import { Diamond } from "../components/Wordmark";
import { Flip, gsap } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, colors, fonts, media } from "../styles/tokens";

type Platform = "ios" | "android";

const guides: Record<Platform, { icon: Icon; title: string; text: string }[]> = {
  ios: [
    { icon: Compass, title: "Abra no Safari", text: "Acesse o Bills pelo navegador Safari no seu iPhone." },
    {
      icon: Export,
      title: "Toque em Compartilhar",
      text: "Toque no ícone de compartilhamento (quadrado com seta para cima) na barra inferior.",
    },
    {
      icon: PlusSquare,
      title: "Adicionar à Tela de Início",
      text: "Role as opções, toque em “Adicionar à Tela de Início” e confirme em “Adicionar”.",
    },
  ],
  android: [
    { icon: GoogleChromeLogo, title: "Abra no Chrome", text: "Acesse o Bills pelo Google Chrome no seu Android." },
    {
      icon: DotsThreeVertical,
      title: "Abra o menu do navegador",
      text: "Toque no ícone de três pontos (⋮) no canto superior direito (ou no banner de instalação).",
    },
    {
      icon: DownloadSimple,
      title: "Instale o aplicativo",
      text: "Toque em “Instalar aplicativo” (ou “Adicionar à tela inicial”) e confirme em “Instalar”.",
    },
  ],
};

const Section = styled.section`
  position: relative;
  padding: 144px 6vw 120px;
  background: ${colors.canvas};
  color: ${colors.ink};

  ${bp.mobile} {
    padding: 112px 22px 90px;
  }
`;

const Intro = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  max-width: 760px;
  margin: 0 auto 44px;
  text-align: center;
`;

const Label = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.14em;

  span {
    width: 8px;
    height: 8px;
    margin: 0;
  }
`;

const Title = styled.h2`
  font-family: ${fonts.serif};
  font-size: clamp(2.4rem, 5vw, 4.4rem);
  line-height: 1.05;
  letter-spacing: -0.015em;
`;

const Sub = styled.p`
  max-width: 48ch;
  font-size: clamp(1rem, 1.3vw, 1.15rem);
  color: ${colors.inkSoft};
`;

const Seg = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: min(360px, 100%);
  margin: 0 auto 56px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(41, 40, 38, 0.06);
`;

const Thumb = styled.span`
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc(50% - 4px);
  border-radius: 999px;
  background: ${colors.surfaceAlt};
  border: 1px solid ${colors.line};

  [data-platform="android"] > & {
    left: 50%;
  }
`;

const SegButton = styled.button<{ $on: boolean }>`
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  font-size: 0.95rem;
  font-weight: 600;
  color: ${({ $on }) => ($on ? colors.ink : colors.inkSoft)};
  transition: color 0.2s ease;

  svg {
    width: 18px;
    height: 18px;
  }
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 6vw;
  max-width: 1080px;
  margin: 0 auto;

  ${bp.mobile} {
    grid-template-columns: 1fr;
    justify-items: center;
    gap: 48px;
  }
`;

const Steps = styled.ol`
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  overflow: hidden;
  border-radius: 22px;
  background: ${colors.surface};
  border: 1px solid ${colors.line};
`;

const Step = styled.li`
  & + & {
    border-top: 1px solid ${colors.line};
  }
`;

const StepButton = styled.button<{ $on: boolean }>`
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr);
  align-items: start;
  gap: 16px;
  width: 100%;
  min-height: 112px;
  padding: 24px;
  text-align: left;
  background: ${({ $on }) => ($on ? colors.surfaceAlt : "transparent")};
  box-shadow: ${({ $on }) => ($on ? `inset 3px 0 0 ${colors.cta}` : "none")};
  transition: background-color 0.2s ease;

  &:hover {
    background: ${colors.surfaceAlt};
  }

  ${bp.mobile} {
    gap: 12px;
    padding: 18px;
  }
`;

const Index = styled.span<{ $on: boolean }>`
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: ${({ $on }) => ($on ? colors.cta : colors.ink)};
  color: ${colors.onCta};
  font-size: 0.85rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
`;

const IconBox = styled.span`
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  color: ${colors.cta};

  svg {
    width: 24px;
    height: 24px;
  }
`;

const StepText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-size: 1.05rem;
    font-weight: 600;
  }

  p {
    font-size: 0.95rem;
    line-height: 1.5;
    color: ${colors.inkSoft};
  }
`;

const Preview = styled.div`
  --phone-w: min(290px, 68vw);
`;

const screensFor = (platform: Platform, step: number) => {
  if (platform === "ios") return step === 2 ? <IosHome /> : <IosSafari sheet={step === 1} />;
  return step === 2 ? <AndroidHome /> : <AndroidChrome dialog={step === 1} />;
};

export function InstallSection() {
  const ref = useRef<HTMLElement>(null);
  const segRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const direction = useRef(0);
  const [platform, setPlatform] = useState<Platform>("ios");
  const [step, setStep] = useState(0);

  useScene(ref, ({ root, q, one, reduced }) => {
    if (reduced) return;
    gsap
      .timeline({ scrollTrigger: { trigger: root, start: "top 70%", once: true }, defaults: { ease: "editorial" } })
      .from(q("intro"), { y: 28, opacity: 0, duration: 0.9, stagger: 0.1 })
      .from(q("install-step"), { y: 24, opacity: 0, duration: 0.8, stagger: 0.12 }, "-=0.5")
      .from(one("install-phone"), { y: 80, opacity: 0, duration: 1.1 }, "<");
  });

  useEffect(() => {
    if (window.matchMedia(media.reduced).matches) return;
    const timer = window.setTimeout(() => setStep((current) => (current + 1) % 3), 4200);
    return () => window.clearTimeout(timer);
  }, [platform, step]);

  useLayoutEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;
    const mm = gsap.matchMedia();
    mm.add(`not all and ${media.reduced}`, () => {
      const q = gsap.utils.selector(screen);
      gsap.fromTo(screen, { opacity: 0.4 }, { opacity: 1, duration: 0.35, ease: "power1.out" });
      gsap.fromTo(q("[data-gsap='ring']"), { scale: 0.85, opacity: 1 }, { scale: 1.15, opacity: 0.35, duration: 0.9, repeat: -1, yoyo: true, ease: "power1.inOut" });
      gsap.from(q("[data-gsap='scrim']"), { opacity: 0, duration: 0.4 });
      gsap.from(q("[data-gsap='sheet']"), { yPercent: 105, duration: 0.7, ease: "editorial" });
      gsap.from(q("[data-gsap='dialog']"), { scale: 0.92, opacity: 0, duration: 0.5, ease: "editorial" });
      gsap.fromTo(q("[data-gsap='hot']"), { scale: 1 }, { scale: 1.04, duration: 0.45, delay: 0.7, repeat: 3, yoyo: true, ease: "power1.inOut" });
      gsap.from(q("[data-gsap='badge']"), { scale: 0, opacity: 0, duration: 0.6, delay: 0.3, ease: "soft-elastic" });
      if (direction.current !== 0 && stepsRef.current) {
        gsap.fromTo(
          stepsRef.current.children,
          { opacity: 0, x: 24 * direction.current },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.07, ease: "editorial" },
        );
        gsap.fromTo(screen, { xPercent: 8 * direction.current }, { xPercent: 0, duration: 0.5, ease: "editorial" });
        direction.current = 0;
      }
    });
    return () => mm.revert();
  }, [platform, step]);

  const choose = (next: Platform) => {
    if (next === platform || !segRef.current || !thumbRef.current) return;
    const state = Flip.getState(thumbRef.current);
    segRef.current.dataset.platform = next;
    Flip.from(state, { duration: 0.55, ease: "soft-elastic" });
    direction.current = next === "android" ? 1 : -1;
    setPlatform(next);
    setStep(0);
  };

  const theme = step === 2 ? "dark" : "light";

  return (
    <Section ref={ref} id="instalar" data-surface="light" data-solid-header>
      <Intro>
        <Label data-gsap="intro">
          <Diamond /> APP NO CELULAR
        </Label>
        <Title data-gsap="intro">Instale o Bills direto na tela inicial</Title>
        <Sub data-gsap="intro">
          Funciona como aplicativo nativo, sem precisar de loja e ocupando quase nada de espaço.
        </Sub>
      </Intro>
      <Seg ref={segRef} data-platform={platform} role="tablist" aria-label="Sistema do celular" data-gsap="intro">
        <Thumb ref={thumbRef} />
        <SegButton role="tab" aria-selected={platform === "ios"} $on={platform === "ios"} onClick={() => choose("ios")}>
          <AppleLogo weight="fill" /> iPhone (iOS)
        </SegButton>
        <SegButton
          role="tab"
          aria-selected={platform === "android"}
          $on={platform === "android"}
          onClick={() => choose("android")}
        >
          <AndroidLogo weight="fill" /> Android
        </SegButton>
      </Seg>
      <Columns>
        <Steps ref={stepsRef}>
          {guides[platform].map((item, i) => (
            <Step key={i} data-gsap="install-step">
              <StepButton type="button" $on={step === i} aria-pressed={step === i} onClick={() => setStep(i)}>
                <Index $on={step === i}>{i + 1}</Index>
                <IconBox>
                  <item.icon weight="duotone" />
                </IconBox>
                <StepText>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </StepText>
              </StepButton>
            </Step>
          ))}
        </Steps>
        <Preview data-gsap="install-phone">
          <Tilt strength={0.7}>
            {platform === "ios" ? (
              <IPhone16Mockup theme={theme} width="var(--phone-w)" label="Prévia da instalação no iPhone">
                <div ref={screenRef} style={{ position: "absolute", inset: 0 }}>
                  {screensFor(platform, step)}
                </div>
              </IPhone16Mockup>
            ) : (
              <AndroidMockup theme={theme} width="var(--phone-w)" label="Prévia da instalação no Android">
                <div ref={screenRef} style={{ position: "absolute", inset: 0 }}>
                  {screensFor(platform, step)}
                </div>
              </AndroidMockup>
            )}
          </Tilt>
        </Preview>
      </Columns>
    </Section>
  );
}
