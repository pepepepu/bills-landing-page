import { useLayoutEffect, useRef, useState } from "react";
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
import { InstallAndroidScreen, InstallIosScreen } from "../components/screens";
import { Tilt } from "../components/Tilt";
import { Diamond } from "../components/Wordmark";
import { setDock, setTone } from "../lib/chrome";
import { Flip, gsap, ScrollTrigger } from "../lib/gsap";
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
  padding: 150px 6vw 120px;
  background: ${colors.canvas};
  color: ${colors.ink};

  ${bp.mobile} {
    padding: 110px 22px 90px;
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
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr);
  align-items: start;
  gap: 16px;
  min-height: 112px;
  padding: 24px;

  & + & {
    border-top: 1px solid ${colors.line};
  }

  ${bp.mobile} {
    gap: 12px;
    padding: 18px;
  }
`;

const Index = styled.span`
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: ${colors.ink};
  color: ${colors.canvas};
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

const playIos = (root: HTMLElement) => {
  const q = gsap.utils.selector(root);
  return gsap
    .timeline({ repeat: -1, repeatDelay: 0.8, defaults: { ease: "editorial" } })
    .set(q("[data-gsap='ios-sheet']"), { yPercent: 115 })
    .set(q("[data-gsap='ios-scrim']"), { opacity: 0 })
    .to(q("[data-gsap='ios-share']"), { scale: 1.18, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.inOut" }, 0.6)
    .to(q("[data-gsap='ios-scrim']"), { opacity: 1, duration: 0.5 }, 1.3)
    .to(q("[data-gsap='ios-sheet']"), { yPercent: 0, duration: 0.9 }, 1.3)
    .fromTo(q("[data-gsap='ios-add']"), { scale: 1 }, { scale: 1.05, duration: 0.3, yoyo: true, repeat: 3, ease: "power1.inOut" }, 2.4)
    .to(q("[data-gsap='ios-sheet']"), { yPercent: 115, duration: 0.7, ease: "power2.in" }, 5)
    .to(q("[data-gsap='ios-scrim']"), { opacity: 0, duration: 0.5 }, 5.1);
};

const playAndroid = (root: HTMLElement) => {
  const q = gsap.utils.selector(root);
  return gsap
    .timeline({ repeat: -1, repeatDelay: 0.8, defaults: { ease: "editorial" } })
    .set(q("[data-gsap='and-modal']"), { opacity: 0, scale: 0.9 })
    .set(q("[data-gsap='and-scrim']"), { opacity: 0 })
    .set(q("[data-gsap='and-home']"), { opacity: 0 })
    .set(q("[data-gsap='and-icon']"), { scale: 0, opacity: 0 })
    .to(q("[data-gsap='and-menu']"), { scale: 1.2, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.inOut" }, 0.6)
    .to(q("[data-gsap='and-scrim']"), { opacity: 1, duration: 0.5 }, 1.3)
    .to(q("[data-gsap='and-modal']"), { opacity: 1, scale: 1, duration: 0.7 }, 1.3)
    .to(q("[data-gsap='and-install']"), { scale: 1.1, duration: 0.3, yoyo: true, repeat: 1, ease: "power1.inOut" }, 2.6)
    .to(q("[data-gsap='and-home']"), { opacity: 1, duration: 0.6 }, 3.4)
    .to(q("[data-gsap='and-icon']"), { scale: 1, opacity: 1, duration: 0.8, ease: "soft-elastic" }, 3.8)
    .to(q("[data-gsap='and-home']"), { opacity: 0, duration: 0.5 }, 6.4)
    .to(q("[data-gsap='and-modal'], [data-gsap='and-scrim']"), { opacity: 0, duration: 0.4 }, 6.4);
};

export function InstallSection() {
  const ref = useRef<HTMLElement>(null);
  const segRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const direction = useRef(0);
  const busy = useRef(false);
  const [platform, setPlatform] = useState<Platform>("ios");

  useScene(ref, ({ root, q, one, reduced }) => {
    ScrollTrigger.create({
      trigger: root,
      start: "top 85%",
      end: "max",
      onEnter: () => setDock("hidden"),
      onLeaveBack: () => setDock("final"),
    });
    ScrollTrigger.create({
      trigger: root,
      start: "top 64px",
      end: "max",
      onEnter: () => setTone("light"),
      onLeaveBack: () => setTone("dark"),
    });
    if (reduced) return;
    gsap
      .timeline({ scrollTrigger: { trigger: root, start: "top 70%", once: true }, defaults: { ease: "editorial" } })
      .from(q("intro"), { y: 28, opacity: 0, duration: 0.9, stagger: 0.1 })
      .from(q("install-step"), { y: 24, opacity: 0, duration: 0.8, stagger: 0.12 }, "-=0.5")
      .from(one("install-phone"), { y: 80, opacity: 0, duration: 1.1 }, "<");
  });

  useLayoutEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;
    const mm = gsap.matchMedia();
    mm.add(`not all and ${media.reduced}`, () => {
      if (direction.current !== 0) {
        gsap.fromTo(
          stepsRef.current ? stepsRef.current.children : [],
          { opacity: 0, x: 24 * direction.current },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.07, ease: "editorial", onComplete: () => void (busy.current = false) },
        );
        gsap.fromTo(screen, { opacity: 0, xPercent: 10 * direction.current }, { opacity: 1, xPercent: 0, duration: 0.55, ease: "editorial" });
      }
      platform === "ios" ? playIos(screen) : playAndroid(screen);
    });
    return () => mm.revert();
  }, [platform]);

  const choose = (next: Platform) => {
    if (next === platform || busy.current || !segRef.current || !thumbRef.current) return;
    busy.current = true;
    const dir = next === "android" ? 1 : -1;
    const state = Flip.getState(thumbRef.current);
    segRef.current.dataset.platform = next;
    Flip.from(state, { duration: 0.55, ease: "soft-elastic" });
    const reduce = window.matchMedia(media.reduced).matches;
    const swap = () => {
      direction.current = dir;
      busy.current = !reduce;
      setPlatform(next);
    };
    if (reduce || !stepsRef.current || !screenRef.current) {
      swap();
      return;
    }
    gsap.to([...Array.from(stepsRef.current.children), screenRef.current], {
      opacity: 0,
      x: (i) => (i < 3 ? -20 * dir : 0),
      duration: 0.22,
      stagger: 0.03,
      ease: "power2.in",
      onComplete: swap,
    });
  };

  return (
    <Section ref={ref} id="instalar">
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
          {guides[platform].map((step, i) => (
            <Step key={i} data-gsap="install-step">
              <Index>{i + 1}</Index>
              <IconBox>
                <step.icon weight="duotone" />
              </IconBox>
              <StepText>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </StepText>
            </Step>
          ))}
        </Steps>
        <Preview data-gsap="install-phone">
          <Tilt strength={0.7}>
            <IPhone16Mockup theme="light" width="var(--phone-w)" label="Prévia da instalação do Bills">
              <div ref={screenRef} style={{ position: "absolute", inset: 0 }}>
                {platform === "ios" ? <InstallIosScreen /> : <InstallAndroidScreen />}
              </div>
            </IPhone16Mockup>
          </Tilt>
        </Preview>
      </Columns>
    </Section>
  );
}
