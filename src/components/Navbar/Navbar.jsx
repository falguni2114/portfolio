import { FaDownload, FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";
import { useState } from "react";
import resume from "../../assets/Falguni_Ghotekar_Resume.pdf";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <span className="bracket">&lt;</span>
          <span className="initials">FG</span>
          <span className="bracket">/&gt;</span>
        </div>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li>
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>
          </li>

          <li>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
          </li>

          <li>
            <a href="#skills" onClick={() => setMenuOpen(false)}>
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" onClick={() => setMenuOpen(false)}>
              Projects
            </a>
          </li>

          <li>
            <a href="#certifications" onClick={() => setMenuOpen(false)}>
              Certifications
            </a>
          </li>

          <li>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </li>
        </ul>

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
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Fullscreen Overlay */}
        <div className={menuOpen ? "mobile-menu open" : "mobile-menu"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Skills
          </a>

          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>

          <a href="#certifications" onClick={() => setMenuOpen(false)}>
            Certifications
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

          <a
            href={resume}
            className="mobile-resume"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <FaDownload />
            Resume
          </a>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
