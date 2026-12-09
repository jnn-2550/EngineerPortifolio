import {
  Server,
  Database,
  ShieldCheck,
  Code2,
  Workflow,
  LockKeyhole,
  ArrowUpRight,
} from "lucide-react";

const backendSkills = [
  {
    icon: Server,
    title: "Node.js & Express",
    description:
      "Building scalable server-side applications, REST APIs and middleware.",
  },
  {
    icon: Database,
    title: "Database Engineering",
    description:
      "Designing relational databases, managing relationships and optimizing SQL queries.",
  },
  {
    icon: ShieldCheck,
    title: "Authentication & Security",
    description:
      "Implementing authentication, authorization, validation and secure API practices.",
  },
  {
    icon: Workflow,
    title: "API Development",
    description:
      "Designing RESTful endpoints and connecting frontend applications to backend services.",
  },
  {
    icon: LockKeyhole,
    title: "Business Logic",
    description:
      "Implementing application rules, processing requests and managing application workflows.",
  },
  {
    icon: Code2,
    title: "System Integration",
    description:
      "Connecting databases, external services and frontend applications into complete systems.",
  },
];

function BackendShowcase() {
  return (
    <section className="backend-showcase" id="backend">
      <div className="backend-container">
        <div className="backend-heading">
          <span className="section-eyebrow">SERVER-SIDE ENGINEERING</span>

          <h2>
            Beyond the Interface.
            <span> Into the Backend.</span>
          </h2>

          <p>
            I develop the systems behind modern web applications, focusing on
            reliable APIs, database architecture, security and application
            logic.
          </p>
        </div>

        <div className="backend-tech-stack">
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MySQL</span>
          <span>REST APIs</span>
          <span>JavaScript</span>
          <span>Git</span>
        </div>

        <div className="backend-grid">
          {backendSkills.map((skill) => {
            const Icon = skill.icon;

            return (
              <article className="backend-card" key={skill.title}>
                <div className="backend-icon">
                  <Icon size={25} />
                </div>

                <h3>{skill.title}</h3>

                <p>{skill.description}</p>
              </article>
            );
          })}
        </div>

        <div className="backend-cta">
          <div>
            <h3>Interested in how my systems work?</h3>
            <p>
              Explore my projects to see backend engineering in practical
              applications.
            </p>
          </div>

          <a href="#projects" className="backend-project-link">
            Explore Projects
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default BackendShowcase;
