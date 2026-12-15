export const colors = {
  canvas: "#FAF9F1",
  surface: "#FFFEFA",
  surfaceAlt: "#FFFFFF",
  line: "rgba(41,40,38,0.10)",
  ink: "#292826",
  inkSoft: "#6E6C66",
  canvasDark: "#121211",
  surfaceDark: "#1C1C1A",
  surfaceDarkAlt: "#262624",
  lineDark: "rgba(245,244,239,0.12)",
  inkLight: "#F5F4EF",
  inkLightSoft: "#A8A69F",
  accent: "#FF419D",
  accentSoft: "rgba(255,65,157,0.12)",
  cta: "#E0157F",
  ctaHover: "#C8106E",
  onCta: "#FFFFFF",
  solidHover: "#3D3C39",
  frame: "#1C1C1A",
  frameEdge: "#302F2C",
  frameOnDark: "#262624",
  frameOnDarkEdge: "#3A3936",
  island: "#000000",
  edit: "#8A8882",
  danger: "#D93A2F",
} as const;

export const category = {
  income: "#1E7F45",
  bills: "#2C6BD6",
  debts: "#C9372C",
  subscriptions: "#13879C",
  shopping: "#A15C00",
  receivable: "#7A4FD1",
  cards: "#4658B8",
  seller: "#E0157F",
} as const;

export const mockPalette = {
  light: {
    bg: colors.canvas,
    surface: colors.surface,
    raise: colors.surfaceAlt,
    ink: colors.ink,
    ink2: colors.inkSoft,
    line: colors.line,
    fill: "rgba(41,40,38,0.06)",
  },
  dark: {
    bg: colors.canvasDark,
    surface: colors.surfaceDark,
    raise: colors.surfaceDarkAlt,
    ink: colors.inkLight,
    ink2: colors.inkLightSoft,
    line: colors.lineDark,
    fill: "rgba(245,244,239,0.08)",
  },
} as const;

export const fonts = {
  serif: `"Young Serif", Georgia, "Times New Roman", serif`,
  sans: `"General Sans", system-ui, -apple-system, "Segoe UI", sans-serif`,
} as const;

export const media = {
  desktop: "(min-width: 900px)",
  mobile: "(max-width: 899px)",
  phone: "(max-width: 767px)",
  reduced: "(prefers-reduced-motion: reduce)",
  hover: "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
} as const;

export const bp = {
  desktop: `@media ${media.desktop}`,
  mobile: `@media ${media.mobile}`,
  phone: `@media ${media.phone}`,
} as const;
