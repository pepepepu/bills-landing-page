import styled from "styled-components";
import { CalendarDots, ChartBar, House, Receipt, Users } from "@phosphor-icons/react";
import { category, colors, fonts } from "../styles/tokens";
import { Wordmark } from "./Wordmark";

const Frame = styled.div`
  width: 100%;
  container-type: inline-size;
`;

const Window = styled.div`
  overflow: hidden;
  border-radius: 1.6cqw;
  background: ${colors.surface};
  border: 1px solid ${colors.line};
  color: ${colors.ink};
  font-family: ${fonts.sans};
  font-size: 1.55cqw;
  line-height: 1.3;
`;

const Chrome = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5em;
  padding: 0.7em 1em;
  border-bottom: 1px solid ${colors.line};

  i {
    width: 0.7em;
    height: 0.7em;
    border-radius: 999px;
    background: ${colors.line};
  }

  span {
    margin: 0 auto;
    padding: 0.25em 2.5em;
    border-radius: 0.6em;
    background: ${colors.canvas};
    font-size: 0.85em;
    color: ${colors.inkSoft};
  }
`;

const Body = styled.div`
  display: grid;
  grid-template-columns: 11.5em 1fr;
  min-height: 25em;
`;

const Side = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.3em;
  padding: 1.2em 0.8em;
  border-right: 1px solid ${colors.line};
  background: ${colors.canvas};
  font-size: 0.95em;

  > span:first-child {
    font-size: 1.6em;
    margin: 0 0 0.8em 0.4em;
  }
`;

const NavItem = styled.span<{ $on?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.55em;
  padding: 0.5em 0.6em;
  border-radius: 0.7em;
  font-weight: 600;
  color: ${({ $on }) => ($on ? colors.cta : colors.inkSoft)};
  background: ${({ $on }) => ($on ? colors.accentSoft : "transparent")};

  svg {
    width: 1.2em;
    height: 1.2em;
  }
`;

const Main = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  grid-template-rows: auto 1fr;
  gap: 1em;
  padding: 1.3em;
`;

const Heading = styled.div`
  grid-column: 1 / -1;
  display: flex;
  align-items: baseline;
  justify-content: space-between;

  h4 {
    font-family: ${fonts.serif};
    font-size: 2em;
    font-weight: 400;
  }

  span {
    font-weight: 600;
    color: ${colors.inkSoft};
  }
`;

const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8em;
  padding: 1em;
  border-radius: 1em;
  border: 1px solid ${colors.line};
  background: ${colors.surfaceAlt};

  > strong {
    font-weight: 600;
  }
`;

const Chart = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  align-items: end;
  gap: 0.8em;
  min-height: 11em;
  border-bottom: 1px solid ${colors.line};
`;

const Pair = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 0.2em;
  height: 100%;

  i {
    width: 0.8em;
    border-radius: 0.3em 0.3em 0 0;
    transform-origin: center bottom;
  }
`;

const Months = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  text-align: center;
  font-size: 0.8em;
  color: ${colors.inkSoft};
`;

const Tape = styled.div`
  display: flex;
  flex-direction: column;
`;

const TapeRow = styled.div`
  display: grid;
  grid-template-columns: 2.6em 1fr auto;
  gap: 0.6em;
  align-items: center;
  padding: 0.55em 0;
  font-size: 0.9em;
  font-variant-numeric: tabular-nums;

  & + & {
    border-top: 1px solid ${colors.line};
  }

  small {
    color: ${colors.inkSoft};
  }

  b {
    font-weight: 600;
    text-align: right;
  }
`;

const data = [
  { m: "Jul", i: 0.78, o: 0.66 },
  { m: "Ago", i: 0.8, o: 0.72 },
  { m: "Set", i: 0.86, o: 0.7 },
  { m: "Out", i: 0.82, o: 0.76 },
  { m: "Nov", i: 0.9, o: 0.74 },
  { m: "Dez", i: 1, o: 0.84 },
];

const tape = [
  { d: "01/12", t: "Salário", v: "+ R$ 4.800,00", c: category.income },
  { d: "05/12", t: "Aluguel", v: "− R$ 1.850,00", c: colors.ink },
  { d: "08/12", t: "Atacadão · vale", v: "− R$ 286,40", c: colors.ink },
  { d: "10/12", t: "Freela de design", v: "+ R$ 940,00", c: category.income },
  { d: "12/12", t: "Internet fibra", v: "− R$ 119,90", c: colors.ink },
];

export function WebMockup(props: { [key: `data-${string}`]: string }) {
  return (
    <Frame {...props} role="img" aria-label="Bills no computador">
      <Window>
        <Chrome>
          <i />
          <i />
          <i />
          <span>bills.app/previsoes</span>
        </Chrome>
        <Body>
          <Side>
            <Wordmark />
            <NavItem $on>
              <House weight="fill" /> Início
            </NavItem>
            <NavItem>
              <Receipt /> Contas
            </NavItem>
            <NavItem>
              <ChartBar /> Previsões
            </NavItem>
            <NavItem>
              <CalendarDots /> Agenda
            </NavItem>
            <NavItem>
              <Users /> Moradores
            </NavItem>
          </Side>
          <Main>
            <Heading>
              <h4>Visão geral</h4>
              <span>Dezembro 2026</span>
            </Heading>
            <Panel>
              <strong>Entradas e Saídas</strong>
              <Chart>
                {data.map((d) => (
                  <Pair key={d.m}>
                    <i data-gsap="web-bar" style={{ height: `${d.i * 100}%`, background: category.income }} />
                    <i data-gsap="web-bar" style={{ height: `${d.o * 100}%`, background: category.debts }} />
                  </Pair>
                ))}
              </Chart>
              <Months>
                {data.map((d) => (
                  <span key={d.m}>{d.m}</span>
                ))}
              </Months>
            </Panel>
            <Panel>
              <strong>Fita da Conta</strong>
              <Tape>
                {tape.map((row) => (
                  <TapeRow key={row.d} data-gsap="tape-row">
                    <small>{row.d}</small>
                    <span>{row.t}</span>
                    <b style={{ color: row.c }}>{row.v}</b>
                  </TapeRow>
                ))}
              </Tape>
            </Panel>
          </Main>
        </Body>
      </Window>
    </Frame>
  );
}
