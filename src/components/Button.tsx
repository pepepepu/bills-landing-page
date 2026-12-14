import styled, { css } from "styled-components";
import { bp, colors, fonts } from "../styles/tokens";

type Variant = "cta" | "light" | "dark" | "ghost";

const variants: Record<Variant, ReturnType<typeof css>> = {
  cta: css`
    background: ${colors.cta};
    color: ${colors.onCta};
    &:hover {
      background: ${colors.ctaHover};
    }
  `,
  light: css`
    background: ${colors.canvas};
    color: ${colors.ink};
    &:hover {
      background: ${colors.surfaceAlt};
    }
  `,
  dark: css`
    background: ${colors.ink};
    color: ${colors.canvas};
    &:hover {
      background: ${colors.solidHover};
    }
  `,
  ghost: css`
    background: transparent;
    color: ${colors.ink};
    &:hover {
      background: rgba(41, 40, 38, 0.06);
    }
  `,
};

export const Button = styled.a<{ $variant?: Variant; $small?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4em;
  height: ${({ $small }) => ($small ? "42px" : "50px")};
  padding: 0 ${({ $small }) => ($small ? "18px" : "24px")};
  border-radius: 999px;
  font-family: ${fonts.sans};
  font-size: ${({ $small }) => ($small ? "0.9rem" : "0.98rem")};
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 0.2s ease;
  ${({ $variant = "cta" }) => variants[$variant]}

  ${bp.phone} {
    height: ${({ $small }) => ($small ? "40px" : "46px")};
    padding: 0 ${({ $small }) => ($small ? "16px" : "20px")};
    font-size: 0.92rem;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;
