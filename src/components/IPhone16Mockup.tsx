import type { HTMLAttributes, ReactNode } from "react";
import styled from "styled-components";
import { WifiHigh } from "@phosphor-icons/react";
import { colors, fonts } from "../styles/tokens";
import { mockVars, type MockTheme } from "./MockKit";

const Device = styled.div<{ $w: string }>`
  position: relative;
  width: ${({ $w }) => $w};
  aspect-ratio: 9 / 19.5;
  container-type: inline-size;
  flex-shrink: 0;
`;

const Frame = styled.div<{ $onDark: boolean }>`
  position: absolute;
  inset: 0;
  border-radius: 15cqw;
  background: ${({ $onDark }) => ($onDark ? colors.frameOnDark : colors.frame)};
  border: 1.5px solid ${({ $onDark }) => ($onDark ? colors.frameOnDarkEdge : colors.frameEdge)};
`;

const Key = styled.span<{ $side: "left" | "right"; $top: number; $h: number; $onDark: boolean; $thin?: boolean }>`
  position: absolute;
  top: ${({ $top }) => $top}%;
  height: ${({ $h }) => $h}%;
  width: ${({ $thin }) => ($thin ? 0.9 : 1.2)}cqw;
  ${({ $side }) => ($side === "left" ? "left: -1cqw;" : "right: -1cqw;")}
  border-radius: ${({ $side }) => ($side === "left" ? "1cqw 0 0 1cqw" : "0 1cqw 1cqw 0")};
  background: ${({ $onDark }) => ($onDark ? colors.frameOnDarkEdge : colors.frameEdge)};
`;

const Screen = styled.div<{ $theme: MockTheme }>`
  ${({ $theme }) => mockVars($theme)}
  position: absolute;
  inset: 3.3cqw;
  border-radius: 11.8cqw;
  overflow: hidden;
  isolation: isolate;
  background: var(--m-bg);
  color: var(--m-ink);
  font-family: ${fonts.sans};
  font-size: 4.1cqw;
  line-height: 1.3;

  &:has([data-real]) > [data-status] {
    display: none;
  }
`;

const Island = styled.span`
  position: absolute;
  z-index: 5;
  top: 2.6cqw;
  left: 50%;
  width: 31cqw;
  height: 9cqw;
  margin-left: -15.5cqw;
  border-radius: 999px;
  background: ${colors.island};
`;

const Status = styled.div`
  position: absolute;
  z-index: 4;
  top: 0;
  left: 0;
  right: 0;
  height: 3.6em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.35em 1.9em 0;
  font-size: 1em;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--m-ink);
`;

const Icons = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35em;

  svg {
    width: 1.15em;
    height: 1.15em;
  }
`;

const Signal = styled.span`
  display: inline-flex;
  align-items: flex-end;
  gap: 0.12em;
  height: 0.8em;

  i {
    width: 0.2em;
    border-radius: 0.08em;
    background: currentColor;
  }
`;

const Battery = styled.span`
  position: relative;
  width: 1.7em;
  height: 0.82em;
  border: 1.5px solid currentColor;
  border-radius: 0.28em;
  opacity: 0.95;

  &::before {
    content: "";
    position: absolute;
    inset: 1.5px;
    right: 22%;
    border-radius: 0.12em;
    background: currentColor;
  }

  &::after {
    content: "";
    position: absolute;
    top: 30%;
    right: -0.22em;
    width: 0.12em;
    height: 40%;
    border-radius: 0 0.1em 0.1em 0;
    background: currentColor;
  }
`;

const Viewport = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
`;

const HomeBar = styled.span`
  position: absolute;
  z-index: 6;
  left: 50%;
  bottom: 0.55em;
  width: 36%;
  height: 0.34em;
  transform: translateX(-50%);
  border-radius: 999px;
  background: var(--m-ink);
`;

type Props = HTMLAttributes<HTMLDivElement> & {
  theme?: MockTheme;
  onDark?: boolean;
  width?: string;
  children?: ReactNode;
  label?: string;
};

export function IPhone16Mockup({
  theme = "light",
  onDark = false,
  width = "min(300px, 30svh)",
  children,
  label = "Bills no iPhone 16",
  ...rest
}: Props) {
  return (
    <Device $w={width} role="img" aria-label={label} {...rest}>
      <Key $side="left" $top={18.5} $h={5.5} $onDark={onDark} />
      <Key $side="left" $top={28} $h={9.5} $onDark={onDark} />
      <Key $side="left" $top={40} $h={9.5} $onDark={onDark} />
      <Key $side="right" $top={30} $h={15} $onDark={onDark} />
      <Key $side="right" $top={58} $h={8.5} $onDark={onDark} $thin />
      <Frame $onDark={onDark} />
      <Screen $theme={theme}>
        <Island />
        <Status data-status>
          <span>09:41</span>
          <Icons>
            <Signal>
              <i style={{ height: "35%" }} />
              <i style={{ height: "55%" }} />
              <i style={{ height: "78%" }} />
              <i style={{ height: "100%" }} />
            </Signal>
            <WifiHigh weight="bold" />
            <Battery />
          </Icons>
        </Status>
        <Viewport>{children}</Viewport>
        <HomeBar />
      </Screen>
    </Device>
  );
}
