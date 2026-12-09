import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-status">
            <span className="status-dot"></span>
            Available for opportunities
          </span>

          <p className="hero-intro">Hello, I'm</p>

          <h1>
            James <span>Nyambura</span>
          </h1>

          <h2>Software Engineer & Full-Stack Developer</h2>

          <p className="hero-description">
            I build modern web applications, develop reliable backend systems
            and transform ideas into practical digital solutions using modern
            technologies.
          </p>

          <div className="hero-tech">
            <span>React</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MySQL</span>
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary-button">
              Explore My Work
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="hero-secondary-button">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-code-card">
            <div className="code-card-header">
              <span></span>
              <span></span>
              <span></span>
              <p>developer.js</p>
            </div>

            <div className="code-card-content">
              <p>
                <span>const</span> developer = {"{"}
              </p>
              <p className="code-indent">
                name: <span>"James Nyambura"</span>,
              </p>
              <p className="code-indent">
                role: <span>"Software Engineer"</span>,
              </p>
              <p className="code-indent">
                frontend: <span>"React"</span>,
              </p>
              <p className="code-indent">
                backend: <span>"Node.js"</span>,
              </p>
              <p className="code-indent">
                database: <span>"MySQL"</span>,
              </p>
              <p className="code-indent">
                passion: <span>"Building solutions"</span>
              </p>
              <p>{"};"}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
