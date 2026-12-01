import { useAppContext } from "../appContext";
import { Element } from "react-scroll";
import styled from "styled-components";
import { skillData } from "../data";
import { getResumeUrl } from "../i18n";
import { Button, Col, Container, Row } from "react-bootstrap";
import { Title } from "./globalStyledComponents";

const StyledSkills = styled.section`
  .skill-icon {
    padding: 1rem 0.5rem;
    transition: transform 0.25s ease, color 0.25s ease;
  }

  .skill-icon:hover {
    transform: translateY(-4px);
    color: var(--primary);
  }

  .skill-icon figure {
    margin: 0;
  }

  .skill-icon figcaption {
    margin-top: 0.5rem;
    font-weight: 600;
    font-size: 0.95rem;
  }

  .categories {
    display: grid;
    gap: 1rem;
    margin-top: 2rem;
  }

  .category {
    padding: 1.25rem;
    border-radius: var(--radius);
    border: var(--border);
    background: var(--surface);
    text-align: left;
  }

  .category h3 {
    font-size: 1.05rem;
    margin-bottom: 0.75rem;
    color: var(--primary);
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .tags li {
    padding: 0.3rem 0.65rem;
    border-radius: 0.4rem;
    background: ${({ theme }) =>
      theme.name === "light" ? "rgba(13, 148, 136, 0.1)" : "rgba(94, 234, 212, 0.1)"};
    font-size: 0.88rem;
  }

  @media (min-width: 768px) {
    .categories {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 992px) {
    .categories {
      grid-template-columns: repeat(4, 1fr);
    }
  }
`;

export default function Skills() {
  const { theme, t, lang } = useAppContext();
  const resume = getResumeUrl(lang);

  return (
    <Element name={"Skills"} id="skills">
      <StyledSkills className="section section-muted">
        <Container className="text-center">
          <Title>
            <h2>{t.skills.title}</h2>
            <div className="underline"></div>
          </Title>
          <Row className="mt-2 align-items-center justify-content-center">
            {skillData.map((skills) => (
              <Col xs={4} sm={3} lg={2} key={skills.id} className="skill-icon my-3">
                <figure>
                  {skills.skill}
                  <figcaption>{skills.name}</figcaption>
                </figure>
              </Col>
            ))}
          </Row>
          <div className="categories">
            {t.skills.categories.map((category) => (
              <div className="category" key={category.id}>
                <h3>{category.title}</h3>
                <ul className="tags">
                  {category.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a href={resume} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              variant={theme === "light" ? "outline-dark" : "outline-light"}
              className="mt-4"
            >
              {t.skills.downloadResume}
            </Button>
          </a>
        </Container>
      </StyledSkills>
    </Element>
  );
}
