import { Monitor, Server, Database, Wrench } from "lucide-react";

import "./Skills.css";

function Skills() {
  const skillCategories = [
    {
      icon: <Monitor size={23} />,
      title: "Frontend Development",
      description: "Building interactive and responsive user interfaces.",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Responsive Design"],
    },
    {
      icon: <Server size={23} />,
      title: "Backend Development",
      description: "Developing server-side applications and APIs.",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Java",
        "Spring Boot",
        "Python",
      ],
    },
    {
      icon: <Database size={23} />,
      title: "Databases",
      description: "Working with data storage and database management.",
      skills: ["MySQL", "SQL", "MongoDB", "Database Design"],
    },
    {
      icon: <Wrench size={23} />,
      title: "Development Tools",
      description: "Tools that support software development workflows.",
      skills: ["Git", "GitHub", "VS Code", "Postman", "MySQL Workbench"],
    },
  ];

  return (
    <section className="skills section-padding" id="skills">
      <div className="section-heading">
        <span className="section-label">02 / TECHNICAL TOOLKIT</span>

        <h2>
          Technologies I <span>work with.</span>
        </h2>

        <p>
          A growing collection of technologies, tools and engineering concepts I
          use while learning and building software applications.
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <article className="skill-card" key={category.title}>
            <div className="skill-card-header">
              <div className="skill-icon">{category.icon}</div>

              <span className="skill-card-number">
                {String(skillCategories.indexOf(category) + 1).padStart(2, "0")}
              </span>
            </div>

            <h3>{category.title}</h3>

            <p className="skill-description">{category.description}</p>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
