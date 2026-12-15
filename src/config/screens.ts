import { useSyncExternalStore } from "react";

export const screens = {
  "mobile-home-light": { kind: "mobile", alt: "Bills no celular: Início no modo claro" },
  "mobile-home-dark": { kind: "mobile", alt: "Bills no celular: Início no modo escuro" },
  "mobile-entradas-light": { kind: "mobile", alt: "Bills no celular: Entradas no modo claro" },
  "mobile-cartoes-light": { kind: "mobile", alt: "Bills no celular: Cartões de crédito com limite disponível e fatura do mês no modo claro" },
  "mobile-compras-dark": { kind: "mobile", alt: "Bills no celular: Compras no modo escuro" },
  "mobile-receber-dark": { kind: "mobile", alt: "Bills no celular: Quem te deve e Modo Vendedor no modo escuro" },
  "web-home-dark": { kind: "web", alt: "Bills na web: Início no modo escuro" },
} as const;

export type ScreenKey = keyof typeof screens;

export const screenFolder = "public/screens";

export const screenSrc = (key: ScreenKey) => `${import.meta.env.BASE_URL}screens/${key}.png`;

export type ScreenStatus = "loading" | "ready" | "missing";

const status = new Map<ScreenKey, ScreenStatus>();
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const screenStatus = (key: ScreenKey): ScreenStatus => status.get(key) ?? "loading";

export const useScreenStatus = (key: ScreenKey) =>
  useSyncExternalStore(subscribe, () => screenStatus(key));

export const probeScreens = () =>
  Promise.all(
    (Object.keys(screens) as ScreenKey[]).map(
      (key) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = "async";
          const settle = (next: ScreenStatus) => {
            status.set(key, next);
            listeners.forEach((listener) => listener());
            resolve();
          };
          img.onload = () => settle(img.naturalWidth > 0 ? "ready" : "missing");
          img.onerror = () => settle("missing");
          img.src = screenSrc(key);
        }),
    ),
  );
