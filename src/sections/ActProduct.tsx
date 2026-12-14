import { useRef } from "react";
import styled from "styled-components";
import { Actions, Button } from "../components/Button";
import { ForecastCard, SellerCard, SplitMiniCard } from "../components/FloatCards";
import { IPhone16Mockup } from "../components/IPhone16Mockup";
import { PhoneShot } from "../components/PhoneScreen";
import { Tilt } from "../components/Tilt";
import { WebAppFrame } from "../components/WebAppFrame";
import { links } from "../config/links";
import { counter, depth, gsap, pinned, words } from "../lib/gsap";
import { useScene, type Scene } from "../hooks/useScene";
import { bp, colors, fonts } from "../styles/tokens";
import { Chapter, Chapters, Copy, Heading, Lead, Pinned, Split, Stage } from "./shared";

const Layer = styled.div<{ $bg: string; $z: number }>`
  position: absolute;
  inset: 0;
  z-index: ${({ $z }) => $z};
  overflow: hidden;
  isolation: isolate;
  background: ${({ $bg }) => $bg};
`;

const Slot = styled.div<{ $x: string; $y: string; $z: number }>`
  justify-self: ${({ $x }) => $x};
  align-self: ${({ $y }) => $y};
  z-index: ${({ $z }) => $z};
`;

const DesktopOnly = styled(Slot)`
  ${bp.mobile} {
    display: none;
  }
`;

const BackPhone = styled(DesktopOnly)`
  margin: 2% 0 0 2%;
  --phone-w: min(220px, 22svh);
`;

const Editorial = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  padding: 104px 6vw 0;
  text-align: center;

  ${bp.mobile} {
    gap: 14px;
    padding: 84px 20px 0;
  }
`;

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 920px;

  ${bp.phone} {
    gap: 10px;
  }
`;

const Kicker = styled.span`
  font-family: ${fonts.sans};
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: ${colors.cta};

  ${bp.phone} {
    display: none;
  }
`;

const CenterChapter = styled(Chapter)`
  align-items: center;
`;

const CenterHeading = styled(Heading)`
  font-size: clamp(2.4rem, 3.9vw, 3.9rem);
  text-align: center;

  ${bp.mobile} {
    font-size: clamp(1.9rem, 8vw, 2.4rem);
  }
`;

const CenterLead = styled(Lead)`
  max-width: 52ch;
  text-align: center;

  ${bp.mobile} {
    max-width: 34ch;
  }
`;

const CenterActions = styled(Actions)`
  flex-wrap: nowrap;
  justify-content: center;
`;

const Showcase = styled.div`
  position: relative;
  flex: 1;
  width: min(1180px, 100%);
  min-height: 0;
  --phone-w: min(220px, 24svh);

  ${bp.mobile} {
    --phone-w: min(56vw, 27svh);
  }
`;

const Place = styled.div<{ $z: number }>`
  position: absolute;
  z-index: ${({ $z }) => $z};
`;

const WebPlace = styled(Place)`
  left: 0;
  top: 14%;
  width: min(700px, 58%);

  ${bp.mobile} {
    top: 9%;
    width: 100%;
  }
`;

const PhonePlace = styled(Place)`
  top: 0;
  left: 50%;
  transform: translateX(-50%);
`;

const ForecastPlace = styled(Place)`
  top: 10%;
  right: 2%;

  ${bp.mobile} {
    top: 44%;
    right: auto;
    left: 0;
  }
`;

const SplitPlace = styled(Place)`
  top: 50%;
  right: 9%;

  ${bp.mobile} {
    display: none;
  }
`;

const prepare = (s: Scene, scope: string) => {
  const pick = (key: string) => words(s.one(`${scope}-${key}`));
  const chapter = {
    a: s.one(`${scope}-a`),
    b: s.one(`${scope}-b`),
    aTitle: pick("a-title"),
    aText: pick("a-text"),
    bTitle: pick("b-title"),
    bText: pick("b-text"),
  };
  gsap.set(chapter.b, { autoAlpha: 0 });
  gsap.set([...chapter.bTitle, ...chapter.bText], { yPercent: 115, autoAlpha: 0 });
  return chapter;
};

const swapChapters = (tl: gsap.core.Timeline, c: ReturnType<typeof prepare>, m: number, at: number) =>
  tl
    .to(c.aTitle, { yPercent: -115, autoAlpha: 0, duration: 0.5, stagger: 0.03, ease: "power2.in" }, at - 0.75)
    .to(c.aText, { yPercent: -115, autoAlpha: 0, duration: 0.45, stagger: 0.006, ease: "power2.in" }, at - 0.7)
    .set(c.a, { autoAlpha: 0 }, at)
    .set(c.b, { autoAlpha: 1 }, at + 0.05)
    .fromTo(c.bTitle, { yPercent: 115, autoAlpha: 0, rotateZ: 2 * m }, { yPercent: 0, autoAlpha: 1, rotateZ: 0, duration: 0.7, stagger: 0.04, ease: "editorial" }, at + 0.1)
    .fromTo(c.bText, { yPercent: 115, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.008, ease: "editorial" }, at + 0.2);

