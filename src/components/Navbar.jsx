import { useEffect, useState } from "react";
import { FiSun, FiMoon, FiMenu, FiX, FiDownload } from "react-icons/fi";
import { navLinks } from "../data/resumeData";
import { useActiveSection } from "../hooks/useActiveSection";
import "./Navbar.css";

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(navLinks.map((l) => l.href.replace("#", "")));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <a href="#home" className="nav__logo" aria-label="Vishwas Gour — home">
          <span className="nav__logo-mark">VG</span>
          <span className="nav__logo-text">vishwas.dev</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav__link ${
                active === link.href.replace("#", "") ? "nav__link--active" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            className="nav__icon-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <FiSun size={17} /> : <FiMoon size={17} />}
          </button>
          <a href="/resume.pdf" download className="btn btn--primary nav__resume-btn">
            <FiDownload size={15} /> Resume
          </a>
          <button
            className="nav__icon-btn nav__menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX size={19} /> : <FiMenu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="nav__mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav__mobile-link"
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
          <a href="/resume.pdf" download className="btn btn--primary nav__mobile-resume">
            <FiDownload size={15} /> Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
