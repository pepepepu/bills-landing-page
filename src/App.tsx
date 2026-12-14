import { useLayoutEffect } from "react";
import styled from "styled-components";
import { Dock } from "./components/Dock";
import { Header } from "./components/Header";
import { ScrollTrigger } from "./lib/gsap";
import { Act1Hero } from "./sections/Act1Hero";
import { Act2Split } from "./sections/Act2Split";
import { Act3Circle } from "./sections/Act3Circle";
import { Act4Showcase } from "./sections/Act4Showcase";
import { Act5Fan } from "./sections/Act5Fan";
import { Act6Roulette } from "./sections/Act6Roulette";
import { Act7Climax } from "./sections/Act7Climax";
import { Footer } from "./sections/Footer";
import { InstallSection } from "./sections/InstallSection";
import { GlobalStyle } from "./styles/GlobalStyle";

const Page = styled.main`
  position: relative;
  overflow-x: clip;
`;

export default function App() {
  useLayoutEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <GlobalStyle />
      <Header />
      <Page id="top">
        <Act1Hero />
        <Act2Split />
        <Act3Circle />
        <Act4Showcase />
        <Act5Fan />
        <Act6Roulette />
        <Act7Climax />
        <InstallSection />
        <Footer />
      </Page>
      <Dock />
    </>
  );
}
