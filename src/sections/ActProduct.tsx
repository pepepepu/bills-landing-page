import { useRef } from "react";
import styled from "styled-components";
import { Actions, Button } from "../components/Button";
import { ForecastCard, SellerCard } from "../components/FloatCards";
import { IPhone16Mockup } from "../components/IPhone16Mockup";
import { PhoneScreen } from "../components/PhoneScreen";
import { AgendaScreen, HomeScreen, IncomeScreen, ShoppingScreen } from "../components/screens";
import { Tilt } from "../components/Tilt";
import { WebAppFrame } from "../components/WebAppFrame";
import { links } from "../config/links";
import { counter, gsap, pinned, words } from "../lib/gsap";
import { useScene, type Scene } from "../hooks/useScene";
import { bp, colors } from "../styles/tokens";
import { Chapter, Chapters, Copy, Heading, Lead, Pinned, Split, Stage } from "./shared";

const Layer = styled.div<{ $bg: string }>`
  position: absolute;
  inset: 0;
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

const WebBack = styled(DesktopOnly)`
  width: 84%;
`;

const WebFront = styled(Slot)`
  position: relative;
  display: grid;
  width: 92%;

  > * {
    grid-area: 1 / 1;
  }

  ${bp.mobile} {
    width: 100%;
  }
`;

const PhoneSlot = styled(Slot)`
  margin-right: 10%;

  ${bp.mobile} {
    margin-right: 4%;
  }
