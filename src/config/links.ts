const fallbackAppUrl = "https://bills-financas.vercel.app";

const appUrl = (import.meta.env.VITE_BILLS_APP_URL || fallbackAppUrl).replace(/\/+$/, "");

export const links = {
  app: appUrl,
  demo: appUrl,
  register: `${appUrl}/register`,
  login: `${appUrl}/login`,
  install: "#instalar",
  portfolio: "https://ippod.vercel.app",
  github: "https://github.com/pepepepu",
} as const;
