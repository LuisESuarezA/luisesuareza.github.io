import React from "react";
import { useSelector } from "react-redux";
import { selectData } from "../pages/homeSlice";
import styled from "styled-components";
import { Blog, profile } from "../data";
import { Icon } from "@iconify/react";

const StyledSocialLinks = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  a {
    margin: 0 0.65rem;
  }
`;

export default function SocialLinks() {
  const { blog, html_url } = useSelector(selectData);

  return (
    <StyledSocialLinks>
      <a
        href={html_url}
        aria-label="Check out my GitHub profile."
        className="link-icons"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon icon="icomoon-free:github" />
      </a>
      {blog && (
        <a
          href={blog}
          aria-label="External profile link"
          className="link-icons"
          target="_blank"
          rel="noopener noreferrer"
        >
          {Blog}
        </a>
      )}
      <a
        href={`mailto:${profile.email}`}
        aria-label="Send me an email"
        className="link-icons"
      >
        <Icon icon="mdi:email-outline" />
      </a>
    </StyledSocialLinks>
  );
}
