import type { ReactNode } from "react";
import styled, { css } from "styled-components";
import { CalendarDots, House, Plus } from "@phosphor-icons/react";
import { colors, fonts, mockPalette } from "../styles/tokens";

export type MockTheme = "light" | "dark";

export const mockVars = (theme: MockTheme) => {
  const p = mockPalette[theme];
  return css`
    --m-bg: ${p.bg};
    --m-surface: ${p.surface};
    --m-raise: ${p.raise};
    --m-ink: ${p.ink};
    --m-ink2: ${p.ink2};
    --m-line: ${p.line};
    --m-fill: ${p.fill};
  `;
};

export const ScreenLayer = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--m-bg);
`;

export const Pad = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 0.8em;
  padding: 0.5em 1.05em 6em;
`;

export const Head = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.6em;
`;

export const Eyebrow = styled.span`
  display: block;
  font-size: 0.72em;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--m-ink2);
`;

export const Title = styled.h4`
  margin: 0;
  font-family: ${fonts.serif};
  font-weight: 400;
  font-size: 1.75em;
  line-height: 1.05;
  color: var(--m-ink);
`;

export const Num = styled.span`
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  white-space: nowrap;
`;

export const Big = styled.span`
  display: block;
  font-family: ${fonts.serif};
  font-size: 2.2em;
  line-height: 1.05;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: var(--m-ink);
`;

export const Group = styled.div`
  background: var(--m-surface);
  border: 1px solid var(--m-line);
  border-radius: 1.05em;
  overflow: hidden;
`;

export const Panel = styled(Group)`
  display: flex;
  flex-direction: column;
  gap: 0.55em;
  padding: 0.85em 0.9em;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.65em;
  padding: 0.62em 0.85em;
  background: var(--m-surface);

  & + & {
    border-top: 1px solid var(--m-line);
  }
`;

export const RowText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.1em;
  min-width: 0;

  strong {
    overflow: hidden;
    font-size: 0.9em;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  small {
    font-size: 0.72em;
    color: var(--m-ink2);
    font-variant-numeric: tabular-nums;
  }
`;

export const Badge = styled.span<{ $c: string }>`
  display: grid;
  place-items: center;
  width: 2em;
  height: 2em;
  border-radius: 0.62em;
  background: ${({ $c }) => $c};
  color: ${colors.onCta};

  svg {
    width: 1.05em;
    height: 1.05em;
  }
`;

export const Pill = styled.span<{ $c: string }>`
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
  padding: 0.22em 0.6em;
  border-radius: 999px;
  background: var(--m-fill);
  color: ${({ $c }) => $c};
  font-size: 0.66em;
  font-weight: 600;
  white-space: nowrap;

  svg {
    width: 1.1em;
    height: 1.1em;
  }
`;

export const Track = styled.span<{ $h?: string }>`
  display: block;
  height: ${({ $h = "0.42em" }) => $h};
  border-radius: 999px;
  background: var(--m-fill);
  overflow: hidden;
`;

export const Fill = styled.span<{ $c: string; $w?: number }>`
  display: block;
  width: ${({ $w = 1 }) => $w * 100}%;
  height: 100%;
  border-radius: inherit;
  background: ${({ $c }) => $c};
  transform-origin: left center;
`;

export const Seg = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 0.2em;
  border-radius: 999px;
  background: var(--m-fill);
  font-size: 0.8em;
  font-weight: 600;

  span {
    position: relative;
    z-index: 1;
    padding: 0.45em 0;
    text-align: center;
  }
`;

export const SegThumb = styled.i`
  position: absolute;
  top: 0.2em;
  bottom: 0.2em;
  left: 0.2em;
  width: calc(50% - 0.2em);
  border-radius: 999px;
  background: var(--m-raise);
  border: 1px solid var(--m-line);
`;

const Nav = styled.div`
  position: absolute;
  z-index: 3;
  left: 0;
  right: 0;
  bottom: 1.6em;
  display: flex;
  justify-content: center;
`;

const NavBar = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 4.3em);
  align-items: center;
  padding: 0.28em;
  border-radius: 999px;
  background: var(--m-surface);
  border: 1px solid var(--m-line);
`;

const NavItem = styled.span<{ $on: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.05em;
  padding: 0.35em 0;
  border-radius: 999px;
  font-size: 0.62em;
  font-weight: 600;
  color: ${({ $on }) => ($on ? colors.cta : "var(--m-ink2)")};
  background: ${({ $on }) => ($on ? colors.accentSoft : "transparent")};

  svg {
    width: 2.1em;
    height: 2.1em;
  }
`;

const Fab = styled.span`
  justify-self: center;
  display: grid;
  place-items: center;
  width: 2.9em;
  height: 2.9em;
  border-radius: 999px;
  background: ${colors.cta};
  color: ${colors.onCta};

  svg {
    width: 1.35em;
    height: 1.35em;
  }
`;

export function BottomNavMock({ active = 0 }: { active?: 0 | 1 }) {
  return (
    <Nav>
      <NavBar>
        <NavItem $on={active === 0}>
          <House weight={active === 0 ? "fill" : "regular"} />
          Início
        </NavItem>
        <Fab>
          <Plus weight="bold" />
        </Fab>
        <NavItem $on={active === 1}>
          <CalendarDots weight={active === 1 ? "fill" : "regular"} />
          Agenda
        </NavItem>
      </NavBar>
    </Nav>
  );
}

const Surface = styled.div<{ $theme: MockTheme; $w: string }>`
  ${({ $theme }) => mockVars($theme)}
  width: ${({ $w }) => $w};
  container-type: inline-size;
`;

const SurfaceInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75em;
  padding: 1.1em;
  border-radius: 1.4em;
  background: var(--m-surface);
  border: 1px solid var(--m-line);
  color: var(--m-ink);
  font-family: ${fonts.sans};
  font-size: 5.2cqw;
  line-height: 1.3;
`;

export function MockCard({
  theme = "light",
  width = "260px",
  children,
  ...rest
}: {
  theme?: MockTheme;
  width?: string;
  children: ReactNode;
  [key: `data-${string}`]: string | undefined;
}) {
  return (
    <Surface $theme={theme} $w={width} {...rest}>
      <SurfaceInner>{children}</SurfaceInner>
    </Surface>
  );
}
