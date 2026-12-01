import React from "react";
import styled from "styled-components";
import { Title } from "./globalStyledComponents";
import { Element } from "react-scroll";
import { Col, Container, Row } from "react-bootstrap";
import { useAppContext } from "../appContext";
import notasMusicales from "../images/notasMusicales.jpg";
import filmLogo from "../images/filmLogo.jpg";
import matraz from "../images/matraz.jpg";
import datos from "../images/datos.jpg";

const images = {
  notasMusicales,
  filmLogo,
  matraz,
  datos,
};

const StyledInterests = styled.section`
  .interest {
    height: 100%;
    text-align: left;
    padding: 1rem;
    border-radius: var(--radius);
    border: var(--border);
    background: var(--surface);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .interest:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-soft);
  }

  .interest img {
    width: 100%;
    height: 160px;
    object-fit: cover;
    border-radius: 0.5rem;
    margin-bottom: 0.9rem;
  }

  .interest h3 {
    font-size: 1.15rem;
    margin-bottom: 0.4rem;
  }

  .interest p {
    margin: 0;
    opacity: 0.85;
    font-size: 0.95rem;
  }
`;

const Interests = () => {
  const { t } = useAppContext();

  return (
    <Element name="Interests" id="interests">
      <StyledInterests className="section">
        <Container>
          <div className="d-flex justify-content-center mb-4">
            <Title>
              <h2>{t.interests.title}</h2>
              <div className="underline"></div>
            </Title>
          </div>
          <Row className="g-4">
            {t.interests.items.map((item) => (
              <Col xs={12} sm={6} lg={3} key={item.id}>
                <article className="interest">
                  <img src={images[item.image]} alt={item.title} loading="lazy" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </StyledInterests>
    </Element>
  );
};

export default Interests;
