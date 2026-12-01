import React from "react";
import { useAppContext } from "../appContext";
import { useSelector } from "react-redux";
import {
  selectData,
  selectError,
  selectIsLoading,
} from "../pages/allProjectsSlice";
import { Link } from "react-router-dom";
import { Element } from "react-scroll";
import { filteredProjects } from "../data";
import { Icon } from "@iconify/react";
import { Button, Col, Container, Row } from "react-bootstrap";
import { Title, Loading } from "./globalStyledComponents";
import StyledCard from "./StyledCard";

export default function Projects() {
  const [mainProjects, setMainProjects] = React.useState([]);
  const { theme, t } = useAppContext();
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const data = useSelector(selectData);

  React.useEffect(
    function () {
      if (!data.length) {
        setMainProjects([]);
        return;
      }

      const byName = Object.fromEntries(data.map((repo) => [repo.name, repo]));
      const featured = t.projects.featured;

      const enrich = (repo) => {
        const meta = featured[repo.name] || {};
        return {
          ...repo,
          title: meta.title || repo.name,
          description: meta.description || repo.description,
          tags: meta.tags || [],
        };
      };

      if (filteredProjects.length) {
        const curated = filteredProjects
          .map((name) => byName[name])
          .filter(Boolean)
          .map(enrich);

        setMainProjects(curated.length ? curated : data.slice(0, 3).map(enrich));
        return;
      }

      setMainProjects(data.slice(0, 3).map(enrich));
    },
    [data, t]
  );

  return (
    <Element name={"Projects"} id="projects">
      <section className="section section-muted">
        <Container>
          <div className="d-flex justify-content-center mb-2">
            <Title>
              <h2>{t.projects.title}</h2>
              <div className="underline"></div>
            </Title>
          </div>
          <p className="text-center mb-4" style={{ opacity: 0.8 }}>
            {t.projects.subtitle}
          </p>
          {isLoading && (
            <Container className="d-flex justify-content-center">
              <Loading />
            </Container>
          )}
          {error && <h2 className="text-center">{error}</h2>}
          {!isLoading && !error && data.length === 0 && (
            <h2 className="text-center">{t.projects.empty}</h2>
          )}
          {mainProjects.length !== 0 && (
            <>
              <Row xs={1} md={2} className="g-4 justify-content-center">
                {mainProjects.map(function ({
                  id,
                  image,
                  name,
                  title,
                  description,
                  html_url,
                  homepage,
                  tags,
                }) {
                  return (
                    <Col key={id} lg={6} xl={5}>
                      <StyledCard
                        image={image}
                        name={name}
                        title={title}
                        description={description}
                        url={html_url}
                        demo={homepage}
                        tags={tags}
                      />
                    </Col>
                  );
                })}
              </Row>
              {data.length > filteredProjects.length && (
                <Container className="text-center mt-5">
                  <Link to="/All-Projects">
                    <Button
                      size="lg"
                      variant={
                        theme === "light" ? "outline-dark" : "outline-light"
                      }
                    >
                      {t.projects.allProjects}{" "}
                      <Icon icon="icomoon-free:github" />
                    </Button>
                  </Link>
                </Container>
              )}
            </>
          )}
        </Container>
      </section>
    </Element>
  );
}
