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
  { name: "seus cartões", c: category.cards },
  { name: "quem te deve", c: category.receivable },
  { name: "suas vendas", c: category.seller },
];

const Row = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35em;
  padding: 96px 4vw 64px;
  font-family: ${fonts.serif};
  font-size: clamp(2rem, 3.6vw, 4.4rem);

  ${bp.mobile} {
    flex-direction: column;
    gap: 0.3em;
    padding: 88px 5vw 48px;
    font-size: clamp(2.3rem, 10.5vw, 3.2rem);
  }
`;

const Word = styled.p`
  flex-shrink: 0;
  font-size: 1em;
  line-height: 1.12;
  color: ${colors.inkLight};
  white-space: nowrap;
`;

const Pill = styled.div`
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  height: calc(1.12em + 0.28em);
  padding: 0.14em 0.65em;
  overflow: hidden;
  border-radius: 9999px;
  font-size: 0.92em;
  line-height: 1.12;
  will-change: width;
`;

const Item = styled.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.onCta};
  white-space: nowrap;

  > span {
    display: block;
  }
`;

export function Act6Roulette() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, m }) => {
    const pill = one("pill");
    const items = q("item");
    const labels = q("label");
    const width = (i: number) => {
      const pad = parseFloat(getComputedStyle(pill).paddingLeft) * 2;
      return Math.ceil(labels[i].offsetWidth + pad);
    };

    gsap.set(items, { yPercent: 110, autoAlpha: 0 });
    gsap.set(items[0], { yPercent: 0, autoAlpha: 1 });
    gsap.set(pill, { width: width(0), backgroundColor: modules[0].c });

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "200%") });

    tl.set(pill, { width: () => width(0) }, 0).fromTo(
      pill,
      { rotateX: 18 * m, scale: 0.94, transformPerspective: 1400 },
      { rotateX: 0, scale: 1, duration: 0.6, ease: "editorial" },
      0,
    );
    for (let i = 1; i < modules.length; i += 1) {
      const at = 0.3 + (i - 1);
      tl.to(pill, { width: () => width(i), backgroundColor: modules[i].c, duration: 0.6, ease: "power2.inOut" }, at)
        .to(items[i - 1], { yPercent: -110, autoAlpha: 0, duration: 0.55, ease: "power2.inOut" }, at)
        .fromTo(items[i], { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.55, ease: "power2.inOut" }, at + 0.05);
    }
    tl.to(one("row"), { autoAlpha: 0, y: -40, duration: 0.6, ease: "power2.in" }, modules.length - 0.4);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} data-surface="dark">
      <Row data-gsap="row">
        <Word>Organize</Word>
        <Pill data-gsap="pill" aria-label="Módulos do Bills">
          {modules.map((mod) => (
            <Item key={mod.name} data-gsap="item">
              <span data-gsap="label">{mod.name}</span>
            </Item>
          ))}
        </Pill>
        <Word>em um só lugar</Word>
      </Row>
    </Pinned>
  );
}
