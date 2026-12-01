import styled from "styled-components";
import { Element } from "react-scroll";
import { Container } from "react-bootstrap";
import { Title } from "./globalStyledComponents";
import { useAppContext } from "../appContext";

const StyledExperience = styled.section`
  .timeline {
    position: relative;
    max-width: 860px;
    margin: 0 auto;
    display: grid;
    gap: 1.25rem;
  }

  .timeline::before {
    content: "";
    position: absolute;
    left: 0.55rem;
    top: 0.4rem;
    bottom: 0.4rem;
    width: 2px;
    background: linear-gradient(
      to bottom,
      var(--primary-light),
      var(--primary),
      transparent
    );
  }

  .item {
    position: relative;
    padding: 1.25rem 1.25rem 1.25rem 2.25rem;
    border-radius: var(--radius);
    background: var(--surface);
    border: var(--border);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .item:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-soft);
  }

  .item::before {
    content: "";
    position: absolute;
    left: 0.3rem;
    top: 1.55rem;
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 50%;
    background: var(--primary);
    box-shadow: 0 0 0 4px rgba(13, 148, 136, 0.2);
  }

  .period {
    display: inline-block;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--primary);
    margin-bottom: 0.35rem;
  }

  h3 {
    font-size: clamp(1.15rem, 2.5vw, 1.4rem);
    margin-bottom: 0.15rem;
  }

  .company {
    opacity: 0.8;
    margin-bottom: 0.85rem;
  }

  ul {
    margin: 0;
    padding-left: 1.1rem;
  }

  li {
    margin-bottom: 0.4rem;
  }

  @media (min-width: 768px) {
    .timeline::before {
      left: 1.1rem;
    }

    .item {
      padding-left: 3rem;
    }

    .item::before {
      left: 0.85rem;
    }
  }
`;

export default function Experience() {
  const { t } = useAppContext();

  return (
    <Element name="Experience" id="experience">
      <StyledExperience className="section section-muted">
        <Container>
          <div className="d-flex justify-content-center mb-4">
            <Title>
              <h2>{t.experience.title}</h2>
              <div className="underline"></div>
            </Title>
          </div>
          <div className="timeline">
            {t.experience.items.map((job) => (
              <article className="item" key={job.id}>
                <span className="period">{job.period}</span>
                <h3>{job.role}</h3>
                <p className="company">
                  {job.company} · {job.location}
                </p>
                <ul>
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </StyledExperience>
    </Element>
  );
}
