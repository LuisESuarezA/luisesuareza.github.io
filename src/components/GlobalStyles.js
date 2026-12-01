import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
:root {
  --primary-light: #5eead4;
  --primary: #0d9488;
  --primary-dark: #115e59;
  --accent: #ea580c;
  --surface: ${({ theme }) =>
    theme.name === "light" ? "#ffffff" : "#151b2b"};
  --surface-muted: ${({ theme }) =>
    theme.name === "light" ? "#e8eef4" : "#1c2438"};
  --border: 1px solid ${({ theme }) =>
    theme.name === "light" ? "rgba(13, 148, 136, 0.35)" : "rgba(94, 234, 212, 0.25)"};
  --transition: all 0.3s ease;
  --nav-height: 64px;
  --min-footer-height: 11vh;
  --card-height: 29rem;
  --radius: 0.75rem;
  --shadow-soft: 0 12px 40px rgba(15, 23, 42, 0.08);
  --font-display: "Syne", sans-serif;
  --font-body: "Figtree", sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  font-family: var(--font-body);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, h5, h6,
.title {
  font-family: var(--font-display);
  letter-spacing: -0.02em;
  line-height: 1.15;
}

a:hover {
  cursor: pointer;
}

img {
  max-width: 100%;
  height: auto;
}

.navbar {
  border-bottom: var(--border);
  backdrop-filter: blur(12px);
  background: ${({ theme }) =>
    theme.name === "light"
      ? "rgba(241, 245, 249, 0.9)"
      : "rgba(11, 18, 32, 0.9)"} !important;

  img {
    background: ${({ theme }) =>
      theme.name === "light" ? "#0f172a" : "#334155"};
  }

  .nav-link {
    font-weight: 500;
    letter-spacing: 0.01em;
  }

  .nav-link.active {
    color: var(--primary) !important;
  }
}

.link-icons {
  line-height: 0;
  font-size: 2rem;
  transition: var(--transition);
  color: ${({ theme }) => theme.color};

  &:hover {
    color: var(--primary);
    transform: translateY(-2px);
  }
}

.section {
  min-height: auto;
  display: block;
  padding: clamp(3.5rem, 8vw, 6rem) 0;
  position: relative;
}

.section-tight {
  padding: clamp(2.5rem, 6vw, 4rem) 0;
}

.section-muted {
  background: ${({ theme }) =>
    theme.name === "light"
      ? "linear-gradient(180deg, #e8eef4 0%, #f1f5f9 100%)"
      : "linear-gradient(180deg, #121826 0%, #0b1220 100%)"};
}

.card {
  min-height: 0;
  border: var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-soft);
  }
}

.page-item.active .page-link {
  background-color: var(--primary);
  border-color: var(--primary);
}

.btn-primary-custom {
  background: var(--primary);
  border: 1px solid var(--primary);
  color: #fff;
  font-weight: 600;
  padding: 0.7rem 1.4rem;
  border-radius: 0.5rem;
  transition: var(--transition);

  &:hover {
    background: var(--primary-dark);
    border-color: var(--primary-dark);
    color: #fff;
  }
}

.btn-ghost-custom {
  background: transparent;
  border: 1px solid ${({ theme }) => theme.color};
  color: ${({ theme }) => theme.color};
  font-weight: 600;
  padding: 0.7rem 1.4rem;
  border-radius: 0.5rem;
  transition: var(--transition);

  &:hover {
    border-color: var(--primary);
    color: var(--primary);
  }
}

@media screen and (min-width: 800px) {
  .link-icons {
    font-size: 2.25rem;
  }

  .form-group {
    max-width: 720px;
  }
}
`;

export default GlobalStyles;
