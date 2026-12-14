import { useRef } from "react";
import styled from "styled-components";
import { Actions, Button } from "../components/Button";
import { ForecastCard } from "../components/FloatCards";
import { IPhone16Mockup } from "../components/IPhone16Mockup";
import { AgendaScreen, IncomeScreen } from "../components/screens";
import { Tilt } from "../components/Tilt";
import { WebMockup } from "../components/WebMockup";
import { links } from "../config/links";
import { chrome } from "../lib/chrome";
import { counter, end, gsap, pinned, words } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, colors } from "../styles/tokens";
import { Chapter, Chapters, Copy, Heading, Lead, Pinned, Split, Stage } from "./shared";

const Web = styled.div`
  justify-self: start;
  width: 94%;
  z-index: 1;

  ${bp.mobile} {
    align-self: start;
    width: 100%;
  }
`;

const Phone = styled.div`
  justify-self: end;
  align-self: end;
  margin-right: 12%;
  z-index: 2;

  ${bp.mobile} {
    margin-right: 6%;
  }
`;

const Floating = styled.div`
  justify-self: end;
  align-self: end;
  margin-bottom: 4%;
  z-index: 3;
`;

export function Act4Showcase() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, m }) => {
    const aTitle = words(one("a-title"));
    const aText = words(one("a-text"));
    const bTitle = words(one("b-title"));
    const bText = words(one("b-text"));
    const phone = one("phone");

    gsap.set(phone, { transformPerspective: 1400, force3D: true });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinned(root, "180%", chrome("light", "compact")),
    });

    tl.addLabel("chapterA", 0)
      .fromTo(one("web"), { scale: 0.92, transformOrigin: "left center" }, { scale: 1, duration: 3, ease: "editorial" }, "chapterA")
      .fromTo(q("web-bar"), { scaleY: 0 }, { scaleY: 1, duration: 1.6, stagger: 0.12, ease: "editorial" }, "chapterA+=0.4")
      .fromTo(q("tape-row"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.35, ease: "editorial" }, "chapterA+=1.2")
      .fromTo(phone, { y: 90, rotateY: -8 * m }, { y: -30, rotateY: 3 * m, duration: 10 }, "chapterA")
      .fromTo(one("seg-thumb"), { xPercent: 0 }, { xPercent: 100, duration: 1, ease: "power2.inOut" }, "chapterA+=2.2");
    counter(tl, one("income-total"), 6240, 9880, "chapterA+=2.2", 1);

    tl.addLabel("swap", 5)
      .to(aTitle, { yPercent: -105, duration: 0.8, stagger: 0.04 }, "swap-=0.5")
      .to(aText, { yPercent: -105, duration: 0.7, stagger: 0.008 }, "swap-=0.45")
      .fromTo(bTitle, { yPercent: 105, rotateZ: 2 * m }, { yPercent: 0, rotateZ: 0, duration: 0.8, stagger: 0.04, ease: "editorial" }, "swap+=0.1")
      .fromTo(bText, { yPercent: 105 }, { yPercent: 0, duration: 0.7, stagger: 0.008, ease: "editorial" }, "swap+=0.2")
      .fromTo(one("screen-income"), { xPercent: 0 }, { xPercent: -100, duration: 0.9, ease: "power2.inOut" }, "swap-=0.3")
      .fromTo(one("screen-agenda"), { xPercent: 100 }, { xPercent: 0, duration: 0.9, ease: "power2.inOut" }, "swap-=0.3")
      .fromTo(q("agenda-dot"), { scale: 0 }, { scale: 1, duration: 0.6, stagger: 0.12, ease: "soft-elastic" }, "swap+=0.6")
      .fromTo(q("agenda-row"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.25, ease: "editorial" }, "swap+=0.8")
      .fromTo(
        one("forecast-card"),
        { y: 140, rotateZ: 3 * m, opacity: 0 },
        { y: 0, rotateZ: 0, opacity: 1, duration: 1.8, ease: "editorial" },
        "swap+=0.6",
      )
      .fromTo(q("forecast-card-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.8, stagger: 0.2, ease: "editorial" }, "swap+=1.4");
    end(tl);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvas}>
      <Split>
        <Copy>
          <Chapters>
            <Chapter>
              <Heading $ink={colors.ink} data-gsap="a-title">
                Pensado para o celular e para a web
              </Heading>
              <Lead $ink={colors.inkSoft} data-gsap="a-text">
                Visual limpo no modo claro ou escuro, sincronizado entre o computador e o seu iPhone ou Android.
              </Lead>
            </Chapter>
            <Chapter aria-hidden>
              <Heading $ink={colors.ink} data-gsap="b-title">
                Previsões claras, mês após mês
              </Heading>
              <Lead $ink={colors.inkSoft} data-gsap="b-text">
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
          <Web>
            <WebMockup data-gsap="web" />
          </Web>
          <Phone data-gsap="phone">
            <Tilt>
              <IPhone16Mockup theme="light" width="var(--phone-w)">
                <IncomeScreen />
                <AgendaScreen />
              </IPhone16Mockup>
            </Tilt>
          </Phone>
          <Floating>
            <ForecastCard theme="light" gsap="forecast-card" width="clamp(165px, 17vw, 250px)" />
          </Floating>
        </Stage>
      </Split>
    </Pinned>
  );
}
