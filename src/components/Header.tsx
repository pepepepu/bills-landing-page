import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import { links } from "../config/links";
import { smoothTo } from "../lib/scroll";
import { watchSurface } from "../lib/tone";
import { bp, colors } from "../styles/tokens";
import { Wordmark } from "./Wordmark";

const Bar = styled.header`
  position: fixed;
  z-index: 100;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: rgba(250, 249, 241, 0.88);
  border-bottom: 1px solid ${colors.line};
  color: ${colors.ink};
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);

  &[data-tone="dark"] {
    background: rgba(18, 18, 17, 0.86);
    border-bottom-color: ${colors.lineDark};
    color: ${colors.inkLight};
  }
`;

const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 6vw;

  ${bp.mobile} {
    padding: 0 16px;
  }
`;

const Home = styled.a`
  font-size: 1.55rem;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Install = styled.a`
  padding: 0 10px;
  font-size: 0.9rem;
  font-weight: 500;
  opacity: 0.78;

  &:hover {
    opacity: 1;
  }

  ${bp.mobile} {
    display: none;
  }
`;

const Secondary = styled.a`
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid ${colors.line};
  font-size: 0.88rem;
  font-weight: 600;

  [data-tone="dark"] & {
    border-color: ${colors.lineDark};
  }
`;

const Primary = styled(Secondary)`
  border-color: ${colors.cta};
  background: ${colors.cta};
  color: ${colors.onCta};

  [data-tone="dark"] & {
    border-color: ${colors.cta};
  }

  &:hover {
    background: ${colors.ctaHover};
  }
`;

export function Header() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => (ref.current ? watchSurface(ref.current) : undefined), []);

  return (
    <Bar ref={ref} data-tone="light">
      <Inner>
        <Home href="#top" onClick={smoothTo("#top")} aria-label="Bills, voltar ao topo">
          <Wordmark />
        </Home>
        <Nav aria-label="Principal">
          <Install href={links.install} onClick={smoothTo(links.install)}>
            Como instalar
          </Install>
          <Secondary href={links.login}>Entrar</Secondary>
          <Primary href={links.register}>Criar conta</Primary>
        </Nav>
      </Inner>
    </Bar>
  );
}
