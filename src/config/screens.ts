export const screens = {
  "web-home-light": { kind: "web", alt: "Bills na web: Início no modo claro" },
  "web-home-dark": { kind: "web", alt: "Bills na web: Início no modo escuro" },
  "web-agenda-light": { kind: "web", alt: "Bills na web: Agenda no modo claro" },
  "web-entradas-light": { kind: "web", alt: "Bills na web: Entradas no modo claro" },
  "web-calculadora-light": { kind: "web", alt: "Bills na web: Calculadora e Fita da Conta no modo claro" },
  "web-receber-dark": { kind: "web", alt: "Bills na web: A receber e Modo Vendedor no modo escuro" },
  "mobile-home-dark": { kind: "mobile", alt: "Bills no celular: Início no modo escuro" },
  "mobile-entradas-light": { kind: "mobile", alt: "Bills no celular: Entradas no modo claro" },
  "mobile-agenda-light": { kind: "mobile", alt: "Bills no celular: Agenda no modo claro" },
  "mobile-compras-dark": { kind: "mobile", alt: "Bills no celular: Compras no modo escuro" },
} as const;

export type ScreenKey = keyof typeof screens;

export const screenFolder = "public/screens";

export const screenSrc = (key: ScreenKey) => `${import.meta.env.BASE_URL}screens/${key}.png`;

const available = new Set<ScreenKey>();

export const hasScreen = (key: ScreenKey) => available.has(key);

export const probeScreens = (timeout = 2500) =>
  Promise.race([
    Promise.all(
      (Object.keys(screens) as ScreenKey[]).map(
        (key) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => {
              if (img.naturalWidth > 0) available.add(key);
              resolve();
            };
            img.onerror = () => resolve();
            img.src = screenSrc(key);
          }),
      ),
    ),
    new Promise<void>((resolve) => setTimeout(resolve, timeout)),
  ]);
