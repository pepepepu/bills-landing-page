import styled from "styled-components";
import { colors } from "../styles/tokens";
import { Wordmark } from "./Wordmark";

const Bar = styled.header`
  position: fixed;
  z-index: 100;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  padding: 20px 0;
  pointer-events: none;
`;

const Home = styled.a`
  pointer-events: auto;
  font-size: 1.7rem;
  color: ${colors.ink};
`;

export function Header() {
  return (
    <Bar>
      <Home href="#top" data-tone aria-label="Bills, voltar ao topo">
        <Wordmark />
      </Home>
    </Bar>
  );
}
