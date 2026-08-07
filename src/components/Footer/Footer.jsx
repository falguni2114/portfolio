import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="logo">
          <span className="bracket">&lt;</span>
          <span className="initials">FG</span>
          <span className="bracket">/&gt;</span>
        </div>
        <div>
          <p className="footer-text">Designed & Developed by</p>
          <h3 className="footer-name">Falguni Ghotekar</h3>

          <p className="tagline">
            Crafted with React, JavaScript and a passion for creating modern web
            experiences.
          </p>

          <div className="connect">
            <a
              href="https://github.com/falguni2114"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/falguni-ghotekar-829734262/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:falguniighotekar@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaEnvelope />
            </a>
          </div>

          <p className="copyright">
            &copy; {new Date().getFullYear()} Falguni Ghotekar. All Rights
            Reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
