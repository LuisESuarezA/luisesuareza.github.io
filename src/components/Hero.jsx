import { useSelector } from "react-redux";
import { selectData } from "../pages/homeSlice";
import { Link } from "react-scroll";
import styled, { keyframes } from "styled-components";
import { Icon } from "@iconify/react";
import { Light, Dark, profile } from "../data";
import { getResumeUrl } from "../i18n";
import { useAppContext } from "../appContext";
import { Container } from "react-bootstrap";
import SocialLinks from "./SocialLinks";

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const floatY = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
`;

const StyledHero = styled.header`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - var(--nav-height));
  overflow: hidden;
  color: #f8fafc;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: ${({ theme }) =>
      theme.name === "light"
        ? `linear-gradient(105deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.72) 42%, rgba(13, 148, 136, 0.45) 100%),
           url(${Light}) center / cover no-repeat`
        : `linear-gradient(105deg, rgba(11, 18, 32, 0.94) 0%, rgba(11, 18, 32, 0.78) 45%, rgba(17, 94, 89, 0.5) 100%),
           url(${Dark}) center / cover no-repeat`};
    z-index: 0;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 18% 22%, rgba(94, 234, 212, 0.16), transparent 38%),
      radial-gradient(circle at 82% 72%, rgba(234, 88, 12, 0.1), transparent 34%);
    z-index: 1;
  }

  .hero-inner {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 920px;
    padding: clamp(2rem, 6vw, 4rem) 1rem 5rem;
    text-align: left;
    text-shadow: 0 2px 24px rgba(0, 0, 0, 0.45);
  }

  .brand {
    font-family: var(--font-display);
    font-size: clamp(2.6rem, 8vw, 5rem);
    font-weight: 700;
    margin: 0 0 0.75rem;
    animation: ${fadeUp} 0.7s ease both;
  }

  .role {
    display: inline-block;
    font-family: var(--font-display);
    font-size: clamp(1.15rem, 3vw, 1.6rem);
    font-weight: 600;
    color: var(--primary-light);
    margin-bottom: 1rem;
    animation: ${fadeUp} 0.7s ease 0.1s both;
  }

  .tagline {
    max-width: 34rem;
    font-size: clamp(1rem, 2.4vw, 1.2rem);
    opacity: 0.92;
    margin-bottom: 1.75rem;
    animation: ${fadeUp} 0.7s ease 0.2s both;
  }

  .cta-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-bottom: 1.75rem;
    animation: ${fadeUp} 0.7s ease 0.3s both;
  }

  .cta-row a,
  .cta-row button {
    text-decoration: none;
  }

  .cta-primary,
  .cta-secondary {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    border-radius: 0.5rem;
    font-weight: 600;
    padding: 0.75rem 1.25rem;
    transition: var(--transition);
    border: 1px solid transparent;
    cursor: pointer;
  }

  .cta-primary {
    background: var(--primary);
    color: #fff;

    &:hover {
      background: var(--primary-dark);
      color: #fff;
    }
  }

  .cta-secondary {
    background: rgba(248, 250, 252, 0.08);
    border-color: rgba(248, 250, 252, 0.45);
    color: #f8fafc;

    &:hover {
      border-color: var(--primary-light);
      color: var(--primary-light);
    }
  }

  .social-wrap {
    animation: ${fadeUp} 0.7s ease 0.4s both;

    a {
      color: #f8fafc;

      &:hover {
        color: var(--primary-light);
      }
    }
  }

  .scroll-hint {
    position: absolute;
    bottom: 1.25rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    color: #f8fafc;
    animation: ${floatY} 2.2s ease-in-out infinite;

    .link-icons {
      color: inherit;
      font-size: 1.75rem;
    }
  }

  @media (max-width: 575.98px) {
    .hero-inner {
      text-align: center;
    }

    .tagline {
      margin-left: auto;
      margin-right: auto;
    }

    .cta-row {
      justify-content: center;
    }

    .social-wrap {
      display: flex;
      justify-content: center;
    }
  }
`;

export default function Hero() {
  const { name } = useSelector(selectData);
  const { t, lang } = useAppContext();
  const displayName = profile.fullName || name;
  const resume = getResumeUrl(lang);

  return (
    <StyledHero>
      <Container>
        <div className="hero-inner">
          <h1 className="brand">{displayName}</h1>
          <p className="role">{t.hero.role}</p>
          <p className="tagline">{t.hero.tagline}</p>
          <div className="cta-row">
            <Link to="Experience" smooth duration={500} className="cta-primary">
              {t.hero.viewExperience}
            </Link>
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary"
            >
              {t.hero.resume}
            </a>
            <Link to="Contact" smooth duration={500} className="cta-secondary">
              {t.hero.contact}
            </Link>
          </div>
          <div className="social-wrap">
            <SocialLinks />
          </div>
        </div>
      </Container>
      <div className="scroll-hint">
        <Link to="About" className="link-icons" aria-label="Scroll to about">
          <Icon icon="fa6-solid:circle-chevron-down" />
        </Link>
      </div>
    </StyledHero>
  );
}
