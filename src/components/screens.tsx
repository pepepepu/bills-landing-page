import styled from "styled-components";
import {
  ArrowClockwise,
  ArrowDown,
  ArrowUp,
  Briefcase,
  CreditCard,
  DotsThreeVertical,
  Export,
  HandCoins,
  Lightning,
  Lock,
  MagnifyingGlass,
  PlusSquare,
  Receipt,
  Repeat,
  ShoppingBag,
  Star,
  Copy,
  Wallet,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { category, colors } from "../styles/tokens";
import { BillsMark } from "./BillsMark";
import {
  Badge,
  Big,
  BottomNavMock,
  Eyebrow,
  Group,
  Head,
  Num,
  Pad,
  Panel,
  Pill,
  Row,
  RowText,
  ScreenLayer,
  Seg,
  SegThumb,
  Title,
} from "./MockKit";

type ScreenProps = { gsap?: string };

const Stats = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6em;
`;

const Stat = styled.div<{ $c: string }>`
  display: flex;
  flex-direction: column;
  gap: 0.1em;

  small {
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
    font-size: 0.7em;
    font-weight: 600;
    color: ${({ $c }) => $c};
  }

  svg {
    width: 1.1em;
    height: 1.1em;
  }
`;

const Caption = styled(Eyebrow)`
  margin: 0.1em 0 -0.35em 0.2em;
`;

export function HomeScreen({ gsap = "screen-home" }: ScreenProps) {
  return (
    <ScreenLayer data-gsap={gsap}>
      <Pad>
        <Head>
          <div>
            <Eyebrow>Minha casa</Eyebrow>
            <Title>Dezembro</Title>
          </div>
          <Pill $c={category.income}>em dia</Pill>
        </Head>
        <Panel>
          <Eyebrow>Restante do mês</Eyebrow>
          <Big data-gsap="home-rest">R$ 978,59</Big>
          <Stats>
            <Stat $c={category.income}>
              <small>
                <ArrowDown weight="bold" /> Entradas
              </small>
              <Num>R$ 6.240,00</Num>
            </Stat>
            <Stat $c={category.debts}>
              <small>
                <ArrowUp weight="bold" /> Saídas
              </small>
              <Num>R$ 5.261,41</Num>
            </Stat>
          </Stats>
        </Panel>
        <Caption>A pagar</Caption>
        <Group>
          <Row data-gsap="home-row">
            <Badge $c={category.bills}>
              <Receipt weight="fill" />
            </Badge>
            <RowText>
              <strong>Aluguel</strong>
              <small>vence 05/12</small>
            </RowText>
            <Num>R$ 1.850,00</Num>
          </Row>
          <Row data-gsap="home-row">
            <Badge $c={category.debts}>
              <CreditCard weight="fill" />
            </Badge>
            <RowText>
              <strong>Cartão roxinho</strong>
              <small>parcela 3/10</small>
            </RowText>
            <Num>R$ 412,90</Num>
          </Row>
          <Row data-gsap="home-row">
            <Badge $c={category.subscriptions}>
              <Repeat weight="bold" />
            </Badge>
            <RowText>
              <strong>Internet fibra</strong>
              <small>todo dia 12</small>
            </RowText>
            <Num>R$ 119,90</Num>
          </Row>
          <Row data-gsap="home-row">
            <Badge $c={category.shopping}>
              <ShoppingBag weight="fill" />
            </Badge>
            <RowText>
              <strong>Mercado do mês</strong>
              <small>no vale</small>
            </RowText>
            <Num>R$ 286,40</Num>
          </Row>
        </Group>
      </Pad>
      <BottomNavMock active={0} />
    </ScreenLayer>
  );
}

const Split = styled.div`
  display: flex;
  height: 0.5em;
  gap: 0.2em;

  span {
    border-radius: 999px;
    transform-origin: left center;
  }
`;

export function ShoppingScreen({ gsap = "screen-shopping" }: ScreenProps) {
  return (
    <ScreenLayer data-gsap={gsap}>
      <Pad>
        <Head>
          <div>
            <Eyebrow>Dezembro</Eyebrow>
            <Title>Compras</Title>
          </div>
        </Head>
        <Panel>
          <Stats>
            <Stat $c={category.shopping}>
              <small>
                <Wallet weight="fill" /> No vale
              </small>
              <Num data-gsap="vale-total">R$ 612,30</Num>
            </Stat>
            <Stat $c={category.income}>
              <small>
                <HandCoins weight="fill" /> Dinheiro
              </small>
              <Num>R$ 248,70</Num>
            </Stat>
          </Stats>
          <Split>
            <span data-gsap="vale-split" style={{ flex: 612, background: category.shopping }} />
            <span data-gsap="vale-split" style={{ flex: 248, background: category.income }} />
          </Split>
        </Panel>
        <Group>
          <Row>
            <Badge $c={category.shopping}>
              <ShoppingBag weight="fill" />
            </Badge>
            <RowText>
              <strong>Atacadão</strong>
              <small>08/12</small>
            </RowText>
            <Pill $c={category.shopping}>vale</Pill>
          </Row>
          <Row>
            <Badge $c={category.income}>
              <HandCoins weight="fill" />
            </Badge>
            <RowText>
              <strong>Feira de sábado</strong>
              <small>13/12</small>
            </RowText>
            <Pill $c={category.income}>dinheiro</Pill>
          </Row>
        </Group>
        <Caption>A receber</Caption>
        <Group>
          <Row>
            <Badge $c={category.receivable}>
              <HandCoins weight="fill" />
            </Badge>
            <RowText>
              <strong>Marina · Fone JBL</strong>
              <small>2/6 pagas</small>
            </RowText>
            <Pill $c={category.income}>
              <WhatsappLogo weight="fill" /> Cobrar
            </Pill>
          </Row>
          <Row>
            <Badge $c={category.receivable}>
              <HandCoins weight="fill" />
            </Badge>
            <RowText>
              <strong>Caio · Rateio luz</strong>
              <small>vence 20/12</small>
            </RowText>
            <Num>R$ 91,15</Num>
          </Row>
        </Group>
      </Pad>
      <BottomNavMock active={0} />
    </ScreenLayer>
  );
}

const SegLabel = styled.span``;

export function IncomeScreen({ gsap = "screen-income" }: ScreenProps) {
  return (
    <ScreenLayer data-gsap={gsap}>
      <Pad>
        <Head>
          <div>
            <Eyebrow>Dezembro</Eyebrow>
            <Title>Entradas</Title>
          </div>
        </Head>
        <Seg>
          <SegThumb data-gsap="seg-thumb" />
          <SegLabel>Minhas</SegLabel>
          <SegLabel>Da casa</SegLabel>
        </Seg>
        <Panel>
          <Eyebrow>Total recebido</Eyebrow>
          <Big data-gsap="income-total">R$ 6.240,00</Big>
        </Panel>
        <Group>
          <Row>
            <Badge $c={category.income}>
              <Briefcase weight="fill" />
            </Badge>
            <RowText>
              <strong>Salário</strong>
              <small>dia 05 · fixo</small>
            </RowText>
            <Num>R$ 4.800,00</Num>
          </Row>
          <Row>
            <Badge $c={category.income}>
              <Lightning weight="fill" />
            </Badge>
            <RowText>
              <strong>Freela de design</strong>
              <small>extra</small>
            </RowText>
            <Num>R$ 940,00</Num>
          </Row>
          <Row>
            <Badge $c={category.shopping}>
              <Wallet weight="fill" />
            </Badge>
            <RowText>
              <strong>Vale-alimentação</strong>
              <small>só no vale</small>
            </RowText>
            <Num>R$ 500,00</Num>
          </Row>
        </Group>
      </Pad>
      <BottomNavMock active={0} />
    </ScreenLayer>
  );
}

const Calendar = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  row-gap: 0.2em;
  text-align: center;
  font-size: 0.74em;
  font-variant-numeric: tabular-nums;

  b {
    font-weight: 600;
    color: var(--m-ink2);
    padding-bottom: 0.2em;
  }
`;

const Day = styled.span<{ $today?: boolean }>`
  position: relative;
  display: grid;
  place-items: center;
  justify-self: center;
  width: 1.95em;
  height: 1.95em;
  border-radius: 999px;
  font-weight: ${({ $today }) => ($today ? 700 : 500)};
  background: ${({ $today }) => ($today ? "var(--m-ink)" : "transparent")};
  color: ${({ $today }) => ($today ? "var(--m-bg)" : "var(--m-ink)")};

  i {
    position: absolute;
    bottom: -0.05em;
    left: 50%;
    width: 0.36em;
    height: 0.36em;
    margin-left: -0.18em;
    border-radius: 999px;
    background: ${colors.accent};
  }
`;

const dueDays = new Set([5, 10, 15, 20, 28]);

export function AgendaScreen({ gsap = "screen-agenda" }: ScreenProps) {
  const cells = Array.from({ length: 35 }, (_, i) => i - 1);
  return (
    <ScreenLayer data-gsap={gsap}>
      <Pad>
        <Head>
          <div>
            <Eyebrow>Dezembro 2026</Eyebrow>
            <Title>Agenda</Title>
          </div>
        </Head>
        <Panel>
          <Calendar>
            {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
              <b key={i}>{d}</b>
            ))}
            {cells.map((n) =>
              n < 1 || n > 31 ? (
                <span key={n} />
              ) : (
                <Day key={n} $today={n === 14}>
                  {n}
                  {dueDays.has(n) && <i data-gsap="agenda-dot" />}
                </Day>
              ),
            )}
          </Calendar>
        </Panel>
        <Caption>Ter, 15 de dezembro</Caption>
        <Group>
          <Row data-gsap="agenda-row">
            <Badge $c={category.bills}>
              <Lightning weight="fill" />
            </Badge>
            <RowText>
              <strong>Conta de luz</strong>
              <small>rateio 3 moradores</small>
            </RowText>
            <Num>R$ 182,30</Num>
          </Row>
          <Row data-gsap="agenda-row">
            <Badge $c={category.debts}>
              <CreditCard weight="fill" />
            </Badge>
            <RowText>
              <strong>Notebook</strong>
              <small>parcela 4/12</small>
            </RowText>
            <Num>R$ 349,00</Num>
          </Row>
        </Group>
      </Pad>
      <BottomNavMock active={1} />
    </ScreenLayer>
  );
}

