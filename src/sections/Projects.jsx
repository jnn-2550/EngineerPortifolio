import { ArrowUpRight, Code2, Layers3 } from "lucide-react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Beauty & Cosmetic System",
      category: "FULL-STACK WEB APPLICATION",
      description:
        "A beauty and cosmetics platform designed to provide product discovery, ingredient information, skincare routine management, ordering and staff management capabilities.",
      technologies: ["React", "Node.js", "Express.js", "MySQL"],
      status: "In development",
      icon: <Layers3 size={24} />,
      githubUrl: "",
      liveUrl: "",
    },
    {
      number: "02",
      title: "CareerLens",
      category: "CAREER GUIDANCE SYSTEM",
      description:
        "A proposed career guidance and forecasting system designed to help higher education students explore academic pathways using academic performance, interests and skills.",
      technologies: ["Requirements Engineering", "UML", "System Design"],
      status: "Design & documentation",
      icon: <Code2 size={24} />,
      githubUrl: "",
      liveUrl: "",
    },
    {
      number: "03",
      title: "Currency Converter API",
      category: "API DEVELOPMENT",
      description:
        "A learning project exploring currency conversion, API requests, exchange-rate data and communication between frontend and backend applications.",
      technologies: ["JavaScript", "Node.js", "Express.js", "REST APIs"],
      status: "Learning project",
      icon: <Code2 size={24} />,
      githubUrl: "",
      liveUrl: "",
    },
  ];

  return (
    <section className="projects section-padding" id="projects">
      <div className="section-heading">
        <span className="section-label">03 / SELECTED WORK</span>

        <h2>
          Ideas transformed into <span>projects.</span>
        </h2>

        <p>
          A selection of software projects, system designs and practical
          learning experiences that demonstrate my development journey.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <div className="project-icon">{project.icon}</div>

              <span className="project-number">{project.number}</span>
            </div>

            <span className="project-category">{project.category}</span>

            <h3>{project.title}</h3>

            <p className="project-description">{project.description}</p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-bottom">
              <span className="project-status">{project.status}</span>

              <div className="project-links">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} GitHub repository`}
                  >
                    GitHub <ArrowUpRight size={16} />
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} live demo`}
                  >
                    Live Demo <ArrowUpRight size={16} />
                  </a>
                )}

                {!project.githubUrl && !project.liveUrl && (
                  <span className="project-link-pending">
                    Links coming soon
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
