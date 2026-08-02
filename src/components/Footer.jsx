import { FiGithub, FiLinkedin, FiArrowUp } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { profile, navLinks } from "../data/resumeData";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">VG</span>
          <p className="footer__tagline">
            Full Stack Java Developer building secure, production-ready web applications.
          </p>
        </div>

        <div className="footer__links">
          <span className="footer__col-title">Quick Links</span>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer__socials">
          <span className="footer__col-title">Elsewhere</span>
          <div className="footer__social-row">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FiGithub size={16} />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={16} />
            </a>
            <a href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
              <SiLeetcode size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <button className="footer__top-btn" onClick={scrollTop} aria-label="Back to top">
          <FiArrowUp size={15} />
        </button>
      </div>
    </footer>
  );
}
