import { createGlobalStyle } from 'styled-components';
export const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
  }
  html {
    scroll-behavior: smooth;
  }
  body {
    margin: 0;
    min-width: 320px;
    min-height: 100vh;
    line-height: 1.55;
    background:
      radial-gradient(circle at 8% 0%, ${({ theme }) => theme.colors.primarySoft} 0, transparent 30rem),
      radial-gradient(circle at 100% 12%, ${({ theme }) => theme.colors.accentSoft} 0, transparent 26rem),
      ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    font-family: Manrope, "Avenir Next", "Segoe UI", system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    transition: background-color ${({ theme }) => theme.transition}, color ${({ theme }) => theme.transition};
  }
  h1, h2, h3, p, ul, ol, figure, fieldset {
    margin: 0;
  }
  ul, ol {
    padding: 0;
    list-style: none;
  }
  fieldset {
    padding: 0;
    border: 0;
  }
  button, input, select, textarea {
    font: inherit;
  }
  button {
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
    opacity: 0.62;
  }
  a {
    color: inherit;
  }
  :focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 3px;
  }
  ::selection {
    background: ${({ theme }) => theme.colors.accentSoft};
    color: ${({ theme }) => theme.colors.text};
  }
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
