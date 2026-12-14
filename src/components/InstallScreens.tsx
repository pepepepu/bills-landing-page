import type { ReactNode } from "react";
import styled from "styled-components";
import {
  ArrowClockwise,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  ChatCircle,
  Clock,
  CloudSun,
  Compass,
  Copy,
  DotsThreeVertical,
  EnvelopeSimple,
  Gear,
  GoogleChromeLogo,
  House,
  Image as ImageIcon,
  ListChecks,
  Lock,
  MagnifyingGlass,
  MapTrifold,
  Microphone,
  MusicNotes,
  NotePencil,
  Phone,
  PlayCircle,
  PlusSquare,
  Star,
  Wallet,
  type Icon,
  Export,
  X,
  DownloadSimple,
} from "@phosphor-icons/react";
import { category, colors, fonts } from "../styles/tokens";
import { BillsMark } from "./BillsMark";
import { ScreenLayer } from "./MockKit";
import { PhoneShot } from "./PhoneScreen";

const url = "bills-financas.vercel.app";

const Column = styled(ScreenLayer)`
  display: flex;
  flex-direction: column;
`;

const Page = styled.div`
  position: relative;
  flex: 1;
  overflow: hidden;
`;

const Ring = styled.span<{ $round?: boolean }>`
  position: absolute;
  inset: -0.3em;
  border: 2px solid ${colors.accent};
  border-radius: ${({ $round }) => ($round ? "999px" : "28%")};
  pointer-events: none;
`;

const Target = styled.span`
  position: relative;
  display: grid;
  place-items: center;
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: 3;
  background: rgba(18, 18, 17, 0.38);
`;

const SafariBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.55em;
  padding: 0.55em 0.9em 2.1em;
  background: var(--m-surface);
  border-top: 1px solid var(--m-line);
`;

const UrlPill = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4em;
  height: 2.3em;
  padding: 0 0.8em;
  border-radius: 0.8em;
  background: var(--m-fill);
  font-size: 0.8em;
  font-weight: 500;

  b {
    font-weight: 600;
  }

  span {
    flex: 1;
    overflow: hidden;
    text-align: center;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  svg {
    width: 1em;
    height: 1em;
    color: var(--m-ink2);
  }
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  color: ${colors.cta};

  svg {
    width: 1.35em;
    height: 1.35em;
  }
`;

const Sheet = styled.div`
  position: absolute;
  z-index: 4;
  left: 0.45em;
  right: 0.45em;
  bottom: 0.45em;
  display: flex;
  flex-direction: column;
  gap: 0.6em;
  padding: 0.9em 0.75em 1.7em;
  border-radius: 1.7em;
  background: var(--m-bg);
`;

