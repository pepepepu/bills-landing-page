import type { ReactNode } from "react";
import styled from "styled-components";
import { bp, category, colors, fonts } from "../styles/tokens";

const Card = styled.article<{ $bg: string; $ink: string }>`
  position: relative;
  container-type: size;
  overflow: hidden;
  border-radius: 64px;
  background: ${({ $bg }) => $bg};
  color: ${({ $ink }) => $ink};
`;

const Body = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 7cqh 6cqw;
  font-family: ${fonts.sans};

  ${bp.mobile} {
    padding: 9cqh 8cqw;
  }
`;

const Label = styled.span`
  font-size: max(14px, 2.6cqw);
  font-weight: 600;
  letter-spacing: 0.02em;
  opacity: 0.78;

  ${bp.mobile} {
    font-size: 4cqw;
  }
`;

const Headline = styled.h3`
  font-family: ${fonts.serif};
  font-size: 9cqw;
  line-height: 1.04;
  letter-spacing: -0.01em;

  ${bp.mobile} {
    font-size: 11cqw;
  }
`;

const Value = styled.span`
  display: block;
  font-family: ${fonts.serif};
  font-size: 11cqw;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;

  ${bp.mobile} {
    font-size: 17cqw;
  }
`;

const Small = styled.span`
  font-size: max(14px, 2.8cqw);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  opacity: 0.86;

  ${bp.mobile} {
    font-size: 4.4cqw;
  }
`;

const Bars = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4cqh;
`;

const BarRow = styled.div`
  display: grid;
  grid-template-columns: 18cqw 1fr 14cqw;
  align-items: center;
  gap: 2cqw;
  font-size: 2.8cqw;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  > span:last-child {
    text-align: right;
  }

  ${bp.mobile} {
    grid-template-columns: 24cqw 1fr 18cqw;
    font-size: 4.4cqw;
  }
`;

const Track = styled.span`
  display: block;
  height: 3.4cqh;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  overflow: hidden;

  ${bp.mobile} {
    height: 1.8cqh;
  }
`;

const Fill = styled.span<{ $w: number; $c?: string }>`
  display: block;
  width: ${({ $w }) => $w * 100}%;
  height: 100%;
  border-radius: inherit;
  background: ${({ $c = colors.onCta }) => $c};
  transform-origin: left center;
`;

const Line = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 2cqw;
`;

const Chip = styled.span`
  display: inline-flex;
  padding: 1.2cqh 2.6cqw;
  border-radius: 999px;
  background: ${colors.onCta};
  color: ${category.receivable};
  font-size: 2.6cqw;
  font-weight: 600;

  ${bp.mobile} {
    font-size: 3.8cqw;
  }
`;

type Props = { area: string };

function Shell({ area, bg, ink = colors.onCta, children }: Props & { bg: string; ink?: string; children: ReactNode }) {
  return (
    <Card $bg={bg} $ink={ink} style={{ gridArea: area }} data-gsap="grid-card" data-surface="dark">
      <Body>{children}</Body>
    </Card>
  );
}

export function SummaryCard({ area }: Props) {
  return (
    <Shell area={area} bg={colors.surfaceDark} ink={colors.inkLight}>
      <Label>Resumo do mês</Label>
      <div>
        <Headline>Dezembro em dia</Headline>
        <Line style={{ marginTop: "4cqh" }}>
          <Small>Entradas</Small>
          <Small data-gsap="summary-in">R$ 6.240,00</Small>
        </Line>
        <Line>
          <Small>Saídas</Small>
          <Small data-gsap="summary-out">R$ 5.261,41</Small>
        </Line>
      </div>
    </Shell>
  );
}

export function SplitCard({ area }: Props) {
  const people = [
    { name: "Pedro", w: 1, v: "48%" },
    { name: "Ana", w: 0.66, v: "32%" },
    { name: "Caio", w: 0.42, v: "20%" },
  ];
  return (
    <Shell area={area} bg={category.bills}>
      <Label>Rateio proporcional</Label>
      <Headline>Cada um paga o justo</Headline>
      <Bars>
        {people.map((p) => (
          <BarRow key={p.name}>
            <span>{p.name}</span>
            <Track>
              <Fill data-gsap="split-bar" $w={p.w} />
            </Track>
            <span>{p.v}</span>
          </BarRow>
        ))}
      </Bars>
    </Shell>
  );
}

export function InstallmentsCard({ area }: Props) {
  return (
    <Shell area={area} bg={category.debts}>
      <Label>Parcelas automáticas</Label>
      <div>
        <Value data-gsap="parcel-count">3/10</Value>
        <Small>Notebook · R$ 349,00 por mês</Small>
      </div>
      <Track style={{ height: "4cqh" }}>
        <Fill data-gsap="grid-parcel" $w={0.3} />
      </Track>
    </Shell>
  );
}

export function VoucherCard({ area }: Props) {
  return (
    <Shell area={area} bg={category.shopping}>
      <Label>Compras no Vale</Label>
      <Headline>Vale de um lado, dinheiro do outro</Headline>
      <Bars>
        <BarRow>
          <span>Vale</span>
          <Track>
            <Fill data-gsap="voucher-bar" $w={0.72} />
          </Track>
          <span>R$ 612</span>
        </BarRow>
        <BarRow>
          <span>Dinheiro</span>
          <Track>
            <Fill data-gsap="voucher-bar" $w={0.3} />
          </Track>
          <span>R$ 248</span>
        </BarRow>
      </Bars>
    </Shell>
  );
}

export function ReceivableCard({ area }: Props) {
  return (
    <Shell area={area} bg={category.receivable}>
      <Label>Quem me deve &amp; Vendas</Label>
      <div>
        <Value>R$ 430,90</Value>
        <Small>a receber de 3 pessoas</Small>
      </div>
      <Line>
        <Small>Marina · 2/6 pagas</Small>
        <Chip>Cobrar no WhatsApp</Chip>
      </Line>
    </Shell>
  );
}