`;

const swapChapters = (tl: gsap.core.Timeline, scope: string, s: Scene, at: number) => {
  const pick = (key: string) => words(s.one(`${scope}-${key}`));
  const aTitle = pick("a-title");
  const aText = pick("a-text");
  const bTitle = pick("b-title");
  const bText = pick("b-text");
  tl.to(aTitle, { yPercent: -105, duration: 0.7, stagger: 0.04 }, at - 0.4)
    .to(aText, { yPercent: -105, duration: 0.6, stagger: 0.008 }, at - 0.35)
    .fromTo(bTitle, { yPercent: 105, rotateZ: 2 * s.m }, { yPercent: 0, rotateZ: 0, duration: 0.7, stagger: 0.04, ease: "editorial" }, at + 0.1)
    .fromTo(bText, { yPercent: 105 }, { yPercent: 0, duration: 0.6, stagger: 0.008, ease: "editorial" }, at + 0.2);
};

const push = (tl: gsap.core.Timeline, from: HTMLElement[], to: HTMLElement[], at: number) =>
  tl
    .fromTo(from, { xPercent: 0 }, { xPercent: -100, duration: 0.8, ease: "power2.inOut" }, at - 0.3)
    .fromTo(to, { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: "power2.inOut" }, at - 0.3);

export function ActProduct() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, (s) => {
    const { root, q, one, m, isDesktop } = s;
    const darkPhone = one("dark-phone");
    const lightPhone = one("light-phone");
    const depth = () => window.innerHeight * (isDesktop ? 0.18 : 0.1);

    gsap.set([darkPhone, lightPhone], { transformPerspective: 1400, transformStyle: "preserve-3d", force3D: true });

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "300%") });

    tl.fromTo(darkPhone, { y: 50, rotateY: -10 * m }, { y: 0, rotateY: -3 * m, duration: 3, ease: "editorial" }, 0)
      .fromTo(q("home-row"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.25, ease: "editorial" }, 0.2)
      .fromTo(one("dark-web"), { y: () => depth() }, { y: () => -depth(), rotateZ: 1 * m, duration: 6.2 }, 0)
      .fromTo(one("forecast-dark"), { y: () => depth() * 0.9 }, { y: () => -depth() * 0.9, duration: 6.2 }, 0)
      .fromTo(q("forecast-dark-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.8, stagger: 0.2, ease: "editorial" }, 0.4);
    counter(tl, q("home-rest")[0], 0, 978.59, 0.2, 2.2);

    swapChapters(tl, "dark", s, 3);
    push(tl, q("screen-home"), q("screen-shopping"), 3);
    tl.fromTo(q("vale-split"), { scaleX: 0 }, { scaleX: 1, duration: 1, stagger: 0.2, ease: "editorial" }, 3.4)
      .to(darkPhone, { rotateY: 4 * m, duration: 3.2, ease: "editorial" }, 3)
      .fromTo(
        one("seller-card"),
        { y: () => depth() * 1.2, opacity: 0, rotateZ: 3 * m },
        { y: () => -depth() * 0.3, opacity: 1, rotateZ: 0, duration: 2.4 },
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
      .fromTo(one("light-web"), { scale: 0.92, transformOrigin: "left center" }, { scale: 1, duration: 2.4, ease: "editorial" }, 5.4)
      .fromTo(lightPhone, { y: 90, rotateY: -8 * m }, { y: -20, rotateY: 3 * m, duration: 5.6 }, 5.4)
      .fromTo(q("seg-thumb"), { xPercent: 0 }, { xPercent: 100, duration: 0.8, ease: "power2.inOut" }, 7.4);
    counter(tl, q("income-total")[0], 6240, 9880, 7.4, 0.8);

    swapChapters(tl, "light", s, 8.6);
    push(tl, q("screen-income"), q("screen-agenda"), 8.6);
    tl.fromTo(q("web-swap"), { opacity: 0, xPercent: 6 }, { opacity: 1, xPercent: 0, duration: 0.8, ease: "editorial" }, 8.4)
      .fromTo(q("agenda-dot"), { scale: 0 }, { scale: 1, duration: 0.5, stagger: 0.1, ease: "soft-elastic" }, 8.9)
      .fromTo(q("agenda-row"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.2, ease: "editorial" }, 9)
      .fromTo(one("forecast-light"), { y: 140, rotateZ: 3 * m, opacity: 0 }, { y: 0, rotateZ: 0, opacity: 1, duration: 1.4, ease: "editorial" }, 8.8)
      .fromTo(q("forecast-light-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, stagger: 0.2, ease: "editorial" }, 9.4);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} data-surface="dark">
      <Layer $bg={colors.canvasDark} data-surface="dark">
        <Split>
          <Copy>
            <Chapters>
              <Chapter>
                <Heading $ink={colors.inkLight} data-gsap="dark-a-title">
                  Organize a casa sem planilhas
                </Heading>
                <Lead $ink={colors.inkLightSoft} data-gsap="dark-a-text">
                  Salários, extras, contas compartilhadas e dívidas parceladas calculados automaticamente.
                </Lead>
              </Chapter>
              <Chapter aria-hidden>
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
            <WebBack $x="start" $y="start" $z={1}>
              <WebAppFrame screen="web-home-dark" theme="dark" data-gsap="dark-web" />
            </WebBack>
            <DesktopOnly $x="end" $y="center" $z={1}>
              <ForecastCard gsap="forecast-dark" width="clamp(170px, 17vw, 250px)" />
            </DesktopOnly>
            <Slot $x="center" $y="center" $z={2} data-gsap="dark-phone">
              <Tilt>
                <IPhone16Mockup theme="dark" onDark width="var(--phone-w)">
                  <PhoneScreen screen="mobile-home-dark" gsap="screen-home" fallback={<HomeScreen />} />
                  <PhoneScreen screen="mobile-compras-dark" gsap="screen-shopping" fallback={<ShoppingScreen />} />
                </IPhone16Mockup>
              </Tilt>
            </Slot>
            <Slot $x="start" $y="end" $z={3}>
              <SellerCard gsap="seller-card" width="clamp(165px, 19vw, 280px)" />
            </Slot>
          </Stage>
        </Split>
      </Layer>
      <Layer $bg={colors.canvas} data-surface="light" data-gsap="light-layer" style={{ clipPath: "circle(0% at 50% 94%)" }}>
        <Split>
          <Copy>
            <Chapters>
              <Chapter>
                <Heading $ink={colors.ink} data-gsap="light-a-title">
                  Pensado para o celular e para a web
                </Heading>
                <Lead $ink={colors.inkSoft} data-gsap="light-a-text">
                  Visual limpo no modo claro ou escuro, sincronizado entre o computador e o seu iPhone ou Android.
                </Lead>
              </Chapter>
              <Chapter aria-hidden>
                <Heading $ink={colors.ink} data-gsap="light-b-title">
                  Previsões claras, mês após mês
                </Heading>
                <Lead $ink={colors.inkSoft} data-gsap="light-b-text">
                  Veja hoje quanto vai sobrar nos próximos meses, acompanhe a Fita da Conta e decida sem sustos.
                </Lead>
              </Chapter>
            </Chapters>
            <Actions>
              <Button href={links.register}>Começar agora →</Button>
              <Button href={links.login} $variant="dark">
                Fazer login
              </Button>
            </Actions>
          </Copy>
          <Stage>
            <WebFront $x="start" $y="center" $z={1} data-gsap="light-web">
              <WebAppFrame screen="web-home-light" />
              <WebAppFrame screen="web-calculadora-light" data-gsap="web-swap" />
            </WebFront>
            <PhoneSlot $x="end" $y="end" $z={2} data-gsap="light-phone">
              <Tilt>
                <IPhone16Mockup theme="light" width="var(--phone-w)">
                  <PhoneScreen screen="mobile-entradas-light" gsap="screen-income" fallback={<IncomeScreen />} />
                  <PhoneScreen screen="mobile-agenda-light" gsap="screen-agenda" fallback={<AgendaScreen />} />
                </IPhone16Mockup>
              </Tilt>
            </PhoneSlot>
            <Slot $x="end" $y="end" $z={3}>
              <ForecastCard theme="light" gsap="forecast-light" width="clamp(150px, 16vw, 240px)" />
            </Slot>
          </Stage>
        </Split>
      </Layer>
    </Pinned>
  );
}
