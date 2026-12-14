const fallbackAppUrl = "http://localhost:5173";

const appUrl = (import.meta.env.VITE_BILLS_APP_URL || fallbackAppUrl).replace(/\/+$/, "");

export const links = {
  app: appUrl,
  register: `${appUrl}/register`,
  login: `${appUrl}/login`,
  install: "#instalar",
  portfolio: "https://ippod.vercel.app",
  github: "https://github.com/pepepepu",
} as const;
