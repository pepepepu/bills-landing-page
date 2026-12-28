import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import { links } from "../config/links";
import { smoothTo } from "../lib/scroll";
import { watchSurface } from "../lib/tone";
import { bp, colors } from "../styles/tokens";
import { BillsLogo } from "./BillsLogo";

const Bar = styled.header`
  position: fixed;
  z-index: 100;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: transparent;
  border-bottom: none;
  box-shadow: none;
  backdrop-filter: none;
  color: ${colors.ink};

  transition: background-color 0.25s ease, box-shadow 0.25s ease;

  &[data-tone="dark"] {
    color: ${colors.inkLight};
  }

  &[data-solid="true"] {
    background: ${colors.canvas};
    box-shadow: 0 1px 0 ${colors.line};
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
  display: inline-flex;
  flex-shrink: 0;
  color: ${colors.ink};

  [data-tone="dark"] & {
    color: ${colors.inkLight};
  }

  svg {
    display: block;
    height: 26px;
    width: auto;
  }

  ${bp.phone} {
    svg {
      height: 22px;
    }
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;

  ${bp.phone} {
    gap: 6px;
  }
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
  border: 1px solid rgba(41, 40, 38, 0.32);
  font-size: 0.88rem;
  font-weight: 600;
  white-space: nowrap;

  &:hover {
    border-color: ${colors.ink};
  }

  ${bp.phone} {
    height: 34px;
    padding: 0 12px;
    font-size: 0.84rem;
  }

  [data-tone="dark"] & {
    border-color: rgba(245, 244, 239, 0.36);
  }

  [data-tone="dark"] &:hover {
    border-color: ${colors.inkLight};
  }
`;

const Primary = styled(Secondary)`
  border-color: ${colors.cta};
  background: ${colors.cta};
  color: ${colors.onCta};

  &:hover,
  [data-tone="dark"] &,
  [data-tone="dark"] &:hover {
    border-color: ${colors.cta};
  }

  &:hover {
    background: ${colors.ctaHover};
  }
`;

const Demo = styled(Secondary)`
  ${bp.mobile} {
    display: none;
  }
`;

export function Header() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => (ref.current ? watchSurface(ref.current) : undefined), []);

  return (
    <Bar ref={ref} data-tone="light">
      <Inner>
        <Home href="#top" onClick={smoothTo("#top")} aria-label="Bills, voltar ao topo">
          <BillsLogo />
        </Home>
        <Nav aria-label="Principal">
          <Install href={links.install} onClick={smoothTo(links.install)}>
            Como instalar
          </Install>
          <Demo href={links.demo}>Ver demonstração</Demo>
          <Secondary href={links.login}>Entrar</Secondary>
          <Primary href={links.register}>Criar conta</Primary>
        </Nav>
      </Inner>
    </Bar>
  );
}