const Browser = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
`;

const Page = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.7em;
  padding: 0.6em 1.05em;
`;

const Ghost = styled.span<{ $h: string; $w?: string }>`
  display: block;
  height: ${({ $h }) => $h};
  width: ${({ $w = "100%" }) => $w};
  border-radius: 0.8em;
  background: var(--m-fill);
`;

const SafariBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6em;
  padding: 0.6em 1em 2.3em;
  background: var(--m-surface);
  border-top: 1px solid var(--m-line);
`;

const Url = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35em;
  height: 2.4em;
  border-radius: 0.8em;
  background: var(--m-fill);
  font-size: 0.85em;
  font-weight: 500;

  svg {
    width: 0.95em;
    height: 0.95em;
    color: var(--m-ink2);
  }
`;

const Toolbar = styled.div`
  display: flex;
  justify-content: space-around;
  color: ${colors.cta};

  svg {
    width: 1.5em;
    height: 1.5em;
  }
`;

const ShareTarget = styled.span`
  display: grid;
  place-items: center;
  width: 2.3em;
  height: 2.3em;
  margin: -0.4em 0;
  border-radius: 999px;
  border: 2px solid ${colors.accent};
`;

const Sheet = styled.div`
  position: absolute;
  z-index: 4;
  left: 0.5em;
  right: 0.5em;
  bottom: 0.5em;
  display: flex;
  flex-direction: column;
  gap: 0.6em;
  padding: 0.9em 0.8em 1.8em;
  border-radius: 1.6em;
  background: var(--m-raise);
  border: 1px solid var(--m-line);
`;