const SheetHead = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6em;
  padding: 0 0.2em;

  div {
    flex: 1;
    min-width: 0;
  }

  strong {
    display: block;
    font-size: 0.86em;
  }

  small {
    display: block;
    overflow: hidden;
    font-size: 0.68em;
    color: var(--m-ink2);
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  > svg {
    width: 1.5em;
    height: 1.5em;
    padding: 0.3em;
    border-radius: 999px;
    background: var(--m-fill);
    color: var(--m-ink2);
  }
`;

const Group = styled.div`
  overflow: hidden;
  border-radius: 0.9em;
  background: var(--m-raise);
`;

const Option = styled.div<{ $hot?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.62em 0.85em;
  font-size: 0.8em;
  font-weight: ${({ $hot }) => ($hot ? 600 : 500)};
  color: ${({ $hot }) => ($hot ? colors.cta : "var(--m-ink)")};
  background: ${({ $hot }) => ($hot ? colors.accentSoft : "transparent")};

  & + & {
    border-top: 1px solid var(--m-line);
  }

  svg {
    width: 1.2em;
    height: 1.2em;
  }
`;

export function IosSafari({ sheet }: { sheet: boolean }) {
  return (
    <Column>
      <Page>
        <PhoneShot screen="mobile-home-light" />
      </Page>
      <SafariBar>
        <UrlPill>
          <b>AA</b>
          <span>
            <Lock weight="fill" /> {url}
          </span>
          <ArrowClockwise />
        </UrlPill>
        <Toolbar>
          <ArrowLeft />
          <ArrowRight style={{ opacity: 0.35 }} />
          <Target data-gsap="pulse">
            <Export weight="bold" />
            {!sheet && <Ring data-gsap="ring" $round />}
          </Target>
          <BookOpen />
          <Copy />
        </Toolbar>
      </SafariBar>
      {sheet && (
        <>
          <Scrim data-gsap="scrim" />
          <Sheet data-gsap="sheet">
            <SheetHead>
              <BillsMark size="2.4em" />
              <div>
                <strong>Bills</strong>
                <small>{url}</small>
              </div>
              <X weight="bold" />
            </SheetHead>
            <Group>
              <Option>
                Copiar <Copy />
              </Option>
              <Option>
                Adicionar aos Favoritos <Star />
              </Option>
            </Group>
            <Group>
              <Option $hot data-gsap="hot">
                Adicionar à Tela de Início <PlusSquare weight="bold" />
              </Option>
            </Group>
            <Group>
              <Option>
                Buscar na Página <MagnifyingGlass />
              </Option>
            </Group>
          </Sheet>
        </>
      )}
    </Column>
  );
}

type App = { name: string; c: string; icon: Icon };

const gridApps: App[] = [
  { name: "Relógio", c: colors.surfaceDarkAlt, icon: Clock },
  { name: "Fotos", c: category.subscriptions, icon: ImageIcon },
  { name: "Câmera", c: colors.frameOnDarkEdge, icon: Camera },
  { name: "Mapas", c: category.income, icon: MapTrifold },
  { name: "Clima", c: category.bills, icon: CloudSun },
  { name: "Notas", c: category.shopping, icon: NotePencil },
  { name: "Lembretes", c: colors.surfaceDarkAlt, icon: ListChecks },
  { name: "Carteira", c: colors.ink, icon: Wallet },
  { name: "Música", c: category.debts, icon: MusicNotes },
  { name: "Podcasts", c: category.receivable, icon: Microphone },
  { name: "Ajustes", c: colors.frameOnDarkEdge, icon: Gear },
];

const dockApps: App[] = [
  { name: "Telefone", c: category.income, icon: Phone },
  { name: "Mensagens", c: category.income, icon: ChatCircle },
  { name: "Safari", c: category.bills, icon: Compass },
  { name: "Mail", c: category.bills, icon: EnvelopeSimple },
];

const androidApps: App[] = [
  { name: "Chrome", c: category.bills, icon: GoogleChromeLogo },
  { name: "Fotos", c: category.subscriptions, icon: ImageIcon },
  { name: "Câmera", c: colors.frameOnDarkEdge, icon: Camera },
  { name: "Maps", c: category.income, icon: MapTrifold },
  { name: "Agenda", c: category.bills, icon: Clock },
  { name: "Notas", c: category.shopping, icon: NotePencil },
  { name: "YouTube", c: category.debts, icon: PlayCircle },
  { name: "Carteira", c: colors.ink, icon: Wallet },
  { name: "Música", c: category.receivable, icon: MusicNotes },
  { name: "Clima", c: category.bills, icon: CloudSun },
  { name: "Ajustes", c: colors.frameOnDarkEdge, icon: Gear },
];

const androidDock: App[] = [
  { name: "Telefone", c: category.income, icon: Phone },
  { name: "Mensagens", c: category.bills, icon: ChatCircle },
  { name: "Gmail", c: category.debts, icon: EnvelopeSimple },
  { name: "Início", c: colors.surfaceDarkAlt, icon: House },
];

const Home = styled(ScreenLayer)<{ $round: boolean }>`
  --icon: 12.5cqw;
  --radius: ${({ $round }) => ($round ? "999px" : "23%")};
  display: flex;
  flex-direction: column;
  gap: 1.2em;
  padding: 3.9em 1.25em 1.3em;
  background: ${colors.canvasDark};
  color: ${colors.inkLight};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  row-gap: 1em;
  justify-items: center;
`;

const Tile = styled.span`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3em;
  width: var(--icon);

  > small {
    max-width: 130%;
    overflow: hidden;
    font-size: 0.56em;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
`;

const Glyph = styled.span<{ $c: string }>`
  display: grid;
  place-items: center;
  width: var(--icon);
  height: var(--icon);
  border-radius: var(--radius);
  background: ${({ $c }) => $c};
  color: ${colors.onCta};

  svg {
    width: 48%;
    height: 48%;
  }
`;

const Mark = styled(BillsMark)`
  border-radius: var(--radius);
`;

const Badge = styled.span`
  position: absolute;
  z-index: 1;
  top: -0.55em;
  right: -1.1em;
  padding: 0.18em 0.5em;
  border-radius: 999px;
  background: ${colors.cta};
  color: ${colors.onCta};
  font-size: 0.48em;
  font-weight: 600;
`;

const Spacer = styled.div`
  flex: 1;
`;

const Search = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35em;
  align-self: center;
  padding: 0.35em 1em;
  border-radius: 999px;
  background: ${colors.surfaceDarkAlt};
  font-size: 0.7em;
  font-weight: 500;

  svg {
    width: 1.1em;
    height: 1.1em;
  }
`;

const Dock = styled(Grid)`
  padding: 0.7em 0;
  border-radius: 1.8em;
  background: ${colors.surfaceDarkAlt};
`;

const Widget = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1em;
  padding: 0.85em 1em;
  border-radius: 1.3em;
  background: ${colors.surfaceDarkAlt};

  small {
    display: block;
    font-size: 0.6em;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: ${colors.accent};
  }

  b {
    display: block;
    font-family: ${fonts.serif};
    font-size: 2em;
    font-weight: 400;
    line-height: 1;
  }

  p {
    font-size: 0.66em;
    line-height: 1.4;
    color: ${colors.inkLightSoft};
    text-align: right;
  }
`;

function AppTile({ app }: { app: App }) {
  return (
    <Tile>
      <Glyph $c={app.c}>
        <app.icon weight="fill" />
      </Glyph>
      <small>{app.name}</small>
    </Tile>
  );
}

function BillsTile() {
  return (
    <Tile data-gsap="installed">
      <Target>
        <Mark size="var(--icon)" />
        <Ring data-gsap="ring" style={{ borderRadius: "var(--radius)" }} />
      </Target>
      <Badge data-gsap="badge">Instalado</Badge>
      <small>Bills</small>
    </Tile>
  );
}

function HomeScreen({ apps, dock, round, header }: { apps: App[]; dock: App[]; round: boolean; header: ReactNode }) {
  return (
    <Home $round={round}>
      {header}
      <Grid>
        {apps.map((app) => (
          <AppTile key={app.name} app={app} />
        ))}
        <BillsTile />
      </Grid>
      <Spacer />
      {round ? null : (
        <Search>
          <MagnifyingGlass weight="bold" /> Buscar
        </Search>
      )}
      <Dock>
        {dock.map((app) => (
          <Glyph key={app.name} $c={app.c}>
            <app.icon weight="fill" />
          </Glyph>
        ))}
      </Dock>
      {round && (
        <Search style={{ alignSelf: "stretch", justifyContent: "space-between", padding: "0.7em 1.1em", marginBottom: "0.4em" }}>
          <MagnifyingGlass weight="bold" /> Pesquisar
          <Microphone weight="fill" />
        </Search>
      )}
    </Home>
  );
}

export function IosHome() {
  return (
    <HomeScreen
      apps={gridApps}
      dock={dockApps}
      round={false}
      header={
        <Widget>
          <div>
            <small>SEGUNDA</small>
            <b>14</b>
          </div>
          <p>
            Conta de luz vence amanhã
            <br />
            Rateio com 3 moradores
          </p>
        </Widget>
      }
    />
  );
}

const Glance = styled.div`
  padding: 0.6em 0.2em 0.8em;

  strong {
    display: block;
    font-size: 1.35em;
    font-weight: 500;
  }

  small {
    font-size: 0.7em;
    color: ${colors.inkLightSoft};
  }
`;

export function AndroidHome() {
  return (
    <HomeScreen
      apps={androidApps}
      dock={androidDock}
      round
      header={
        <Glance>
          <strong>Seg., 14 de dez.</strong>
          <small>27 °C · Conta de luz vence amanhã</small>
        </Glance>
      }
    />
  );
}

const ChromeBar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55em;
  padding: 2.9em 0.8em 0.6em;
  background: var(--m-surface);
  border-bottom: 1px solid var(--m-line);

  svg {
    width: 1.3em;
    height: 1.3em;
  }
`;

const Tabs = styled.span`
  display: grid;
  place-items: center;
  width: 1.35em;
  height: 1.35em;
  border: 1.5px solid currentColor;
  border-radius: 0.35em;
  font-size: 0.72em;
  font-weight: 700;
`;

const Dialog = styled.div`
  position: absolute;
  z-index: 4;
  left: 1.1em;
  right: 1.1em;
  bottom: 18%;
  display: flex;
  flex-direction: column;
  gap: 1em;
  padding: 1.2em 1.1em 1em;
  border-radius: 1.6em;
  background: var(--m-raise);

  > strong {
    font-size: 1.02em;
    font-weight: 600;
  }
`;

const AppRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7em;

  strong {
    display: block;
    font-size: 0.9em;
  }

  small {
    font-size: 0.68em;
    color: var(--m-ink2);
  }
`;

const DialogActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.4em;
  font-size: 0.82em;
  font-weight: 600;

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.3em;
    padding: 0.55em 1em;
    border-radius: 999px;
    color: ${colors.cta};
  }

  span:last-child {
    background: ${colors.cta};
    color: ${colors.onCta};
  }

  svg {
    width: 1.1em;
    height: 1.1em;
  }
