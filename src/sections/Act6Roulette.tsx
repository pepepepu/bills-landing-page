import { useRef } from "react";
import styled from "styled-components";
import { chrome } from "../lib/chrome";
import { end, gsap, pinned, words } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, category, colors, fonts } from "../styles/tokens";
import { plateColors } from "./Act5Fan";
import { Pinned } from "./shared";

const modules = [
  { name: "Entradas", c: category.income },
  { name: "Contas", c: category.bills },
  { name: "Dívidas", c: category.debts },
  { name: "Assinaturas", c: category.subscriptions },
  { name: "Compras", c: category.shopping },
  { name: "A receber", c: category.receivable },
  { name: "Modo Vendedor", c: category.seller },
];

const Row = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(20px, 3vw, 48px);
  padding: 0 4vw;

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

const Slot = styled.div`
  position: relative;
  display: grid;
  place-items: center;

  > * {
    grid-area: 1 / 1;
  }
`;

const Card = styled.div`
  --item: clamp(3.4rem, 6vw, 5.4rem);
  position: relative;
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

const Plate = styled.span`
  width: clamp(240px, 28vw, 440px);
  height: calc(clamp(3.4rem, 6vw, 5.4rem) * 3);
  border-radius: 24px;
`;

const scatter = [
  { x: -0.26, y: -0.24, r: -14 },
  { x: 0.26, y: -0.26, r: 11 },
  { x: -0.22, y: 0.26, r: 8 },
  { x: 0.24, y: 0.24, r: -9 },
];

export function Act6Roulette() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, m, isDesktop }) => {
    const items = q("item");
    const tints = q("tint");
    const plates = q("plate");
    const card = one("card");
    const left = words(one("word-left"));
    const right = words(one("word-right"));
    const step = () => items[0].offsetHeight;
    const spread = isDesktop ? 1 : 0.6;

    gsap.set(items, { scale: 0.86, opacity: 0.32 });
    gsap.set(items[0], { scale: 1, opacity: 1 });
    gsap.set(tints, { opacity: 0 });
    gsap.set(tints[0], { opacity: 1 });
    gsap.set(plates, { transformPerspective: 1400, force3D: true });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinned(root, "220%", { ...chrome("dark", "compact"), scrub: 0.8 }),
    });

    tl.addLabel("gather", 0);
    plates.forEach((plate, i) => {
      const s = scatter[i];
      tl.fromTo(
        plate,
        {
          x: () => s.x * window.innerWidth * spread,
          y: () => s.y * window.innerHeight,
          rotateZ: s.r * m,
          rotateY: s.r * 1.6 * m,
          scale: 0.7,
        },
        { x: 0, y: 0, rotateZ: 0, rotateY: 0, scale: 1, duration: 1.6, ease: "editorial" },
        "gather",
      );
    });
    tl.to(plates, { opacity: 0, duration: 0.4 }, "gather+=1.6")
      .fromTo(card, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.5, ease: "editorial" }, "gather+=1.4")
      .from(left, { yPercent: 115, rotateZ: 2 * m, opacity: 0, duration: 0.8, stagger: 0.05, ease: "editorial" }, "gather+=1.6")
      .from(right, { yPercent: 115, rotateZ: 2 * m, opacity: 0, duration: 0.8, stagger: 0.05, ease: "editorial" }, "gather+=1.75");

    tl.addLabel("spin", 2.8);
    for (let i = 1; i < modules.length; i += 1) {
      const at = `spin+=${(i - 1) * 1.15}`;
      tl.to(q("track")[0], { y: () => -step() * i, duration: 0.8, ease: "power2.inOut" }, at)
        .to(tints[i], { opacity: 1, duration: 0.8, ease: "power2.inOut" }, at)
        .to(items[i], { scale: 1, opacity: 1, duration: 0.8, ease: "power2.inOut" }, at)
        .to(items[i - 1], { scale: 0.86, opacity: 0.32, duration: 0.8, ease: "power2.inOut" }, at);
    }
    end(tl);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark}>
      <Row>
        <Word data-gsap="word-left">Organize</Word>
        <Slot>
          {plateColors.map((bg) => (
            <Plate key={bg} data-gsap="plate" style={{ background: bg }} />
          ))}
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
        </Slot>
        <Word data-gsap="word-right">em um só lugar</Word>
      </Row>
    </Pinned>
  );
}
