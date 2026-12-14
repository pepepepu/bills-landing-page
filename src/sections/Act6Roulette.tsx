import { useRef } from "react";
import styled from "styled-components";
import { gsap, pinned } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, category, colors, fonts } from "../styles/tokens";
import { Pinned } from "./shared";

const modules = [
  { name: "Entradas", c: category.income },
  { name: "Contas", c: category.bills },
  { name: "Dívidas", c: category.debts },
  { name: "Assinaturas", c: category.subscriptions },
  { name: "Compras", c: category.shopping },
  { name: "quem te deve", c: category.receivable },
  { name: "Modo Vendedor", c: category.seller },
];

const Row = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(20px, 3vw, 48px);
  padding: 96px 4vw 48px;

  ${bp.mobile} {
    flex-direction: column;
    gap: 22px;
  }
`;

const Word = styled.p`
  font-family: ${fonts.serif};
  font-size: clamp(2rem, 3.9vw, 4.6rem);
  line-height: 1.05;
  color: ${colors.inkLight};
  white-space: nowrap;
`;

const Card = styled.div`
  --item: clamp(3.4rem, 6vw, 5.4rem);
  position: relative;
  flex-shrink: 0;
  width: clamp(240px, 28vw, 440px);
  height: calc(var(--item) * 3);
  overflow: hidden;
  border-radius: 24px;
  isolation: isolate;
`;

const Tint = styled.span`
  position: absolute;
  inset: 0;
`;

const Track = styled.div`
  position: absolute;
  z-index: 1;
  top: var(--item);
  left: 0;
  right: 0;
`;

const Item = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--item);
  font-family: ${fonts.serif};
  font-size: clamp(1.8rem, 3.2vw, 3rem);
  line-height: 1;
  color: ${colors.onCta};
  white-space: nowrap;
`;

export function Act6Roulette() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, m }) => {
    const items = q("item");
    const tints = q("tint");
    const step = () => items[0].offsetHeight;

    gsap.set(items, { scale: 0.86, opacity: 0.32 });
    gsap.set(items[0], { scale: 1, opacity: 1 });
    gsap.set(tints, { opacity: 0 });
    gsap.set(tints[0], { opacity: 1 });

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "200%") });

    tl.fromTo(one("card"), { rotateX: 18 * m, scale: 0.94, transformPerspective: 1400 }, { rotateX: 0, scale: 1, duration: 0.6, ease: "editorial" }, 0);
    for (let i = 1; i < modules.length; i += 1) {
      const at = 0.3 + (i - 1);
      tl.to(one("track"), { y: () => -step() * i, duration: 0.7, ease: "power2.inOut" }, at)
        .to(tints[i], { opacity: 1, duration: 0.7, ease: "power2.inOut" }, at)
        .to(items[i], { scale: 1, opacity: 1, duration: 0.7, ease: "power2.inOut" }, at)
        .to(items[i - 1], { scale: 0.86, opacity: 0.32, duration: 0.7, ease: "power2.inOut" }, at);
    }
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} data-surface="dark">
      <Row>
        <Word>Organize</Word>
        <Card data-gsap="card" aria-label="Módulos do Bills">
          {modules.map((mod) => (
            <Tint key={mod.name} data-gsap="tint" style={{ background: mod.c }} />
          ))}
          <Track data-gsap="track">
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