const push = (tl: gsap.core.Timeline, from: HTMLElement[], to: HTMLElement[], at: number) =>
  tl
    .fromTo(from, { xPercent: 0 }, { xPercent: -100, duration: 0.8, ease: "power2.inOut" }, at - 0.3)
    .fromTo(to, { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: "power2.inOut" }, at - 0.3);

export function ActProduct() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, (s) => {
    const { root, q, one, m, isDesktop, isPhone } = s;
    const darkPhone = one("dark-phone");
    const lightPhone = one("light-phone");
    const lift = () => window.innerHeight * (isDesktop ? 0.18 : 0.1);
    const dark = prepare(s, "dark");
    const light = prepare(s, "light");
    const lightIntro = [one("light-kicker"), ...light.aTitle, ...light.aText];

    depth([darkPhone, lightPhone], !isPhone);
    gsap.set(lightIntro, { yPercent: 115, autoAlpha: 0 });
    gsap.set([one("light-actions"), ...q("light-piece")], { autoAlpha: 0, y: 40 });

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "300%") });

    tl.fromTo(darkPhone, { y: 50, rotateY: -10 * m }, { y: 0, rotateY: -3 * m, duration: 3, ease: "editorial" }, 0)
      .fromTo(one("dark-back"), { y: () => lift() * 1.4, rotateZ: -6 * m }, { y: () => -lift() * 1.2, rotateZ: -2 * m, duration: 6.2 }, 0)
      .fromTo(one("forecast-dark"), { y: () => lift() * 0.9 }, { y: () => -lift() * 0.9, duration: 6.2 }, 0)
      .fromTo(q("forecast-dark-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.8, stagger: 0.2, ease: "editorial" }, 0.4);

    swapChapters(tl, dark, m, 3);
    push(tl, q("screen-home"), q("screen-shopping"), 3);
    tl.to(darkPhone, { rotateY: 4 * m, duration: 3.2, ease: "editorial" }, 3)
      .fromTo(
        one("seller-card"),
        { y: () => lift() * 1.2, opacity: 0, rotateZ: 3 * m },
        { y: () => -lift() * 0.3, opacity: 1, rotateZ: 0, duration: 2.4 },
        2.8,
      )
      .fromTo(one("parcel-fill"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "editorial" }, 3.6);
    counter(tl, one("parcel-count"), 0, 2, 3.6, 1.2, (v) => `${Math.round(v)}/6 pagas`);
    const reveal = () => -one("swipe-actions").offsetWidth;
    tl.to(one("swipe-row"), { x: reveal, duration: 0.8, ease: "power2.inOut" }, 4.2).to(
      one("swipe-row"),
      { x: 0, duration: 0.8, ease: "power2.inOut" },
      5.2,
    );

    tl.fromTo(
      one("light-layer"),
      { clipPath: "circle(0% at 50% 94%)" },
      { clipPath: "circle(155% at 50% 94%)", duration: 2, ease: "power2.inOut" },
      5.4,
    )
      .to(one("dark-content"), { opacity: 0.2, scale: 0.95, duration: 2, ease: "power2.inOut" }, 5.4)
      .set(one("dark-layer"), { autoAlpha: 0 }, 7.4)
      .to(lightIntro, { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.03, ease: "editorial" }, 6.3)
      .to(one("light-actions"), { autoAlpha: 1, y: 0, duration: 0.8, ease: "editorial" }, 6.8)
      .to(q("light-piece"), { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.15, ease: "editorial" }, 6.1)
      .fromTo(one("light-web"), { scale: 0.94 }, { scale: 1, duration: 2.4, ease: "editorial" }, 6.1)
      .fromTo(lightPhone, { y: 90, rotateY: -8 * m }, { y: 0, rotateY: 0, duration: 4, ease: "editorial" }, 6.1)
      .fromTo(q("split-light-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, stagger: 0.15, ease: "editorial" }, 7);

    swapChapters(tl, light, m, 8.9);
    push(tl, q("screen-income"), q("screen-agenda"), 8.9);
    tl.fromTo(q("forecast-light-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, stagger: 0.2, ease: "editorial" }, 9.1);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} data-surface="dark">
      <Layer $bg={colors.canvasDark} $z={0} data-surface="dark" data-gsap="dark-layer">
        <Split data-gsap="dark-content">
          <Copy>
            <Chapters>
              <Chapter data-gsap="dark-a">
                <Heading $ink={colors.inkLight} data-gsap="dark-a-title">
                  Organize a casa sem planilhas
                </Heading>
                <Lead $ink={colors.inkLightSoft} data-gsap="dark-a-text">
                  Salários, extras, contas compartilhadas e dívidas parceladas calculados automaticamente.
                </Lead>
              </Chapter>
              <Chapter data-gsap="dark-b" aria-hidden>
                <Heading $ink={colors.inkLight} data-gsap="dark-b-title">
                  Divisão justa e controle real
                </Heading>
                <Lead $ink={colors.inkLightSoft} data-gsap="dark-b-text">
                  Rateio proporcional à renda, compras no vale separadas do caixa e controle de quem te deve.
                </Lead>
              </Chapter>
            </Chapters>
            <Actions>
              <Button href={links.register}>Criar conta grátis →</Button>
              <Button href={links.login} $variant="light">
                Entrar
              </Button>
            </Actions>
          </Copy>
          <Stage>
            <BackPhone $x="start" $y="start" $z={1} data-gsap="dark-back">
              <IPhone16Mockup theme="dark" onDark width="var(--phone-w)">
                <PhoneShot screen="mobile-receber-dark" />
              </IPhone16Mockup>
            </BackPhone>
            <DesktopOnly $x="end" $y="center" $z={1}>
              <ForecastCard gsap="forecast-dark" width="clamp(170px, 17vw, 250px)" />
            </DesktopOnly>
            <Slot $x="center" $y="center" $z={2} data-gsap="dark-phone">
              <Tilt>
                <IPhone16Mockup theme="dark" onDark width="var(--phone-w)">
                  <PhoneShot screen="mobile-home-dark" gsap="screen-home" />
                  <PhoneShot screen="mobile-compras-dark" gsap="screen-shopping" />
                </IPhone16Mockup>
              </Tilt>
            </Slot>
            <Slot $x="start" $y="end" $z={3}>
              <SellerCard gsap="seller-card" width="clamp(165px, 19vw, 280px)" />
            </Slot>
          </Stage>
        </Split>
      </Layer>
      <Layer $bg={colors.canvas} $z={1} data-surface="light" data-gsap="light-layer" style={{ clipPath: "circle(0% at 50% 94%)" }}>
        <Editorial>
          <Intro>
            <Kicker data-gsap="light-kicker">NO SEU BOLSO E NA SUA MESA</Kicker>
            <Chapters>
              <CenterChapter data-gsap="light-a">
                <CenterHeading $ink={colors.ink} data-gsap="light-a-title">
                  Pensado para o celular e para a web
                </CenterHeading>
                <CenterLead $ink={colors.inkSoft} data-gsap="light-a-text">
                  Modo claro ou escuro, sincronizado entre o computador e o seu iPhone ou Android.
                </CenterLead>
              </CenterChapter>
              <CenterChapter data-gsap="light-b" aria-hidden>
                <CenterHeading $ink={colors.ink} data-gsap="light-b-title">
                  Previsões claras, mês após mês
                </CenterHeading>
                <CenterLead $ink={colors.inkSoft} data-gsap="light-b-text">
                  Veja hoje quanto vai sobrar nos próximos meses e decida sem sustos.
                </CenterLead>
              </CenterChapter>
            </Chapters>
            <CenterActions data-gsap="light-actions">
              <Button href={links.register}>Começar agora →</Button>
              <Button href={links.login} $variant="dark">
                Fazer login
              </Button>
            </CenterActions>
          </Intro>
          <Showcase>
            <WebPlace $z={1} data-gsap="light-piece">
              <WebAppFrame screen="web-home-light" data-gsap="light-web" />
            </WebPlace>
            <PhonePlace $z={3}>
              <div data-gsap="light-phone">
                <Tilt>
                  <IPhone16Mockup theme="light" width="var(--phone-w)">
                    <PhoneShot screen="mobile-entradas-light" gsap="screen-income" />
                    <PhoneShot screen="mobile-agenda-light" gsap="screen-agenda" />
                  </IPhone16Mockup>
                </Tilt>
              </div>
            </PhonePlace>
            <ForecastPlace $z={4} data-gsap="light-piece">
              <ForecastCard theme="light" gsap="forecast-light" width="clamp(150px, 17vw, 250px)" />
            </ForecastPlace>
            <SplitPlace $z={2} data-gsap="light-piece">
              <SplitMiniCard gsap="split-light" width="clamp(170px, 16vw, 240px)" />
            </SplitPlace>
          </Showcase>
        </Editorial>
      </Layer>
    </Pinned>
  );
}
