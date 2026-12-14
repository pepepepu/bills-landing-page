import { useLayoutEffect, useRef, useState } from "react";
import styled from "styled-components";
import { links } from "../config/links";
import { subscribeDock, type DockMode } from "../lib/chrome";
import { Flip, gsap, ScrollTrigger } from "../lib/gsap";
import { colors } from "../styles/tokens";
import { BillsMark } from "./BillsMark";
import { Button } from "./Button";

type Visual = Exclude<DockMode, "hidden">;

const Wrap = styled.div`
  position: fixed;
  z-index: 90;
  left: 0;
  right: 0;
  bottom: 20px;
  display: flex;
  justify-content: center;
  pointer-events: none;
`;

const Body = styled.nav`
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: ${colors.surface};
  border: 1px solid ${colors.line};
  box-shadow: 0 12px 32px rgba(18, 18, 17, 0.16);
`;

const Group = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Meter = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 14px 0 2px;
  font-size: 1rem;
`;

const Track = styled.span`
  display: block;
  width: 150px;
  height: 4px;
  border-radius: 999px;
  background: ${colors.line};
  overflow: hidden;
`;

const Bar = styled.span`
  display: block;
  height: 100%;
  background: ${colors.cta};
  transform-origin: left center;
  transform: scaleX(0);
`;

export function Dock() {
  const wrap = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const visualRef = useRef<Visual>("hero");
  const [visual, setVisual] = useState<Visual>("hero");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(wrap.current, { yPercent: 160, opacity: 0, duration: 1.3, delay: 0.9, ease: "soft-elastic" });
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (bar.current) gsap.set(bar.current, { scaleX: self.progress });
        },
      });
    });
    const unsubscribe = subscribeDock((mode) => {
      const hidden = mode === "hidden";
      gsap.to(wrap.current, {
        yPercent: hidden ? 140 : 0,
        opacity: hidden ? 0 : 1,
        duration: 0.6,
        ease: hidden ? "power2.in" : "editorial",
        overwrite: "auto",
      });
      if (hidden || mode === visualRef.current || !body.current) return;
      flipState.current = Flip.getState(body.current);
      visualRef.current = mode;
      setVisual(mode);
    });
    return () => {
      unsubscribe();
      ctx.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state || !body.current) return;
    flipState.current = null;
    Flip.from(state, { duration: 0.75, ease: "soft-elastic" });
    gsap.fromTo(
      body.current.querySelectorAll("[data-dock-item]"),
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, delay: 0.12, stagger: 0.06, ease: "editorial" },
    );
  }, [visual]);

  const compact = visual === "compact";

  return (
    <Wrap ref={wrap}>
      <Body ref={body} aria-label="Acesso rápido">
        {compact ? (
          <Meter data-dock-item>
            <BillsMark size="34px" bg={colors.ink} ink={colors.canvas} />
            <Track>
              <Bar ref={bar} />
            </Track>
          </Meter>
        ) : (
          <Group>
            <Button data-dock-item href={links.login} $variant="ghost" $small>
              Entrar
            </Button>
            <Button data-dock-item href={links.register} $small>
              {visual === "hero" ? "Começar grátis →" : "Criar conta grátis →"}
            </Button>
          </Group>
        )}
      </Body>
    </Wrap>
  );
}
