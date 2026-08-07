import "./Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <div className="section-title">
          <span className="section-tag">MY SKILLS</span>

          <h2>
            Technologies I use to build
            <span> modern web applications.</span>
          </h2>

          <div className="divider">
            <span></span>
          </div>

          <p>
            My primary frontend technologies and tools that I use to create
            responsive, scalable and user-friendly web applications.
          </p>
        </div>

        <div className="code-editor">
          <div className="editor-header">
            <div className="window-buttons">
              <span className="red"></span>
              <span className="yellow"></span>
              <span className="green"></span>
            </div>

            <p>skills.js</p>
          </div>

          <div className="editor-body">
            <pre>
              <code>{`1  const frontendDeveloper = {

2      languages: [

3          "HTML5",

4          "CSS3",

5          "JavaScript"

6      ],

7

8      framework: "React",

9

10     versionControl: [

11         "Git",

12         "GitHub"

13     ],

14

15     tools: [

16         "VS Code"
18     ]

19 };

20

21 export default frontendDeveloper;

22`}</code>
              <span className="cursor"></span>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
