import styled from "styled-components";
import { ImageSquare } from "@phosphor-icons/react";
import { hasScreen, screenFolder, screens, screenSrc, type ScreenKey } from "../config/screens";
import { ScreenLayer } from "./MockKit";

const Shot = styled.img<{ $crop: boolean }>`
  position: absolute;
  left: 0;
  top: ${({ $crop }) => ($crop ? "-6.6%" : "0")};
  display: block;
  width: 100%;
  height: ${({ $crop }) => ($crop ? "106.6%" : "100%")};
  object-fit: cover;
  object-position: top;
`;

const Pending = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  padding: 4em 1.4em 2em;
  text-align: center;
  background: var(--m-bg);
  color: var(--m-ink2);
  font-size: 0.82em;

  svg {
    width: 2em;
    height: 2em;
  }

  strong {
    color: var(--m-ink);
    font-weight: 600;
  }

  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.86em;
    word-break: break-all;
  }
`;

type Props = { screen: ScreenKey; gsap?: string; crop?: boolean };

export function PhoneShot({ screen, gsap, crop = false }: Props) {
  return (
    <ScreenLayer data-gsap={gsap}>
      {hasScreen(screen) ? (
        <Shot data-real $crop={crop} src={screenSrc(screen)} alt={screens[screen].alt} loading="lazy" decoding="async" />
      ) : (
        <Pending role="img" aria-label={screens[screen].alt}>
          <ImageSquare />
          <strong>Tela pendente</strong>
          <code>
            {screenFolder}/{screen}.png
          </code>
        </Pending>
      )}
    </ScreenLayer>
  );
}
