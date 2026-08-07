import "./Contact.css";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

function Contact() {
  const contacts = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "falgunighotekar@gmail.com",
      link: "mailto:falgunighotekar@gmail.com",
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/falguni-ghotekar-829734262/",
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "github.com/falguni2114",
      link: "https://github.com/falguni2114",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "Maharashtra, India",
    },
  ];

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <span className="section-tag">CONTACT</span>

        <h2>
          Let's <span>Connect.</span>
        </h2>

        <p className="contact-description">
          I'm currently seeking Frontend Developer opportunities and enjoy
          building modern, responsive, and user-focused web applications.
          Whether you have a job opportunity, freelance project, or simply want
          to connect, I'd love to hear from you.
        </p>

        <div className="contact-grid">
          {contacts.map((item, index) =>
            item.link ? (
              <a
                key={index}
                href={item.link}
                className="contact-card"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contact-icon">{item.icon}</div>

                <div className="contact-content">
                  <h3>{item.title}</h3>
                  <p>{item.value}</p>
                </div>

                <FaArrowRight className="arrow" />
              </a>
            ) : (
              <div key={index} className="contact-card">
                <div className="contact-icon">{item.icon}</div>

                <div className="contact-content">
                  <h3>{item.title}</h3>
                  <p>{item.value}</p>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
