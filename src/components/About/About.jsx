import "./About.css";
import {
  FaReact,
  FaLaptopCode,
  FaPalette,
  FaMobileAlt,
  FaRocket,
  FaPuzzlePiece,
} from "react-icons/fa";

function About() {
  const highlights = [
    {
      icon: <FaReact />,
      title: "React Development",
      description: "Building reusable and scalable frontend applications.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Clean Code",
      description: "Writing maintainable and well-structured code.",
    },
    {
      icon: <FaPalette />,
      title: "Modern UI",
      description: "Creating beautiful and intuitive user interfaces.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Responsive Design",
      description: "Optimized experiences across all screen sizes.",
    },
    {
      icon: <FaRocket />,
      title: "Performance",
      description: "Fast loading and optimized frontend experiences.",
    },
    {
      icon: <FaPuzzlePiece />,
      title: "Problem Solving",
      description: "Enjoy solving real-world frontend challenges.",
    },
  ];

  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-left">
          <span className="section-tag">ABOUT ME</span>

          <h2>
            Passionate about creating
            <span> modern web experiences.</span>
          </h2>

          <div className="divider">
            <span></span>
          </div>

          <p>
            I'm a Frontend Developer passionate about building modern,
            responsive, and accessible web applications using React, JavaScript,
            HTML, CSS, and modern frontend technologies.
          </p>

          <p>
            I enjoy transforming ideas into interactive user experiences while
            continuously improving my skills through real-world projects,
            learning new technologies, and following industry best practices.
          </p>

          <p>
            My goal is to create applications that are visually appealing,
            user-friendly, and performant while writing clean, maintainable
            code.
          </p>
        </div>

        <div className="about-right">
          {highlights.map((item, index) => (
            <div className="about-card" key={index}>
              <div className="card-header">
                <div className="about-icon">{item.icon}</div>

                <h3>{item.title}</h3>
              </div>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
