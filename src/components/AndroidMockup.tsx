import type { HTMLAttributes, ReactNode } from "react";
import styled from "styled-components";
import { BatteryFull, CellSignalFull, WifiHigh } from "@phosphor-icons/react";
import { colors, fonts } from "../styles/tokens";
import { mockVars, type MockTheme } from "./MockKit";

const Device = styled.div<{ $w: string }>`
  position: relative;
  width: ${({ $w }) => $w};
  aspect-ratio: 9 / 20;
  container-type: inline-size;
  flex-shrink: 0;
`;

const Frame = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 10cqw;
  background: ${colors.frame};
  border: 1.5px solid ${colors.frameEdge};
`;

const Key = styled.span<{ $top: number; $h: number }>`
  position: absolute;
  right: -1cqw;
  top: ${({ $top }) => $top}%;
  width: 1.1cqw;
  height: ${({ $h }) => $h}%;
  border-radius: 0 1cqw 1cqw 0;
  background: ${colors.frameEdge};
`;

const Screen = styled.div<{ $theme: MockTheme }>`
  ${({ $theme }) => mockVars($theme)}
  position: absolute;
  inset: 2.6cqw;
  border-radius: 7.6cqw;
  overflow: hidden;
  isolation: isolate;
  background: var(--m-bg);
  color: var(--m-ink);
  font-family: ${fonts.sans};
  font-size: 4.1cqw;
  line-height: 1.3;
`;

const Punch = styled.span`
  position: absolute;
  z-index: 5;
  top: 0.75em;
  left: 50%;
  width: 0.95em;
  height: 0.95em;
  margin-left: -0.475em;
  border-radius: 999px;
  background: ${colors.island};
`;

const Status = styled.div`
  position: absolute;
  z-index: 4;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.3em;
  font-size: 0.86em;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  span {
    display: inline-flex;
    gap: 0.25em;
  }

  svg {
    width: 1.1em;
    height: 1.1em;
  }
`;

const Viewport = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`;

const Gesture = styled.span`
  position: absolute;
  z-index: 6;
  left: 50%;
  bottom: 0.45em;
  width: 30%;
  height: 0.22em;
  transform: translateX(-50%);
  border-radius: 999px;
  background: var(--m-ink);
`;

type Props = HTMLAttributes<HTMLDivElement> & {
  theme?: MockTheme;
  width?: string;
  children?: ReactNode;
  label?: string;
};

export function AndroidMockup({ theme = "light", width = "min(290px, 30svh)", children, label = "Bills no Android", ...rest }: Props) {
  return (
    <Device $w={width} role="img" aria-label={label} {...rest}>
      <Key $top={22} $h={8} />
      <Key $top={34} $h={14} />
      <Frame />
      <Screen $theme={theme}>
        <Punch />
        <Status>
          9:41
          <span>
            <WifiHigh weight="fill" />
            <CellSignalFull weight="fill" />
            <BatteryFull weight="fill" />
          </span>
        </Status>
        <Viewport>{children}</Viewport>
        <Gesture />
      </Screen>
    </Device>
  );
}