`;

const RoundMark = styled(BillsMark)`
  border-radius: 999px;
`;

export function AndroidChrome({ dialog }: { dialog: boolean }) {
  return (
    <Column>
      <ChromeBar>
        <House />
        <UrlPill style={{ flex: 1, borderRadius: "999px" }}>
          <Lock weight="fill" />
          <span style={{ textAlign: "left" }}>{url}</span>
        </UrlPill>
        <Tabs>2</Tabs>
        <Target data-gsap="pulse">
          <DotsThreeVertical weight="bold" />
          {!dialog && <Ring data-gsap="ring" $round />}
        </Target>
      </ChromeBar>
      <Page>
        <PhoneShot screen="mobile-home-light" crop />
      </Page>
      {dialog && (
        <>
          <Scrim data-gsap="scrim" />
          <Dialog data-gsap="dialog">
            <strong>Instalar aplicativo</strong>
            <AppRow>
              <RoundMark size="2.6em" />
              <div>
                <strong>Bills</strong>
                <small>{url}</small>
              </div>
            </AppRow>
            <DialogActions>
              <span>Cancelar</span>
              <span data-gsap="hot">
                <DownloadSimple weight="bold" /> Instalar
              </span>
            </DialogActions>
          </Dialog>
        </>
      )}
    </Column>
  );
}
