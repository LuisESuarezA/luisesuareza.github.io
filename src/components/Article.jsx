import React from "react";
import styled from "styled-components";
import { Element } from "react-scroll";
import { Container, Row, Col } from "react-bootstrap";
import { Title } from "./globalStyledComponents";
import { useAppContext } from "../appContext";

const StyledArticle = styled.section`
  .article-card {
    max-width: 720px;
    margin: 0 auto;
    text-align: left;
    padding: 1.5rem;
    border-radius: var(--radius);
    border: var(--border);
    background: var(--surface);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .article-card:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-soft);
  }

  .article-card img {
    width: 100%;
    max-height: 220px;
    object-fit: contain;
    border-radius: 0.5rem;
    margin-bottom: 1rem;
    background: ${({ theme }) =>
      theme.name === "light" ? "#f8fafc" : "#0f172a"};
  }

  .article-card h3 {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
  }

  .article-card p {
    opacity: 0.85;
    margin-bottom: 1rem;
  }

  .article-card a {
    color: var(--primary);
    font-weight: 600;
    text-decoration: none;
  }

  .article-card a:hover {
    text-decoration: underline;
  }
`;

const Article = () => {
  const { t } = useAppContext();

  return (
    <Element name="Article" id="article">
      <StyledArticle className="section">
        <Container>
          <div className="d-flex justify-content-center mb-4">
            <Title>
              <h2>{t.writing.title}</h2>
              <div className="underline"></div>
            </Title>
          </div>
          <Row>
            <Col>
              <article className="article-card">
                <img
                  src="https://nordvpn.com/wp-content/uploads/blog-featured-ransomware-2.svg"
                  alt={t.writing.articleTitle}
                  loading="lazy"
                />
                <h3>{t.writing.articleTitle}</h3>
                <p>{t.writing.articleDescription}</p>
                <a
                  href="https://www.linkedin.com/pulse/ransomware-y-la-computaci%C3%B3n-cu%C3%A1ntica-luis-eduardo-suarez-arroyo-v4tbe"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.writing.readMore}
                </a>
              </article>
            </Col>
          </Row>
        </Container>
      </StyledArticle>
    </Element>
  );
};

export default Article;
