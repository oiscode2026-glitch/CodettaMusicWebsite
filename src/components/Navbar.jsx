import { useState } from "react";
import { navLinks } from "../data/content";

function Navbar({ theme, onThemeToggle }) {
  const [open, setOpen] = useState(false);

  const handleNavClick = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a href="#home" className="brand" onClick={handleNavClick}>
          <span className="brand-mark" aria-hidden="true">
            CM
          </span>
          Codetta Music
        </a>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-links ${open ? "open" : ""}`}>
          {navLinks.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={handleNavClick}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="theme-switch"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={onThemeToggle}
            >
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
          </li>
          <li>
            <a href="#partnership" className="nav-cta" onClick={handleNavClick}>
              Partner With Us
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
