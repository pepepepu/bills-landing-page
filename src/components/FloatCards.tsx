import styled from "styled-components";
import { CreditCard, Lightning, PencilSimple, Repeat, Storefront, Trash, WhatsappLogo } from "@phosphor-icons/react";
import { category, colors } from "../styles/tokens";
import { Badge, Eyebrow, Fill, Group, MockCard, Num, Pill, Row, RowText, Track, type MockTheme } from "./MockKit";

type CardProps = { theme?: MockTheme; width?: string; gsap: string };

const DateChip = styled.span`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 2.3em;
  height: 2.3em;
  border-radius: 0.7em;
  background: var(--m-fill);
  line-height: 1;
  font-variant-numeric: tabular-nums;

  b {
    font-size: 0.95em;
  }

  small {
    font-size: 0.55em;
    color: var(--m-ink2);
    text-transform: uppercase;
  }
`;

const CardTitle = styled.strong`
  font-size: 1.02em;
  font-weight: 600;
`;

export function AgendaCard({ theme = "dark", width = "250px", gsap }: CardProps) {
  const items = [
    { d: "15", w: "ter", name: "Conta de luz", icon: <Lightning weight="fill" />, c: category.bills, v: "R$ 182,30" },
    { d: "18", w: "sex", name: "Cartão · 3/10", icon: <CreditCard weight="fill" />, c: category.debts, v: "R$ 412,90" },
    { d: "20", w: "dom", name: "Streaming", icon: <Repeat weight="bold" />, c: category.subscriptions, v: "R$ 39,90" },
  ];
  return (
    <MockCard theme={theme} width={width} data-gsap={gsap}>
      <Eyebrow>Agenda por dia</Eyebrow>
      <CardTitle>Próximos vencimentos</CardTitle>
      <Group>
        {items.map((item) => (
          <Row key={item.d}>
            <DateChip>
              <b>{item.d}</b>
              <small>{item.w}</small>
            </DateChip>
            <RowText>
              <strong>{item.name}</strong>
            </RowText>
            <Num style={{ fontSize: "0.85em" }}>{item.v}</Num>
          </Row>
        ))}
      </Group>
    </MockCard>
  );
}

const Forecast = styled.div`
  display: grid;
  grid-template-columns: 2.2em 1fr auto;
  align-items: center;
  gap: 0.25em 0.6em;
  font-size: 0.82em;
  font-variant-numeric: tabular-nums;

  > span:first-child {
    grid-row: span 2;
    font-weight: 600;
    color: var(--m-ink2);
  }

  > b {
    grid-row: span 2;
    font-weight: 600;
  }
`;

export function ForecastCard({ theme = "dark", width = "260px", gsap }: CardProps) {
  const months = [
    { m: "Jan", inc: 0.92, out: 0.74, rest: "R$ 1.124,00" },
    { m: "Fev", inc: 0.92, out: 0.81, rest: "R$ 702,40" },
    { m: "Mar", inc: 1, out: 0.7, rest: "R$ 1.530,10" },
  ];
  return (
    <MockCard theme={theme} width={width} data-gsap={gsap}>
      <Eyebrow>Previsões</Eyebrow>
      <CardTitle>Quanto vai sobrar</CardTitle>
      {months.map((month) => (
        <Forecast key={month.m}>
          <span>{month.m}</span>
          <Track $h="0.45em">
            <Fill data-gsap={`${gsap}-bar`} $c={category.income} $w={month.inc} />
          </Track>
          <b style={{ color: category.income }}>{month.rest}</b>
          <Track $h="0.45em">
            <Fill data-gsap={`${gsap}-bar`} $c={category.debts} $w={month.out} />
          </Track>
        </Forecast>
      ))}
    </MockCard>
  );
}

const Swipe = styled.div`
  position: relative;
  border-radius: 1em;
  overflow: hidden;
  background: var(--m-fill);
`;

const SwipeActions = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  display: flex;
`;

const SwipeAction = styled.span<{ $c: string }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15em;
  width: 4.2em;
  background: ${({ $c }) => $c};
  color: ${colors.onCta};
  font-size: 0.72em;
  font-weight: 600;

  svg {
    width: 1.5em;
    height: 1.5em;
  }
`;

const SwipeContent = styled(Row)`
  position: relative;
  border: 1px solid var(--m-line);
  border-radius: 1em;
`;

const Progress = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35em;

  div {
    display: flex;
    justify-content: space-between;
    font-size: 0.8em;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`;

export function SellerCard({ theme = "dark", width = "270px", gsap }: CardProps) {
  return (
    <MockCard theme={theme} width={width} data-gsap={gsap}>
      <Eyebrow>Modo Vendedor</Eyebrow>
      <Row style={{ padding: 0, background: "transparent" }}>
        <Badge $c={category.seller}>
          <Storefront weight="fill" />
        </Badge>
        <RowText>
          <strong>Fone JBL · Marina</strong>
          <small>6x de R$ 89,90</small>
        </RowText>
        <Pill $c={category.income}>
          <WhatsappLogo weight="fill" /> WhatsApp
        </Pill>
      </Row>
      <Progress>
        <div>
          <span data-gsap="parcel-count">2/6 pagas</span>
          <span style={{ color: "var(--m-ink2)" }}>R$ 179,80</span>
        </div>
        <Track $h="0.5em">
          <Fill data-gsap="parcel-fill" $c={category.seller} $w={2 / 6} />
        </Track>
      </Progress>
      <Swipe>
        <SwipeActions data-gsap="swipe-actions">
          <SwipeAction $c={colors.edit}>
            <PencilSimple weight="bold" /> Editar
          </SwipeAction>
          <SwipeAction $c={colors.danger}>
            <Trash weight="bold" /> Excluir
          </SwipeAction>
        </SwipeActions>
        <SwipeContent data-gsap="swipe-row">
          <Badge $c={category.receivable}>
            <Storefront weight="fill" />
          </Badge>
          <RowText>
            <strong>Kit skincare · Júlia</strong>
            <small>1/4 pagas</small>
          </RowText>
          <Num style={{ fontSize: "0.85em" }}>R$ 64,00</Num>
        </SwipeContent>
      </Swipe>
    </MockCard>
  );
}
