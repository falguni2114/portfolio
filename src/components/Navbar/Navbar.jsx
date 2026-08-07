import { FaDownload, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import "./Navbar.css";
import resume from "../../assets/Falguni_Ghotekar_Resume.pdf";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <span className="bracket">&lt;</span>
        <span className="initials">FG</span>
        <span className="bracket">/&gt;</span>
      </div>

      {/* Desktop Navigation */}
      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>

        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#skills">Skills</a>
        </li>

        <li>
          <a href="#projects">Projects</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      {/* Desktop Resume */}
      <a
        href={resume}
        className="resume-btn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaDownload />
        Resume
      </a>

      {/* Mobile Menu Button */}
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Apple Style Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <a href="#home" onClick={closeMenu}>
          Home
        </a>

        <a href="#about" onClick={closeMenu}>
          About
        </a>

        <a href="#skills" onClick={closeMenu}>
          Skills
        </a>

        <a href="#projects" onClick={closeMenu}>
          Projects
        </a>

        <a href="#certifications" onClick={closeMenu}>
          Certifications
        </a>

        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>

        {/* Bottom Branding */}
        <div className="mobile-footer">
          <div className="mobile-logo">
            <span className="bracket">&lt;</span>
            <span className="initials">FG</span>
            <span className="bracket">/&gt;</span>
          </div>

          <p>Frontend Developer</p>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
