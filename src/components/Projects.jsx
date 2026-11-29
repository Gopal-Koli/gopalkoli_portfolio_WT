import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Farmer Buddy",
    category: "AI / Web Application",
    description:
      "An agriculture platform providing useful farming information and AI-powered assistance to farmers.",
    tech: ["React", "Node.js", "MongoDB", "Gemini AI"],
  },
  {
    number: "02",
    title: "Plant Disease Detection",
    category: "Artificial Intelligence",
    description:
      "An AI-based application that analyzes plant leaf images to help identify possible plant diseases.",
    tech: ["Python", "Gemini API", "Gradio"],
  },
  {
    number: "03",
    title: "Incident Management Portal",
    category: "IT Operations / Web Application",
    description:
      "A portal for creating, tracking, escalating and managing IT incidents with reporting capabilities.",
    tech: ["React", "Flask", "MySQL", "Python"],
  },
  {
    number: "04",
    title: "Task Management Application",
    category: "Frontend Development",
    description:
      "A task management application designed to organize, manage and track daily tasks.",
    tech: ["React", "Redux", "Vite"],
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <p>WHAT I'VE BUILT</p>
        <h2>Featured <span>Projects</span></h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-top">
              <span>{project.number}</span>
              <ArrowUpRight size={23} />
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="tech-stack">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;