import { useState } from "react";
import { Menu, X,ArrowUpRight } from "lucide-react";

import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* LOGO */}
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-bracket">&lt;</span>
          James<span className="logo-highlight">Dev</span>
          <span className="logo-bracket">/&gt;</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="navbar-links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </nav>

        {/* NAVIGATION ACTIONS */}
        <div className="navbar-actions">
          <div className="navbar-socials">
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
          <ThemeToggle />

          <a href="#contact" className="nav-hire-button">
            Hire Me
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div className={`mobile-navigation ${menuOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="mobile-nav-link"
            onClick={closeMenu}
          >
            {link.name}
          </a>
        ))}

        <div className="mobile-nav-actions">
          <ThemeToggle />

          <a href="#contact" className="nav-hire-button" onClick={closeMenu}>
            Hire Me
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
