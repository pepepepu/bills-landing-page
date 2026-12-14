import type { ReactNode } from "react";
import styled from "styled-components";
import { hasScreen, screens, screenSrc, type ScreenKey } from "../config/screens";
import { ScreenLayer } from "./MockKit";

const Shot = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
`;

export function PhoneScreen({ screen, gsap, fallback }: { screen: ScreenKey; gsap: string; fallback: ReactNode }) {
  if (!hasScreen(screen)) return <>{fallback}</>;
  return (
    <ScreenLayer data-gsap={gsap}>
      <Shot src={screenSrc(screen)} alt={screens[screen].alt} loading="lazy" decoding="async" />
    </ScreenLayer>
  );
}