const SheetHead = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6em;

  strong {
    display: block;
    font-size: 0.92em;
  }

  small {
    font-size: 0.72em;
    color: var(--m-ink2);
  }
`;

const Option = styled.div<{ $hot?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.7em 0.85em;
  font-size: 0.86em;
  font-weight: ${({ $hot }) => ($hot ? 600 : 500)};
  background: var(--m-surface);
  color: ${({ $hot }) => ($hot ? colors.cta : "var(--m-ink)")};
  box-shadow: ${({ $hot }) => ($hot ? `inset 0 0 0 2px ${colors.accent}` : "none")};
  border-radius: ${({ $hot }) => ($hot ? "0.8em" : "0")};

  svg {
    width: 1.25em;
    height: 1.25em;
  }
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: 3;
  background: rgba(18, 18, 17, 0.32);
`;

export function InstallIosScreen() {
  return (
    <ScreenLayer data-gsap="install-screen">
      <Browser>
        <Page>
          <Head>
            <Title>Bills</Title>
            <BillsMark size="2.2em" />
          </Head>
          <Ghost $h="6.2em" />
          <Ghost $h="1em" $w="60%" />
          <Ghost $h="8em" />
        </Page>
        <SafariBar>
          <Url>
            <Lock weight="fill" /> bills.app
            <ArrowClockwise />
          </Url>
          <Toolbar>
            <ArrowDown style={{ transform: "rotate(90deg)" }} />
            <ShareTarget data-gsap="ios-share">
              <Export weight="bold" />
            </ShareTarget>
            <Copy />
          </Toolbar>
        </SafariBar>
      </Browser>
      <Scrim data-gsap="ios-scrim" />
      <Sheet data-gsap="ios-sheet">
        <SheetHead>
          <BillsMark size="2.4em" />
          <div>
            <strong>Bills</strong>
            <small>bills.app</small>
          </div>
        </SheetHead>
        <Group>
          <Option>
            Copiar <Copy />
          </Option>
          <Option>
            Adicionar aos Favoritos <Star />
          </Option>
        </Group>
        <Option $hot data-gsap="ios-add">
          Adicionar à Tela de Início <PlusSquare weight="bold" />
        </Option>
        <Group>
          <Option>
            Buscar na Página <MagnifyingGlass />
          </Option>
        </Group>
      </Sheet>
    </ScreenLayer>
  );
}

