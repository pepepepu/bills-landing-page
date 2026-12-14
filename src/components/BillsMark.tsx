import styled from "styled-components";
import { colors, fonts } from "../styles/tokens";
import { Diamond } from "./Wordmark";

const Tile = styled.span<{ $bg: string; $ink: string; $size: string }>`
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  border-radius: 24%;
  background: ${({ $bg }) => $bg};
  color: ${({ $ink }) => $ink};
  font-family: ${fonts.serif};
  font-size: ${({ $size }) => `calc(${$size} * 0.62)`};
  line-height: 1;

  span:first-child {
    display: inline-flex;
    align-items: baseline;
    transform: translateY(-4%);
  }
`;

type Props = {
  size?: string;
  bg?: string;
  ink?: string;
  className?: string;
};

export function BillsMark({ size = "2.4em", bg = colors.canvas, ink = colors.ink, className }: Props) {
  return (
    <Tile $bg={bg} $ink={ink} $size={size} className={className} aria-hidden>
      <span>
        b
        <Diamond />
      </span>
    </Tile>
  );
}
