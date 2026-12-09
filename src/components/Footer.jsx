import { ArrowUp, Code2 } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Engineering", href: "#backend" },
    { label: "Journey", href: "#journey" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-icon">
                <Code2 size={21} />
              </span>

              <span>
                ENGINEER'S <strong>BLUEPRINT</strong>
              </span>
            </a>

            <p>
              Building beyond the interface. Exploring technology, developing
              practical solutions and growing through software engineering.
            </p>
          </div>

          <div className="footer-navigation">
            <h3>EXPLORE</h3>

            <nav aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-connect">
            <h3>CONNECT</h3>

            <p>
              Interested in technology, software development and meaningful
              collaboration.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub homepage - replace with your profile"
              >
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn homepage - replace with your profile"
              >
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} ENGINEER'S BLUEPRINT. All rights reserved.</p>

          <a href="#home" className="back-to-top">
            Back to top
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
