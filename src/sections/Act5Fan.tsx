import { useRef } from "react";
import styled from "styled-components";
import { BillsMark } from "../components/BillsMark";
import { chrome } from "../lib/chrome";
import { end, gsap, pinned, words } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { category, colors } from "../styles/tokens";
import { Center, Display, Dot, Pinned } from "./shared";

export const plateColors = [category.income, category.bills, colors.canvas, colors.accent];

const Plate = styled.div<{ $bg: string; $z: number }>`
  display: grid;
  place-items: center;
  width: clamp(180px, 22vw, 300px);
  aspect-ratio: 4 / 5;
  border-radius: 24px;
  background: ${({ $bg }) => $bg};
  z-index: ${({ $z }) => $z};
`;

const Question = styled.p`
  align-self: end;
  margin-bottom: 15svh;
  z-index: 6;
  padding: 0 24px;
  font-size: clamp(1.05rem, 1.6vw, 1.35rem);
  font-weight: 500;
  text-align: center;
  color: ${colors.inkLight};
`;

const Message = styled.div`
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 0 24px;
  pointer-events: none;

  p {
    font-size: clamp(1rem, 1.5vw, 1.3rem);
    color: ${colors.inkLightSoft};
    text-align: center;
  }
`;

const fan = [
  { x: -0.3, y: -0.2, z: -60, rx: 10, ry: 24, rz: -14 },
  { x: 0.3, y: -0.22, z: -120, rx: -8, ry: -26, rz: 11 },
  { x: -0.27, y: 0.24, z: 40, rx: -12, ry: 18, rz: 8 },
  { x: 0.29, y: 0.23, z: -20, rx: 12, ry: -20, rz: -9 },
];

export function Act5Fan() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, isDesktop, m }) => {
    const plates = q("plate");
    const spreadX = isDesktop ? 1 : 0.62;
    const spreadY = isDesktop ? 1 : 1.25;
    const subtitle = words(one("auto-sub"));

    gsap.set(plates, { transformPerspective: 1400, transformStyle: "preserve-3d", force3D: true });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinned(root, "140%", chrome("dark", "compact")),
    });

    tl.addLabel("card", 0)
      .fromTo(plates, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, ease: "editorial" }, "card")
      .fromTo(one("question"), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "editorial" }, "card+=0.8");

    tl.addLabel("fan", 3.8).to(one("question"), { y: 20, opacity: 0, duration: 0.8 }, "fan");
    plates.forEach((plate, i) => {
      const p = fan[i];
      tl.to(
        plate,
        {
          x: () => p.x * window.innerWidth * spreadX,
          y: () => p.y * window.innerHeight * spreadY,
          z: p.z * m,
          rotateX: p.rx * m,
          rotateY: p.ry * m,
          rotateZ: p.rz * m,
          scale: isDesktop ? 0.9 : 0.62,
          duration: 3.4,
          ease: "editorial",
        },
        `fan+=${0.3 + i * 0.12}`,
      );
    });
    tl.fromTo(one("auto-title"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.2, ease: "editorial" }, "fan+=1")
      .from(subtitle, { yPercent: 115, opacity: 0, duration: 1, stagger: 0.05, ease: "editorial" }, "fan+=2.2");
    end(tl);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark}>
      <Center>
        {plateColors.map((bg, i) => (
          <Plate key={bg} $bg={bg} $z={i === 2 ? 4 : i} data-gsap="plate">
            {i === 2 && <BillsMark size="clamp(84px, 9vw, 120px)" />}
          </Plate>
        ))}
        <Question data-gsap="question">O que mantém toda a casa em sintonia?</Question>
        <Message>
          <Display data-gsap="auto-title">
            Tudo automático<Dot>.</Dot>
          </Display>
          <p data-gsap="auto-sub">Sem fórmulas quebradas. Sem cobrar ninguém no papel.</p>
        </Message>
      </Center>
    </Pinned>
  );
}
