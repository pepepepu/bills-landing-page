import { useRef } from "react";
import styled from "styled-components";
import { gsap, pinned } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, category, colors, fonts } from "../styles/tokens";
import { Pinned } from "./shared";

const modules = [
  { name: "suas entradas", c: category.income },
  { name: "suas contas", c: category.bills },
  { name: "suas dívidas", c: category.debts },
  { name: "suas assinaturas", c: category.subscriptions },
  { name: "suas compras", c: category.shopping },
  { name: "quem te deve", c: category.receivable },
  { name: "suas vendas", c: category.seller },
];

const Row = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.42em;
  padding: 96px 4vw 64px;
  font-family: ${fonts.serif};
  font-size: clamp(2rem, 3.4vw, 4.2rem);

  ${bp.mobile} {
    flex-direction: column;
    gap: 0.36em;
    padding: 88px 5vw 48px;
    font-size: clamp(2.3rem, 10vw, 3.2rem);
  }
`;

const Word = styled.p`
  font-size: 1em;
  line-height: 1.1;
  color: ${colors.inkLight};
  white-space: nowrap;
`;

const Card = styled.div`
  position: relative;
  flex-shrink: 0;
  width: min(90vw, 10.4em);
  height: 1.7em;
  overflow: hidden;
  border-radius: 16px;
  isolation: isolate;
  font-size: 0.88em;
`;

const Tint = styled.span`
  position: absolute;
  inset: 0;
`;

const Track = styled.div`
  position: absolute;
  z-index: 1;
  inset: 0;
`;

const Item = styled.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.5em;
  line-height: 1.1;
  color: ${colors.onCta};
  white-space: nowrap;
`;

export function Act6Roulette() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, m }) => {
    const items = q("item");
    const tints = q("tint");

    gsap.set(items, { yPercent: 110, autoAlpha: 0 });
    gsap.set(items[0], { yPercent: 0, autoAlpha: 1 });
    gsap.set(tints, { opacity: 0 });
    gsap.set(tints[0], { opacity: 1 });

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "200%") });

    tl.fromTo(one("card"), { rotateX: 18 * m, scale: 0.94, transformPerspective: 1400 }, { rotateX: 0, scale: 1, duration: 0.6, ease: "editorial" }, 0);
    for (let i = 1; i < modules.length; i += 1) {
      const at = 0.3 + (i - 1);
      tl.to(items[i - 1], { yPercent: -110, autoAlpha: 0, duration: 0.6, ease: "power2.inOut" }, at)
        .fromTo(items[i], { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: "power2.inOut" }, at + 0.08)
        .to(tints[i], { opacity: 1, duration: 0.6, ease: "power2.inOut" }, at);
    }
    tl.to(one("row"), { autoAlpha: 0, y: -40, duration: 0.6, ease: "power2.in" }, modules.length - 0.4);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} data-surface="dark">
      <Row data-gsap="row">
        <Word>Organize</Word>
        <Card data-gsap="card" aria-label="Módulos do Bills">
          {modules.map((mod) => (
            <Tint key={mod.name} data-gsap="tint" style={{ background: mod.c }} />
          ))}
          <Track>
            {modules.map((mod) => (
              <Item key={mod.name} data-gsap="item">
                {mod.name}
              </Item>
            ))}
          </Track>
        </Card>
        <Word>em um só lugar</Word>
      </Row>
    </Pinned>
  );
}
