import React from "react";
import PropTypes from "prop-types";
import { useAppContext } from "../appContext";
import { Link as ScrollLink } from "react-scroll";
import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";
import { Icon } from "@iconify/react";
import { Container, Nav, Navbar } from "react-bootstrap";
import Logo from "./defaultNavLogo.svg";

const StyledSwitch = styled.label`
  display: flex;
  width: 3.2rem;
  font-size: 1.5rem;
  border-radius: 30px;
  transition: var(--transition);
  border: 2px solid;

  input[type="checkbox"] {
    height: 0;
    width: 0;
    opacity: 0;
  }

  input[type="checkbox"]:checked + div {
    transform: translateX(100%);
  }

  div {
    display: flex;
    justify-content: center;
    align-items: center;
    transition: var(--transition);
  }
`;

const LangToggle = styled.button`
  border: 1px solid ${({ theme }) => theme.color};
  background: transparent;
  color: ${({ theme }) => theme.color};
  border-radius: 0.4rem;
  font-weight: 700;
  font-size: 0.8rem;
  letter-spacing: 0.04em;
  padding: 0.35rem 0.55rem;
  margin-right: 0.75rem;
  transition: var(--transition);

  &:hover {
    border-color: var(--primary);
    color: var(--primary);
  }
`;

const FixedNavSpacer = styled.div`
  height: var(--nav-height);
`;

function ThemeToggle() {
  const { theme, toggleTheme, closeExpanded } = useAppContext();

  return (
    <StyledSwitch onClick={closeExpanded}>
      <input
        type="checkbox"
        aria-label={`Toggle theme, currently ${theme}.`}
        onClick={toggleTheme}
      />
      <div>
        {theme === "light" ? (
          <Icon icon="game-icons:sunflower" />
        ) : (
          <Icon icon="game-icons:moon" />
        )}
      </div>
    </StyledSwitch>
  );
}

const propTypes = {
  Logo: PropTypes.node.isRequired,
};

const defaultProps = {
  Logo: Logo,
};

export default function NavBar({ Logo }) {
  const {
    theme,
    isExpanded,
    closeExpanded,
    toggleExpanded,
    lang,
    setLanguage,
    t,
  } = useAppContext();
  const { pathname } = useLocation();

  const navLinks = {
    routes: [
      { id: "1R", name: t.nav.home, route: "/" },
      { id: "2R", name: t.nav.allProjects, route: "/All-Projects" },
    ],
    to: [
      { id: "1T", name: t.nav.home, to: "Home" },
      { id: "2T", name: t.nav.about, to: "About" },
      { id: "3T", name: t.nav.experience, to: "Experience" },
      { id: "4T", name: t.nav.education, to: "Education" },
      { id: "5T", name: t.nav.skills, to: "Skills" },
      { id: "6T", name: t.nav.projects, to: "Projects" },
      { id: "7T", name: t.nav.contact, to: "Contact" },
    ],
  };

  return (
    <>
      <FixedNavSpacer />
      <Navbar
        id="nav"
        collapseOnSelect={true}
        expand="lg"
        expanded={isExpanded}
        bg={theme === "light" ? "light" : "dark"}
        variant={theme === "light" ? "light" : "dark"}
        fixed="top"
      >
        <Container>
          <Navbar.Brand>
            <img
              alt="Logo"
              src={Logo}
              width="35"
              height="35"
              className="rounded-circle"
            />
          </Navbar.Brand>
          <Navbar.Toggle
            aria-controls="responsive-navbar-nav"
            onClick={toggleExpanded}
          />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav navbarScroll className="me-auto">
              {pathname === "/"
                ? navLinks.to.map((el) => (
                    <Nav.Item key={el.id}>
                      <ScrollLink
                        to={el.to}
                        spy={true}
                        activeClass="active"
                        className="nav-link"
                        onClick={closeExpanded}
                      >
                        {el.name}
                      </ScrollLink>
                    </Nav.Item>
                  ))
                : navLinks.routes.map((el) => (
                    <Nav.Item key={el.id}>
                      <Link
                        to={el.route}
                        className={
                          pathname === el.route
                            ? "nav-link active"
                            : "nav-link"
                        }
                        onClick={closeExpanded}
                      >
                        {el.name}
                      </Link>
                    </Nav.Item>
                  ))}
            </Nav>
            <Nav className="align-items-lg-center flex-row gap-2 ms-lg-2 mt-3 mt-lg-0">
              <LangToggle
                type="button"
                aria-label={lang === "en" ? "Cambiar a español" : "Switch to English"}
                onClick={() => {
                  setLanguage(lang === "en" ? "es" : "en");
                  closeExpanded();
                }}
              >
                {lang === "en" ? "ES" : "EN"}
              </LangToggle>
              <ThemeToggle />
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

NavBar.propTypes = propTypes;
NavBar.defaultProps = defaultProps;
