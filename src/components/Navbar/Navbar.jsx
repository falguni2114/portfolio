import { FaDownload } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <span className="bracket">&lt;</span>
          <span className="initials">FG</span>
          <span className="bracket">/&gt;</span>
        </div>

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
            <a href="#certifications">Certifications</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <a
          href="../../assets/Falguni_Ghotekar_Resume.pdf"
          className="resume-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaDownload />
          Resume
        </a>
      </nav>
    </>
  );
}

export default Navbar;
