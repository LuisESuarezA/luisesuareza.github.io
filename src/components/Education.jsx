import styled from "styled-components";
import { Element } from "react-scroll";
import { Col, Container, Row } from "react-bootstrap";
import { Title } from "./globalStyledComponents";
import { useAppContext } from "../appContext";

const StyledEducation = styled.section`
  .panel {
    height: 100%;
    padding: 1.5rem;
    border-radius: var(--radius);
    border: var(--border);
    background: var(--surface);
  }

  .panel h3 {
    font-size: 1.25rem;
    margin-bottom: 0.35rem;
  }

  .muted {
    opacity: 0.8;
    margin-bottom: 0.75rem;
  }

  .gpa {
    display: inline-block;
    margin-bottom: 1rem;
    padding: 0.35rem 0.7rem;
    border-radius: 0.4rem;
    background: rgba(13, 148, 136, 0.12);
    color: var(--primary);
    font-weight: 600;
    font-size: 0.9rem;
  }

  .course-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .course-list li {
    padding: 0.35rem 0.65rem;
    border-radius: 0.4rem;
    border: var(--border);
    font-size: 0.85rem;
  }

  .cert-list {
    display: grid;
    gap: 1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .cert-list li {
    padding-bottom: 0.85rem;
    border-bottom: var(--border);
  }

  .cert-list li:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .cert-list strong {
    display: block;
    margin-bottom: 0.15rem;
  }
`;

export default function Education() {
  const { t } = useAppContext();
  const edu = t.education;

  return (
    <Element name="Education" id="education">
      <StyledEducation className="section">
        <Container>
          <div className="d-flex justify-content-center mb-4">
            <Title>
              <h2>{edu.title}</h2>
              <div className="underline"></div>
            </Title>
          </div>
          <Row className="g-4">
            <Col xs={12} lg={7}>
              <div className="panel">
                <h3>{edu.degree}</h3>
                <p className="muted">
                  {edu.school}
                  <br />
                  {edu.location} · {edu.period}
                </p>
                <span className="gpa">
                  {edu.gradeLabel} {edu.grade}
                </span>
                <p className="mb-2 fw-semibold">{edu.courseworkTitle}</p>
                <ul className="course-list">
                  {edu.coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            </Col>
            <Col xs={12} lg={5}>
              <div className="panel">
                <h3>{edu.certificationsTitle}</h3>
                <p className="muted">{edu.certificationsIntro}</p>
                <ul className="cert-list">
                  {edu.certifications.map((cert) => (
                    <li key={cert.id}>
                      <strong>{cert.name}</strong>
                      <span>
                        {cert.issuer} · {cert.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </StyledEducation>
    </Element>
  );
}
