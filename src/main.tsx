import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { probeScreens } from "./config/screens";
import { ScrollTrigger } from "./lib/gsap";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

probeScreens().then(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
