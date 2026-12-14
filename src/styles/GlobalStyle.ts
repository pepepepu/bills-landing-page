import { createGlobalStyle } from "styled-components";
import { colors, fonts } from "./tokens";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    -webkit-text-size-adjust: 100%;
    background: ${colors.canvas};
    scroll-padding-top: 80px;
  }

  body {
    margin: 0;
    background: ${colors.canvas};
    color: ${colors.ink};
    font-family: ${fonts.sans};
    font-size: 16px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  h1, h2, h3, h4, p {
    margin: 0;
    font-weight: 400;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font: inherit;
    color: inherit;
    border: 0;
    background: none;
    padding: 0;
    cursor: pointer;
  }

  .kw-mask {
    padding: 0.06em 0.02em 0.22em;
    margin: -0.06em -0.02em -0.22em;
  }

  ::selection {
    background: ${colors.accent};
    color: ${colors.onCta};
  }

  :focus-visible {
    outline: 2px solid ${colors.cta};
    outline-offset: 3px;
  }
`;
