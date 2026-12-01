import React from "react";
import { Element } from "react-scroll";
import styled from "styled-components";
import { Icon } from "@iconify/react";
import { Col, Container, Row } from "react-bootstrap";
import { Title } from "./globalStyledComponents";
import ContactForm from "./ContactForm";
import { profile } from "../data";
import { useAppContext } from "../appContext";

const StyledSection = styled.section`
  .contact-grid {
    max-width: 980px;
    margin: 0 auto;
  }

  .info-panel {
    height: 100%;
    padding: 1.5rem;
    border-radius: var(--radius);
    border: var(--border);
    background: var(--surface);
  }

  .info-panel h3 {
    font-size: 1.2rem;
    margin-bottom: 0.75rem;
  }

  .info-panel p {
    opacity: 0.85;
    margin-bottom: 1.25rem;
  }

  .contact-list {
    display: grid;
    gap: 0.85rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .contact-list a,
  .contact-list span {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    color: inherit;
    text-decoration: none;
    font-weight: 500;
  }

  .contact-list a:hover {
    color: var(--primary);
  }

  .form-wrap {
    padding: 1.5rem;
    border-radius: var(--radius);
    border: var(--border);
    background: var(--surface);
  }
`;

export default function Contact() {
  const { t } = useAppContext();

  return (
    <Element name={"Contact"} id="contact">
      <StyledSection className="section section-muted">
        <Container>
          <div className="d-flex justify-content-center mb-4">
            <Title>
              <h2>{t.contact.title}</h2>
              <div className="underline"></div>
            </Title>
          </div>
          <Row className="g-4 contact-grid">
            <Col xs={12} md={5}>
              <div className="info-panel">
                <h3>{t.contact.heading}</h3>
                <p>{t.contact.blurb}</p>
                <ul className="contact-list">
                  <li>
                    <a href={`mailto:${profile.email}`}>
                      <Icon icon="mdi:email-outline" width="22" />
                      {profile.email}
                    </a>
                  </li>
                  <li>
                    <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                      <Icon icon="mdi:phone-outline" width="22" />
                      {profile.phone}
                    </a>
                  </li>
                  <li>
                    <span>
                      <Icon icon="mdi:map-marker-outline" width="22" />
                      {t.about.location}
                    </span>
                  </li>
                </ul>
              </div>
            </Col>
            <Col xs={12} md={7}>
              <div className="form-wrap">
                <ContactForm />
              </div>
            </Col>
          </Row>
        </Container>
      </StyledSection>
    </Element>
  );
}
