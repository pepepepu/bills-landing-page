import { useRef } from "react";
import styled from "styled-components";
import { Actions, Button } from "../components/Button";
import { AgendaCard, ForecastCard, SellerCard } from "../components/FloatCards";
import { IPhone16Mockup } from "../components/IPhone16Mockup";
import { HomeScreen, ShoppingScreen } from "../components/screens";
import { Tilt } from "../components/Tilt";
import { links } from "../config/links";
import { chrome } from "../lib/chrome";
import { counter, end, gsap, pinned, words } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, colors } from "../styles/tokens";
import { Chapter, Chapters, Copy, Heading, Lead, Pinned, Split, Stage } from "./shared";

const Layer = styled.div<{ $x: string; $y: string; $z: number }>`
  justify-self: ${({ $x }) => $x};
  align-self: ${({ $y }) => $y};
  z-index: ${({ $z }) => $z};
`;

const Back = styled(Layer)`
  ${bp.mobile} {
    display: none;
  }
`;

const Phone = styled.div`
  z-index: 2;
`;

export function Act2Split() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, m, isDesktop }) => {
    const aTitle = words(one("a-title"));
    const aText = words(one("a-text"));
    const bTitle = words(one("b-title"));
    const bText = words(one("b-text"));
    const phone = one("phone");
    const depth = () => window.innerHeight * (isDesktop ? 0.22 : 0.12);

    gsap.set(phone, { transformPerspective: 1400, transformStyle: "preserve-3d", force3D: true });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinned(root, "180%", chrome("dark", "compact")),
    });

    tl.addLabel("chapterA", 0)
      .fromTo(phone, { y: 60, rotateY: -10 * m }, { y: 0, rotateY: -3 * m, duration: 5, ease: "editorial" }, "chapterA")
      .fromTo(q("home-row"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1, stagger: 0.3, ease: "editorial" }, "chapterA+=0.6")
      .fromTo(one("agenda-card"), { y: () => depth() * 1.4, rotateZ: -3 * m }, { y: () => -depth() * 1.4, rotateZ: 1 * m, duration: 10 }, "chapterA")
      .fromTo(one("forecast-card"), { y: () => depth() * 0.9 }, { y: () => -depth() * 0.9, duration: 10 }, "chapterA")
      .fromTo(q("forecast-card-bar"), { scaleX: 0 }, { scaleX: 1, duration: 2.4, stagger: 0.25, ease: "editorial" }, "chapterA+=1");
    counter(tl, one("home-rest"), 0, 978.59, "chapterA+=0.4", 3);

    tl.addLabel("swap", 5)
      .to(aTitle, { yPercent: -105, duration: 0.8, stagger: 0.04 }, "swap-=0.5")
      .to(aText, { yPercent: -105, duration: 0.7, stagger: 0.008 }, "swap-=0.45")
      .fromTo(bTitle, { yPercent: 105, rotateZ: 2 * m }, { yPercent: 0, rotateZ: 0, duration: 0.8, stagger: 0.04, ease: "editorial" }, "swap+=0.1")
      .fromTo(bText, { yPercent: 105 }, { yPercent: 0, duration: 0.7, stagger: 0.008, ease: "editorial" }, "swap+=0.2")
      .fromTo(one("screen-home"), { xPercent: 0 }, { xPercent: -100, duration: 0.9, ease: "power2.inOut" }, "swap-=0.3")
      .fromTo(one("screen-shopping"), { xPercent: 100 }, { xPercent: 0, duration: 0.9, ease: "power2.inOut" }, "swap-=0.3")
      .fromTo(q("vale-split"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, stagger: 0.2, ease: "editorial" }, "swap+=0.5")
      .to(phone, { rotateY: 4 * m, duration: 5, ease: "editorial" }, "swap")
      .fromTo(
        one("seller-card"),
        { y: () => depth() * 1.2, opacity: 0, rotateZ: 3 * m },
        { y: () => -depth() * 0.35, opacity: 1, rotateZ: 0, duration: 5 },
        "swap",
      )
      .fromTo(one("parcel-fill"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "editorial" }, "swap+=1");
    counter(tl, one("parcel-count"), 0, 2, "swap+=1", 1.4, (v) => `${Math.round(v)}/6 pagas`);

    const reveal = () => -one("swipe-actions").offsetWidth;
    tl.to(one("swipe-row"), { x: reveal, duration: 1, ease: "power2.inOut" }, "swap+=2.2")
      .to(one("swipe-row"), { x: 0, duration: 1, ease: "power2.inOut" }, "swap+=3.6");
    end(tl);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark}>
      <Split>
        <Copy>
          <Chapters>
            <Chapter>
              <Heading $ink={colors.inkLight} data-gsap="a-title">
                Organize a casa sem planilhas
              </Heading>
              <Lead $ink={colors.inkLightSoft} data-gsap="a-text">
                Salários, extras, contas compartilhadas e dívidas parceladas calculados automaticamente.
              </Lead>
            </Chapter>
            <Chapter aria-hidden>
              <Heading $ink={colors.inkLight} data-gsap="b-title">
                Divisão justa e controle real
              </Heading>
              <Lead $ink={colors.inkLightSoft} data-gsap="b-text">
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
          <Back $x="start" $y="start" $z={1}>
            <AgendaCard gsap="agenda-card" width="clamp(200px, 17vw, 250px)" />
          </Back>
          <Layer $x="end" $y="center" $z={1}>
            <ForecastCard gsap="forecast-card" width="clamp(150px, 18vw, 260px)" />
          </Layer>
          <Phone data-gsap="phone">
            <Tilt>
              <IPhone16Mockup theme="dark" onDark width="var(--phone-w)">
                <HomeScreen />
                <ShoppingScreen />
              </IPhone16Mockup>
            </Tilt>
          </Phone>
          <Layer $x="start" $y="end" $z={3}>
            <SellerCard gsap="seller-card" width="clamp(165px, 19vw, 280px)" />
          </Layer>
        </Stage>
      </Split>
    </Pinned>
  );
}

