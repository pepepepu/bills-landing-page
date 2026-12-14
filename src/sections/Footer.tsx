import { useRef, type MouseEvent } from "react";
import styled from "styled-components";
import { ArrowUpRight, Briefcase, GithubLogo } from "@phosphor-icons/react";
import { Wordmark } from "../components/Wordmark";
import { links } from "../config/links";
import { gsap } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, colors } from "../styles/tokens";

const Foot = styled.footer`
  padding: 0 6vw 36px;
  background: ${colors.canvas};
  color: ${colors.ink};

  ${bp.mobile} {
    padding: 0 22px 32px;
  }
`;

const Main = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 48px 0 40px;
  border-top: 1px solid ${colors.line};
`;

const Brand = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  > span:first-child {
    font-size: 2rem;
  }

  p {
    color: ${colors.inkSoft};
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
  font-weight: 600;

  a:hover {
    color: ${colors.cta};
  }
`;

const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-top: 22px;
  border-top: 1px solid ${colors.line};
  font-size: 0.92rem;
  color: ${colors.inkSoft};
`;

const Social = styled.div`
  display: flex;
  gap: 18px;

  a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
    color: ${colors.ink};
  }

  a:hover {
    color: ${colors.cta};
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

const smooth = (target: "top" | string) => (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = target === "top" ? null : document.querySelector(target);
  const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
};

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, reduced }) => {
    if (reduced) return;
    gsap.from(q("foot"), {
      y: 24,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: "editorial",
      scrollTrigger: { trigger: root, start: "top 92%", once: true },
    });
  });

  return (
    <Foot ref={ref}>
      <Main>
        <Brand data-gsap="foot">
          <Wordmark />
          <p>As contas? Deixa com o Bills.</p>
        </Brand>
        <Nav data-gsap="foot" aria-label="Links rápidos">
          <a href={links.register}>Criar conta</a>
          <a href={links.login}>Entrar</a>
          <a href={links.install} onClick={smooth(links.install)}>
            Como instalar
          </a>
          <a href="#top" onClick={smooth("top")}>
            Voltar ao topo
          </a>
        </Nav>
      </Main>
      <Bottom data-gsap="foot">
        <span>Desenvolvido por pedro paulo :p</span>
        <Social>
          <a href={links.portfolio} target="_blank" rel="noopener noreferrer">
            <Briefcase weight="bold" /> Portfólio <ArrowUpRight />
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            <GithubLogo weight="bold" /> GitHub <ArrowUpRight />
          </a>
        </Social>
      </Bottom>
    </Foot>
  );
}
