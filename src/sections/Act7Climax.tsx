import { useRef } from "react";
import styled from "styled-components";
import { Actions, Button } from "../components/Button";
import { IPhone16Mockup } from "../components/IPhone16Mockup";
import { PhoneShot } from "../components/PhoneScreen";
import { WebAppFrame } from "../components/WebAppFrame";
import { links } from "../config/links";
import { depth, gsap, pinned, words } from "../lib/gsap";
import { useScene } from "../hooks/useScene";
import { bp, colors } from "../styles/tokens";
import { Display, Pinned } from "./shared";

const Title = styled(Display)`
  font-size: clamp(3rem, 8vw, 8rem);
  line-height: 1.08;

  ${bp.phone} {
    font-size: clamp(2.8rem, 14vw, 4rem);
  }
`;

const Column = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  padding: clamp(136px, 18svh, 200px) 24px 0;
  text-align: center;

  ${bp.mobile} {
    padding-top: clamp(120px, 17svh, 160px);
    gap: 16px;
  }
`;

const Sub = styled.p`
  max-width: 40ch;
  font-size: clamp(1rem, 1.4vw, 1.2rem);
  color: ${colors.inkLightSoft};
`;

const Scene3D = styled.div`
  position: relative;
  flex: 1;
  width: min(940px, 92vw);
  margin-top: 18px;
`;

const Web = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 84%;
`;

const Phone = styled.div`
  position: absolute;
  top: 8%;
  right: 0;
  --phone-w: min(240px, 24vw);

  ${bp.mobile} {
    --phone-w: 30vw;
  }
`;

export function Act7Climax() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, one, m, isPhone }) => {
    const title = words(one("final-title"));
    const web = one("final-web");
    const phone = one("final-phone");

    depth([web, phone], !isPhone);

    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "90%") });

    tl.from(title, { yPercent: 115, rotateZ: 2 * m, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "editorial" }, 0)
      .from(one("final-sub"), { y: 20, opacity: 0, duration: 0.8, ease: "editorial" }, 0.4)
      .from(one("final-actions"), { y: 20, opacity: 0, duration: 0.8, ease: "editorial" }, 0.6)
      .fromTo(web, { y: () => window.innerHeight * 0.3, rotateX: 30 * m, rotateZ: -4 * m }, { y: 0, rotateX: 14 * m, rotateZ: -2 * m, duration: 2.4, ease: "editorial" }, 0)
      .fromTo(phone, { y: () => window.innerHeight * 0.45, rotateY: -16 * m, rotateZ: 4 * m }, { y: 0, rotateY: -6 * m, rotateZ: 2 * m, duration: 2.4, ease: "editorial" }, 0);
  });

  return (
    <Pinned ref={ref} $bg={colors.canvasDark} data-surface="dark">
      <Column>
        <Title data-gsap="final-title">
          sua casa em dia<span style={{ color: colors.accent }}>.</span>
        </Title>
        <Sub data-gsap="final-sub">Crie sua conta grátis e veja o mês inteiro organizado em minutos.</Sub>
        <Actions data-gsap="final-actions" style={{ justifyContent: "center" }}>
          <Button href={links.register}>Criar conta grátis →</Button>
          <Button href={links.login} $variant="light">
            Entrar
          </Button>
        </Actions>
        <Scene3D>
          <Web data-gsap="final-web">
            <WebAppFrame screen="web-home-dark" theme="dark" />
          </Web>
          <Phone data-gsap="final-phone">
            <IPhone16Mockup theme="light" onDark width="var(--phone-w)">
              <PhoneShot screen="mobile-home-light" />
            </IPhone16Mockup>
          </Phone>
        </Scene3D>
      </Column>
    </Pinned>
  );
}
