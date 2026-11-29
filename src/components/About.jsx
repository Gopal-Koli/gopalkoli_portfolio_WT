import { Code2,Server,GraduationCap} from "lucide-react";

function About() {
    return (
        <section id ="about" className="section about">
            <div className="section-heading">
                <p> GET TO KNOW ME</p>

<h2>About <span>Me</span></h2> 
          </div>

          <div className="about-grid">
            <div>
                <h3>
                               Building my knowledge,
            exploring technology and
            creating meaningful solutions. 
                </h3>
                <p>
                        Currently, I'm pursuing Master of Computer
            Applications (MCA), where I'm expanding my
            knowledge of computer applications, programming
            and modern technologies.
                </p>

                  <p>
            I'm particularly interested in DevOps,
            Cloud Computing and Dynatrace Observblity Engineering . I enjoy
            learning new technologies and developing
            practical projects that solve real-world problems.
          </p>

            </div>
            <div className="about-cards">
                <div className="info-card">
                    <GraduationCap />
                    <h4> MCA Student</h4>
                    <p> Master of Computer Applications . 2026-Present</p>
                </div>
                <div className="info-card">
            <Server />
            <h4>Technology & Operations</h4>
            <p>Linux · Shell Scripting · DevOps · Cloud</p>
          </div>

          <div className="info-card">
            <Code2 />
            <h4>Development</h4>
            <p>ReactJS · JavaScript · Python · SQL</p>
          </div>

            </div>
          </div>
        </section>
    )
}export default About;