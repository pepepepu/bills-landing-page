import styled from "styled-components";
import { ImageSquare } from "@phosphor-icons/react";
import { screenFolder, screens, screenSrc, type ScreenKey } from "../config/screens";
import { colors, fonts, mockPalette } from "../styles/tokens";
import { SkeletonBlocks, useShot } from "./PhoneScreen";

type Theme = "light" | "dark";

const Frame = styled.figure<{ $theme: Theme; $fill: boolean }>`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: ${({ $fill }) => ($fill ? "100%" : "auto")};
  margin: 0;
  overflow: hidden;
  border-radius: 14px;
  background: ${({ $theme }) => ($theme === "light" ? colors.surface : colors.surfaceDark)};
  border: 1px solid ${({ $theme }) => ($theme === "light" ? colors.line : colors.lineDark)};
  color: ${({ $theme }) => ($theme === "light" ? colors.ink : colors.inkLight)};
  font-family: ${fonts.sans};
`;

const Bar = styled.div<{ $theme: Theme }>`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  height: 30px;
  padding: 0 12px;
  border-bottom: 1px solid ${({ $theme }) => ($theme === "light" ? colors.line : colors.lineDark)};

  i {
    width: 9px;
    height: 9px;
    border-radius: 999px;
    background: ${({ $theme }) => ($theme === "light" ? colors.line : colors.lineDark)};
  }

  span {
    margin: 0 auto;
    padding: 2px 18px;
    border-radius: 6px;
    background: ${({ $theme }) => ($theme === "light" ? colors.canvas : colors.canvasDark)};
    font-size: 11px;
    font-weight: 500;
    color: ${({ $theme }) => ($theme === "light" ? colors.inkSoft : colors.inkLightSoft)};
    white-space: nowrap;
  }
`;

const View = styled.div<{ $fill: boolean; $theme: Theme }>`
  --m-bg: ${({ $theme }) => mockPalette[$theme].bg};
  --m-fill: ${({ $theme }) => mockPalette[$theme].fill};
  position: relative;
  flex: 1;
  min-height: 0;
  aspect-ratio: ${({ $fill }) => ($fill ? "auto" : "16 / 10")};
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
  }
`;

const Pending = styled.div<{ $theme: Theme }>`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 16px;
  text-align: center;
  background: ${({ $theme }) => ($theme === "light" ? colors.canvas : colors.canvasDark)};
  color: ${({ $theme }) => ($theme === "light" ? colors.inkSoft : colors.inkLightSoft)};
  font-size: 12px;

  svg {
    width: 22px;
    height: 22px;
  }

  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 11px;
    word-break: break-all;
  }
`;

type Props = {
  screen: ScreenKey;
  theme?: Theme;
  fill?: boolean;
  eager?: boolean;
  className?: string;
  [key: `data-${string}`]: string | undefined;
};

export function WebAppFrame({ screen, theme = "light", fill = false, eager = false, className, ...data }: Props) {
  const shot = useShot(screen);
  return (
    <Frame $theme={theme} $fill={fill} className={className} data-surface={theme} {...data}>
      <Bar $theme={theme} aria-hidden>
        <i />
        <i />
        <i />
        <span>bills-financas.vercel.app</span>
      </Bar>
      <View $fill={fill} $theme={theme}>
        {!shot.missing ? (
          <>
            <img
              src={screenSrc(screen)}
              alt={screens[screen].alt}
              loading={eager ? "eager" : "lazy"}
              fetchPriority={eager ? "high" : "auto"}
              {...shot.img}
            />
            <SkeletonBlocks done={shot.loaded} />
          </>
        ) : (
          <Pending $theme={theme} role="img" aria-label={screens[screen].alt}>
            <ImageSquare />
            <strong>Tela pendente</strong>
            <code>
              {screenFolder}/{screen}.png
            </code>
          </Pending>
        )}
      </View>
    </Frame>
  );
}
