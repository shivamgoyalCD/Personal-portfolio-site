import { FaMoon, FaSun } from "react-icons/fa";
import { sections } from "../data";

function Navigation({ activeSection, theme, onToggleTheme }) {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="logo">Shivam Goyal</div>
        <nav className="nav-links">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={
                activeSection === section.id ? "nav-link active" : "nav-link"
              }
            >
              {section.label}
            </a>
          ))}
        </nav>
        <button className="theme-toggle" type="button" onClick={onToggleTheme}>
          <span className="theme-icon">
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </span>
          <span>{theme === "dark" ? "Space Day" : "Space Night"}</span>
        </button>
      </div>
    </header>
  );
}

export default Navigation;
