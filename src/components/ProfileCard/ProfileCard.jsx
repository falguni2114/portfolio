import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaFolderOpen,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
} from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import profilePhoto from "../../assets/profile_photo.png";
import resume from "../../assets/Falguni_Ghotekar_Resume.pdf";
import "./ProfileCard.css";

function ProfileCard() {
  return (
    <>
      <section className="hero">
        <section className="profile-card">
          <div className="availability-badge">
            <p>Open to Full-time, Part-time, and Freelance Opportunities</p>
          </div>

          <div className="headline">
            <h1>Frontend Developer | Falguni Ghotekar</h1>
          </div>

          <div className="subtext">
            <p>
              I build responsive, accessible, and user-friendly web applications
              using React, JavaScript, HTML, CSS, and modern frontend
              technologies.
            </p>
          </div>

          <div className="buttons">
            <a href="#projects">
              <button className="primary-btn">
                <FaFolderOpen />
                <span>View Projects</span>
              </button>
            </a>

            <a href={resume} download>
              <button className="secondary-btn">
                <FaDownload />
                <span>Download Resume</span>
              </button>
            </a>
          </div>

          <br />
          <div className="section-heading">
            <h2>Let's Connect</h2>
            <div className="divider">
              <span></span>
            </div>
          </div>

          <div className="connect">
            <a
              href="https://github.com/falguni2114"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <FaGithub />
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/falguni-ghotekar-829734262/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <FaLinkedin />
              </span>
            </a>

            <a
              href="mailto:falguniighotekar@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <FaEnvelope />
              </span>
            </a>
          </div>
        </section>

        <div className="hero-visual">
          <div className="profile-img">
            <img src={profilePhoto} alt="Falguni Ghotekar" />
          </div>
          <FaReact className="icon react" />
          <FaHtml5 className="icon html" />
          <FaCss3Alt className="icon css" />
          <SiJavascript className="icon js" />
          <FaGitAlt className="icon git" />
          <FaGithub className="icon github" />
        </div>
      </section>
    </>
  );
}

export default ProfileCard;
