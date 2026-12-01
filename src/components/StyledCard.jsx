import React from "react";
import styled from "styled-components";
import { Icon } from "@iconify/react";
import GH from "../images/GH.svg";
import { Card } from "react-bootstrap";
import { useAppContext } from "../appContext";

const StyledCardComponent = styled.div`
  height: 100%;

  .card {
    height: 100%;
    color: ${({ theme }) => theme.color};
    background: var(--surface);
    border: var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: none;
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-soft);
    }

    .card-img-top {
      height: 11rem;
      object-fit: cover;
      background: ${({ theme }) =>
        theme.name === "light" ? "#e2e8f0" : "#1c2438"};
    }

    .card-body {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      text-align: left;
    }

    .card-title {
      font-family: var(--font-display);
      font-size: 1.15rem;
      margin-bottom: 0;
    }

    .card-text {
      opacity: 0.85;
      font-size: 0.95rem;
      flex-grow: 1;
    }

    .tag-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      margin: 0.25rem 0 0.5rem;
      padding: 0;
      list-style: none;
    }

    .tag-list li {
      padding: 0.2rem 0.55rem;
      border-radius: 0.35rem;
      font-size: 0.75rem;
      font-weight: 600;
      background: ${({ theme }) =>
        theme.name === "light"
          ? "rgba(13, 148, 136, 0.12)"
          : "rgba(94, 234, 212, 0.12)"};
      color: var(--primary);
    }

    .card-link {
      text-decoration: none;
      font-size: 0.95rem;
      font-weight: 600;
      color: ${({ theme }) => theme.color};

      &:hover {
        color: var(--primary);
      }
    }

    .card-footer {
      border-top: var(--border);
      background: transparent;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
  }
`;

export default function StyledCard({
  image,
  name,
  title,
  description,
  url,
  demo,
  tags = [],
}) {
  const { t } = useAppContext();
  const displayName = title || name;

  return (
    <StyledCardComponent>
      <Card>
        <Card.Img
          variant="top"
          src={image ? image : GH}
          alt={displayName}
          className="mx-auto"
        />
        <Card.Body className="overflow-auto">
          <Card.Title>{displayName}</Card.Title>
          {tags.length > 0 && (
            <ul className="tag-list">
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
          <Card.Text>{description}</Card.Text>
        </Card.Body>
        <Card.Footer>
          {demo ? (
            <Card.Link href={demo} target="_blank" rel="noopener noreferrer">
              {t.projects.liveDemo}{" "}
              <Icon icon="icon-park-outline:code-computer" />
            </Card.Link>
          ) : (
            <span />
          )}
          <Card.Link href={url} target="_blank" rel="noopener noreferrer">
            {t.projects.viewOnGithub} <Icon icon="icomoon-free:github" />
          </Card.Link>
        </Card.Footer>
      </Card>
    </StyledCardComponent>
  );
}
