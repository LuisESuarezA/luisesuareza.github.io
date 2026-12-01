import styled from "styled-components";
import SocialLinks from "./SocialLinks";
import { profile } from "../data";
import { useAppContext } from "../appContext";

const StyledFooter = styled.footer`
  min-height: var(--min-footer-height);
  background: linear-gradient(120deg, var(--primary-dark), var(--primary));
  color: #f8fafc;

  a {
    color: #f8fafc;

    &:hover {
      color: #ccfbf1;
    }
  }

  .footer-inner {
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
    align-items: center;
    justify-content: space-between;
  }

  .credit {
    margin: 0;
    font-size: 0.95rem;
    opacity: 0.95;
  }
`;

export default function Footer() {
  const year = new Date().getFullYear();
  const { t } = useAppContext();

  return (
    <StyledFooter className="d-flex align-items-center p-3">
      <div className="footer-inner">
        <p className="credit">
          © {year} {profile.fullName}. {t.footer.rights}.
        </p>
        <SocialLinks />
      </div>
    </StyledFooter>
  );
}
