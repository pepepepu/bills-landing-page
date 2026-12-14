import styled from "styled-components";
import { colors, fonts } from "../styles/tokens";

const Mark = styled.span`
  display: inline-flex;
  align-items: baseline;
  font-family: ${fonts.serif};
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1;
`;

export const Diamond = styled.span`
  display: inline-block;
  width: 0.2em;
  height: 0.2em;
  margin-left: 0.08em;
  background: ${colors.accent};
  transform: rotate(45deg);
`;

export function Wordmark({ className }: { className?: string }) {
  return (
    <Mark className={className} aria-label="bills.">
      bills
      <Diamond aria-hidden />
    </Mark>
  );
}
