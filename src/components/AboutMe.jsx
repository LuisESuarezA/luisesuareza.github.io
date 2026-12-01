import styled, { keyframes } from "styled-components";
import { useSelector } from "react-redux";
import { selectData } from "../pages/homeSlice";
import { Element } from "react-scroll";
import { profile } from "../data";
import { useAppContext } from "../appContext";
import { Col, Container, Row } from "react-bootstrap";
import { Title } from "./globalStyledComponents";

const reveal = keyframes`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const StyledAboutMe = styled.section`
  .about-copy p {
    font-size: clamp(1.05rem, 2vw, 1.2rem);
    max-width: 42rem;
    margin-bottom: 1rem;
  }

  .about-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }

  .meta-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.45rem 0.85rem;
    border-radius: 0.5rem;
    border: var(--border);
    background: var(--surface);
    font-size: 0.95rem;
    animation: ${reveal} 0.5s ease both;
  }

  .avatar-wrap {
    position: relative;
    width: min(100%, 18rem);
    margin: 0 auto;
  }

  .avatar-wrap::before {
    content: "";
    position: absolute;
    inset: -0.65rem;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary), transparent 60%);
    opacity: 0.45;
    z-index: 0;
  }

  .avatar {
    position: relative;
    z-index: 1;
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 50%;
    border: 3px solid var(--primary);
  }

  @media (max-width: 767.98px) {
    .avatar-wrap {
      margin-bottom: 1.75rem;
      width: min(70%, 14rem);
    }

    .about-copy {
      text-align: center;
    }

    .about-copy p {
      margin-left: auto;
      margin-right: auto;
    }

    .about-meta {
      justify-content: center;
    }
  }
`;

export default function AboutMe() {
  const { avatar_url } = useSelector(selectData);
  const { t } = useAppContext();

  return (
    <Element name={"About"} id="about">
      <StyledAboutMe className="section">
        <Container>
          <div className="d-flex justify-content-center mb-4">
            <Title>
              <h2>{t.about.title}</h2>
              <div className="underline"></div>
            </Title>
          </div>
          <Row className="align-items-center g-4">
            <Col xs={12} md={5} className="text-center">
              <div className="avatar-wrap">
                <img
                  src={avatar_url}
                  alt={`${profile.fullName} portrait`}
                  loading="lazy"
                  className="avatar"
                />
              </div>
            </Col>
            <Col xs={12} md={7}>
              <div className="about-copy">
                <p>{t.about.summary}</p>
                <p>{t.about.moreInfo}</p>
                <div className="about-meta">
                  <span className="meta-chip">{t.about.location}</span>
                  {t.about.languages.map((langItem) => (
                    <span className="meta-chip" key={langItem.id}>
                      {langItem.name}: {langItem.level}
                    </span>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </StyledAboutMe>
    </Element>
  );
}
