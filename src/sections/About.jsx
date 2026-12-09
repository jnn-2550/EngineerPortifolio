import { Code2, Database, Layers3 } from "lucide-react";
import "./About.css";

function About() {
  const strengths = [
    {
      icon: <Code2 size={22} />,
      title: "Frontend Development",
      description:
        "Building responsive and interactive user interfaces using React, JavaScript, HTML and CSS.",
    },
    {
      icon: <Database size={22} />,
      title: "Backend Development",
      description:
        "Developing server-side applications, REST APIs and database-driven systems.",
    },
    {
      icon: <Layers3 size={22} />,
      title: "System Thinking",
      description:
        "Understanding how application components, business logic and databases work together.",
    },
  ];

  return (
    <section className="about section-padding" id="about">
      <div className="section-heading">
        <span className="section-label">01 / ABOUT ME</span>
        <h2>
          More than writing <span>code.</span>
        </h2>
        <p>
          Understanding problems, designing solutions and building systems that
          deliver value.
        </p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>My engineering journey</h3>

          <p>
            I am a Software Engineering student at Kisii University with a
            growing interest in full-stack web development and software system
            design.
          </p>

          <p>
            My learning journey involves developing user interfaces, building
            backend services, working with relational databases and
            understanding how different parts of software applications
            communicate.
          </p>

          <p>
            I believe good software engineering goes beyond making an
            application work. It involves writing maintainable code,
            understanding user requirements, considering security and
            continuously improving solutions.
          </p>

          <p>
            My goal is to grow into a well-rounded software engineer capable of
            designing and developing reliable, real-world applications.
          </p>
        </div>

        <div className="about-strengths">
          {strengths.map((item) => (
            <article className="strength-card" key={item.title}>
              <div className="strength-icon">{item.icon}</div>

              <div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