const ChromeBar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5em;
  padding: 0.3em 0.8em 0.6em;
  border-bottom: 1px solid var(--m-line);
`;

const Menu = styled.span`
  display: grid;
  place-items: center;
  width: 2em;
  height: 2em;
  border-radius: 999px;
  border: 2px solid ${colors.accent};

  svg {
    width: 1.3em;
    height: 1.3em;
  }
`;

const Modal = styled.div`
  position: absolute;
  z-index: 4;
  left: 1.2em;
  right: 1.2em;
  top: 30%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75em;
  padding: 1.2em;
  border-radius: 1.4em;
  background: var(--m-raise);
  border: 1px solid var(--m-line);

  strong {
    font-size: 1.05em;
  }

  small {
    font-size: 0.75em;
    color: var(--m-ink2);
  }
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.5em;
  align-self: stretch;
  font-size: 0.84em;
  font-weight: 600;

  span {
    padding: 0.55em 1em;
    border-radius: 999px;
  }

  span:last-child {
    background: ${colors.cta};
    color: ${colors.onCta};
  }
`;

const Launcher = styled.div`
  position: absolute;
  inset: 0;
  z-index: 5;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-content: start;
  gap: 1.3em 0.6em;
  padding: 2.4em 1.1em;
  background: ${colors.canvasDark};
  color: ${colors.inkLight};
  font-size: 0.95em;
`;

const App = styled.span`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35em;
  font-size: 0.68em;

  i {
    display: block;
    width: 3.6em;
    height: 3.6em;
    border-radius: 1.1em;
  }
`;

const launcherApps = [
  { name: "Relógio", c: colors.surfaceDarkAlt },
  { name: "Fotos", c: category.subscriptions },
  { name: "Mapas", c: category.income },
  { name: "Câmera", c: colors.frameOnDarkEdge },
  { name: "Agenda", c: category.bills },
  { name: "Notas", c: category.shopping },
  { name: "Música", c: category.debts },
];

export function InstallAndroidScreen() {
  return (
    <ScreenLayer data-gsap="install-screen">
      <Browser>
        <ChromeBar>
          <Url style={{ flex: 1, justifyContent: "flex-start", padding: "0 0.8em" }}>
            <Lock weight="fill" /> bills.app
          </Url>
          <Menu data-gsap="and-menu">
            <DotsThreeVertical weight="bold" />
          </Menu>
        </ChromeBar>
        <Page>
          <Head>
            <Title>Bills</Title>
            <BillsMark size="2.2em" />
          </Head>
          <Ghost $h="6.2em" />
          <Ghost $h="1em" $w="60%" />
          <Ghost $h="9em" />
        </Page>
      </Browser>
      <Scrim data-gsap="and-scrim" />
      <Modal data-gsap="and-modal">
        <BillsMark size="3em" />
        <div>
          <strong>Instalar Bills</strong>
          <br />
          <small>bills.app</small>
        </div>
        <ModalActions>
          <span>Cancelar</span>
          <span data-gsap="and-install">Instalar</span>
        </ModalActions>
      </Modal>
      <Launcher data-gsap="and-home">
        {launcherApps.map((app) => (
          <App key={app.name}>
            <i style={{ background: app.c }} />
            {app.name}
          </App>
        ))}
        <App data-gsap="and-icon">
          <BillsMark size="3.6em" />
          Bills
        </App>
      </Launcher>
    </ScreenLayer>
  );
}
