import { useRef } from "react";
import styled from "styled-components";
import { ForecastCard, SellerCard } from "../components/FloatCards";
import { IPhone16Mockup } from "../components/IPhone16Mockup";
import { PhoneShot } from "../components/PhoneScreen";
import { Tilt } from "../components/Tilt";
import { counter, depth, gsap, pinned, words } from "../lib/gsap";
import { useScene, type Scene } from "../hooks/useScene";
import { bp, colors, fonts } from "../styles/tokens";
import { Chapter, Chapters, Copy, Heading, Lead, Pinned, Split, Stage } from "./shared";

const hairline = "rgba(41, 40, 38, 0.12)";

const manifesto: { text: string; accent?: boolean }[] = [
  { text: "Finanças da casa não deveriam exigir planilhas, contas de cabeça nem cobranças constrangedoras. Com o" },
  { text: "bills.,", accent: true },
  { text: "cada entrada, parcela e divisão fica" },
  { text: "clara desde o primeiro dia do mês.", accent: true },
];

const pillars = [
  {
    index: "01",
    title: "Rateio proporcional à renda",
    text: "Cada morador contribui na medida exata do que ganha, sem cálculos manuais.",
  },
  {
    index: "02",
    title: "Previsão real dos próximos meses",
    text: "Saiba hoje o que sobra nos meses seguintes antes de assumir novas parcelas.",
  },
  {
    index: "03",
    title: "Vales separados do dinheiro",
    text: "Compras no vale-alimentação ou refeição nunca distorcem o saldo real do seu caixa.",
  },
];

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
  justify-content: space-between;
  gap: 40px;
  max-width: 1280px;
  margin: 0 auto;
  padding: clamp(112px, 16svh, 160px) 6vw clamp(40px, 7svh, 72px);
  color: ${colors.ink};

  ${bp.mobile} {
    gap: 28px;
    padding: 96px 22px 32px;
  }
`;

const Manifesto = styled.p`
  max-width: 28ch;
  font-family: ${fonts.serif};
  font-size: clamp(2rem, 3.6vw, 3.9rem);
  line-height: 1.16;
  letter-spacing: -0.015em;

  ${bp.mobile} {
    max-width: none;
    font-size: clamp(1.55rem, 6.4vw, 2.1rem);
    line-height: 1.2;
  }
`;

const Lit = styled.span<{ $accent?: boolean }>`
  color: ${({ $accent }) => ($accent ? colors.cta : colors.ink)};
  opacity: 0.16;
`;

const Pillars = styled.ol`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0 clamp(24px, 3vw, 48px);
  margin: 0;
  padding: 0;
  list-style: none;

  ${bp.mobile} {
    grid-template-columns: 1fr;
  }
`;

const Pillar = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  align-content: start;
  gap: 10px 14px;
  padding-top: 22px;

  ${bp.mobile} {
    gap: 4px 12px;
    padding: 14px 0;
  }
`;

const Rule = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: ${hairline};
  transform-origin: left center;
`;

const Index = styled.span`
  font-family: ${fonts.serif};
  font-size: 1rem;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
  color: ${colors.cta};
`;

const PillarTitle = styled.h3`
  font-family: ${fonts.serif};
  font-size: clamp(1.25rem, 1.7vw, 1.7rem);
  line-height: 1.15;
  color: ${colors.ink};

  ${bp.mobile} {
    font-size: 1.18rem;
  }
`;

const PillarText = styled.p`
  grid-column: 2;
  max-width: 34ch;
  font-size: clamp(0.95rem, 1.05vw, 1.05rem);
  line-height: 1.5;
  color: ${colors.inkSoft};

  ${bp.phone} {
    font-size: 0.9rem;
    line-height: 1.4;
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
    const lift = () => window.innerHeight * (isDesktop ? 0.18 : 0.1);
    const dark = prepare(s, "dark");
    const lit = q("lit");
    const pillarItems = q("pillar");

    depth(darkPhone, !isPhone);
    gsap.set(pillarItems, { autoAlpha: 0, y: 24 });
    gsap.set(q("rule"), { scaleX: 0 });

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "320%") });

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
      .to(lit, { opacity: 1, duration: 0.25, stagger: 0.09 }, 6.6)
      .to(q("rule"), { scaleX: 1, duration: 0.9, stagger: 0.25, ease: "editorial" }, 6.6 + lit.length * 0.09)
      .to(pillarItems, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "editorial" }, 6.8 + lit.length * 0.09)
      .to({}, { duration: 0.6 });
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
          <Manifesto>
            {manifesto.flatMap((part, p) =>
              part.text.split(" ").map((word, w) => (
                <Lit key={`${p}-${w}`} data-gsap="lit" $accent={part.accent}>
                  {word}{" "}
                </Lit>
              )),
            )}
          </Manifesto>
          <Pillars>
            {pillars.map((pillar) => (
              <Pillar key={pillar.index}>
                <Rule data-gsap="rule" aria-hidden />
                <Index data-gsap="pillar">{pillar.index}</Index>
                <PillarTitle data-gsap="pillar">{pillar.title}</PillarTitle>
                <PillarText data-gsap="pillar">{pillar.text}</PillarText>
              </Pillar>
            ))}
          </Pillars>
        </Editorial>
      </Layer>
    </Pinned>
  );
}
