import styled from "styled-components";
import { bp, colors, fonts } from "../styles/tokens";

export const Pinned = styled.section<{ $bg: string }>`
  position: relative;
  height: 100vh;
  height: 100svh;
  overflow: clip;
  background: ${({ $bg }) => $bg};
`;

export const Split = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  align-items: center;
  gap: 4vw;
  padding: 112px 6vw 64px;
  --phone-w: min(290px, 29svh);

  ${bp.mobile} {
    grid-template-columns: 1fr;
    grid-template-rows: auto minmax(0, 1fr);
    align-items: stretch;
    gap: 14px;
    padding: 92px 22px 40px;
    --phone-w: min(200px, 20svh);
  }
`;

export const Copy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;

  ${bp.mobile} {
    gap: 14px;
  }
`;

export const Chapters = styled.div`
  position: relative;
  display: grid;

  > * {
    grid-area: 1 / 1;
  }
`;

export const Chapter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;

  ${bp.mobile} {
    gap: 8px;
  }
`;

export const Heading = styled.h2<{ $ink: string }>`
  font-family: ${fonts.serif};
  font-size: clamp(2.6rem, 4.6vw, 4.6rem);
  line-height: 1.04;
  letter-spacing: -0.015em;
  color: ${({ $ink }) => $ink};

  ${bp.mobile} {
    font-size: clamp(1.8rem, 8vw, 2.4rem);
  }
`;

export const Lead = styled.p<{ $ink: string }>`
  max-width: 34ch;
  font-size: clamp(1rem, 1.3vw, 1.2rem);
  line-height: 1.55;
  color: ${({ $ink }) => $ink};

  ${bp.mobile} {
    font-size: 0.95rem;
    line-height: 1.45;
  }
`;

export const Stage = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  height: 100%;
  min-height: 0;

  > * {
    grid-area: 1 / 1;
  }
`;

export const Center = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;

  > * {
    grid-area: 1 / 1;
  }
`;

export const Display = styled.h2<{ $ink?: string }>`
  font-family: ${fonts.serif};
  font-size: clamp(3rem, 9vw, 9rem);
  line-height: 1;
  letter-spacing: -0.02em;
  text-align: center;
  color: ${({ $ink = colors.inkLight }) => $ink};
`;

export const Dot = styled.span`
  color: ${colors.accent};
`;
