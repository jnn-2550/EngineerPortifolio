import { GraduationCap, Code2, Server, Database, Layers } from "lucide-react";

const journeyItems = [
  {
    number: "01",
    title: "Software Engineering Foundations",
    category: "EDUCATION",
    icon: GraduationCap,
    description:
      "Building a strong foundation in software engineering through academic study, problem-solving, algorithms, data structures and software development principles.",
    technologies: ["Software Engineering", "Data Structures", "Algorithms"],
    status: "Academic foundation",
  },
  {
    number: "02",
    title: "Frontend Development",
    category: "DEVELOPMENT",
    icon: Code2,
    description:
      "Learning to build responsive, accessible and interactive user interfaces, with an emphasis on component-based development and maintainable code.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    status: "Continuously developing",
  },
  {
    number: "03",
    title: "Backend Development",
    category: "DEVELOPMENT",
    icon: Server,
    description:
      "Developing an understanding of server-side applications, REST APIs, request handling, authentication concepts and application architecture.",
    technologies: ["Node.js", "Express.js", "REST APIs"],
    status: "Continuously developing",
  },
  {
    number: "04",
    title: "Database Engineering",
    category: "DATA",
    icon: Database,
    description:
      "Learning how to structure, store, retrieve and manage application data using relational databases and database design principles.",
    technologies: ["MySQL", "SQL", "Database Design"],
    status: "Continuously developing",
  },
  {
    number: "05",
    title: "Full-Stack System Development",
    category: "PROJECTS",
    icon: Layers,
    description:
      "Bringing frontend, backend and database technologies together to develop practical software systems and understand how their components communicate.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    status: "Building through projects",
  },
];

function Journey() {
  return (
    <section className="journey-section section-padding" id="journey">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow">THE DEVELOPMENT PROCESS</span>

          <h2>
            My Engineering <span className="text-accent">Journey</span>
          </h2>

          <p>
            A continuous process of learning, experimenting, building and
            improving as I develop my software engineering skills.
          </p>
        </div>

        <div className="journey-intro">
          <div className="journey-intro-icon">
            <GraduationCap size={28} />
          </div>

          <div>
            <span className="journey-intro-label">CURRENT EDUCATION</span>
            <h3>BSc Software Engineering</h3>
            <p>Kisii University</p>
          </div>

          <span className="journey-current-status">Currently studying</span>
        </div>

        <div className="journey-timeline">
          {journeyItems.map((item) => {
            const Icon = item.icon;

            return (
              <article className="journey-card" key={item.number}>
                <div className="journey-card-marker">
                  <span>{item.number}</span>
                </div>

                <div className="journey-card-content">
                  <div className="journey-card-top">
                    <div className="journey-icon">
                      <Icon size={22} />
                    </div>

                    <span className="journey-category">{item.category}</span>
                  </div>

                  <h3>{item.title}</h3>

                  <p className="journey-description">{item.description}</p>

                  <div className="journey-technologies">
                    {item.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="journey-status">
                    <span className="journey-status-dot"></span>
                    {item.status}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="journey-outro">
          <h3>The journey doesn't stop here.</h3>
          <p>
            Every project is an opportunity to learn something new, improve
            existing skills and become a better engineer.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Journey;
