import SectionHeader from "../components/SectionHeader";
import { projects } from "../data";

function Projects({ onSelectProject }) {
  const handleProjectLinkClick = (event) => {
    event.stopPropagation();
    if (event.currentTarget.getAttribute("href") === "#") {
      event.preventDefault();
    }
  };

  return (
    <section id="projects" className="section projects" data-section="projects">
      <div className="container">
        <SectionHeader
          label="PROJECTS"
          title="Deployed Missions"
          subtitle="Flagship builds and the problems they solve in the field."
          ghost="Missions"
        />
        <div className="projects-grid reveal">
          <svg
            className="constellation"
            viewBox="0 0 600 240"
            aria-hidden="true"
          >
            <path d="M40 200 L180 120 L320 160 L420 60 L560 140" fill="none" />
            <circle cx="40" cy="200" r="4" />
            <circle cx="180" cy="120" r="4" />
            <circle cx="320" cy="160" r="4" />
            <circle cx="420" cy="60" r="4" />
            <circle cx="560" cy="140" r="4" />
          </svg>
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="project-card"
              onClick={() => onSelectProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelectProject(project);
                }
              }}
            >
              <div className="project-top">
                <span className="mission-tag">
                  Mission {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="stack-badge">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={project.links.live}
                  onClick={handleProjectLinkClick}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live
                </a>
                <a
                  href={project.links.code}
                  onClick={handleProjectLinkClick}
                  target="_blank"
                  rel="noreferrer"
                >
                  Code
                </a>
                <a
                  href={project.links.case}
                  onClick={handleProjectLinkClick}
                  target="_blank"
                  rel="noreferrer"
                >
                  Case Study
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
