import {
  Terminal,
  Database,
  Code2,
  Activity,
  Server,
  Network,
} from "lucide-react";

const skills = [
  {
    icon: Terminal,
    title: "Linux Administration",
    desc: "Linux commands, server checks and troubleshooting",
  },
  {
    icon: Activity,
    title: "Dynatrace",
    desc: "OneAgent, dashboards, IAM and configuration",
  },
  {
    icon: Database,
    title: "Database",
    desc: "MySQL and Oracle SQL",
  },
  {
    icon: Code2,
    title: "Programming",
    desc: "JavaScript, ReactJS and Python",
  },
  {
    icon: Server,
    title: "IT Operations",
    desc: "Incident management and production support",
  },
  {
    icon: Network,
    title: "Banking Technology",
    desc: "CBS, BaNCS-24, UPI, IMPS and ATM",
  },
];

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-heading">
        <p>WHAT I WORK WITH</p>
        <h2>Technical <span>Skills</span></h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div className="skill-card" key={skill.title}>
              <Icon size={30} />
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;