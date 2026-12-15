import { useCallback, useState } from "react";
import styled, { keyframes } from "styled-components";
import { ImageSquare } from "@phosphor-icons/react";
import { screenFolder, screens, screenSrc, useScreenStatus, type ScreenKey } from "../config/screens";
import { media } from "../styles/tokens";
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

const pulse = keyframes`
  from { opacity: 1; }
  to { opacity: 0.45; }
`;

export const Skeleton = styled.div<{ $done: boolean }>`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 4%;
  padding: 18% 7% 7%;
  background: var(--m-bg);
  opacity: ${({ $done }) => ($done ? 0 : 1)};
  transition: opacity 0.3s ease;
  pointer-events: none;

  i {
    display: block;
    border-radius: 0.8em;
    background: var(--m-fill);
    animation: ${pulse} 0.9s ease-in-out infinite alternate;
  }

  i:nth-child(1) { width: 46%; height: 3%; }
  i:nth-child(2) { height: 22%; }
  i:nth-child(3) { height: 9%; animation-delay: 0.15s; }
  i:nth-child(4) { height: 9%; animation-delay: 0.3s; }
  i:nth-child(5) { width: 70%; height: 9%; animation-delay: 0.45s; }

  @media ${media.reduced} {
    i { animation: none; }
  }
`;

export const SkeletonBlocks = ({ done }: { done: boolean }) => (
  <Skeleton $done={done} aria-hidden>
    <i />
    <i />
    <i />
    <i />
    <i />
  </Skeleton>
);

export function useShot(screen: ScreenKey) {
  const probe = useScreenStatus(screen);
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");
  const ref = useCallback((el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth > 0) setState("ready");
  }, []);
  return {
    missing: probe === "missing" || state === "missing",
    loaded: state === "ready",
    img: {
      ref,
      decoding: "async" as const,
      onLoad: () => setState("ready"),
      onError: () => setState("missing"),
      style: { opacity: state === "ready" ? 1 : 0, transition: "opacity 0.3s ease" },
    },
  };
}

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

type Props = { screen: ScreenKey; gsap?: string; crop?: boolean; eager?: boolean };

export function PhoneShot({ screen, gsap, crop = false, eager = false }: Props) {
  const shot = useShot(screen);
  return (
    <ScreenLayer data-gsap={gsap}>
      {!shot.missing ? (
        <>
          <Shot
            data-real
            $crop={crop}
            src={screenSrc(screen)}
            alt={screens[screen].alt}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            {...shot.img}
          />
          <SkeletonBlocks done={shot.loaded} />
        </>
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
