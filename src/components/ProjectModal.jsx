import { useEffect, useMemo, useState } from "react";
import Modal from "./Modal";

const normalizeShot = (shot) => {
  if (typeof shot === "string") {
    return { title: shot };
  }
  return shot;
};

function ProjectModal({ project, onClose }) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  const shots = useMemo(() => {
    if (!project) {
      return [];
    }
    return (project.mission.screenshots || []).map(normalizeShot);
  }, [project]);

  const shotCount = shots.length;
  const activeShot = shots[activeShotIndex] || null;

  useEffect(() => {
    setActiveShotIndex(0);
  }, [project]);

  const handlePrevShot = () => {
    if (shotCount === 0) {
      return;
    }
    setActiveShotIndex((prev) => (prev - 1 + shotCount) % shotCount);
  };

  const handleNextShot = () => {
    if (shotCount === 0) {
      return;
    }
    setActiveShotIndex((prev) => (prev + 1) % shotCount);
  };

  if (!project) {
    return null;
  }

  return (
    <Modal onClose={onClose}>
      <div className="modal-header">
        <p className="section-label">MISSION LOG</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
      </div>
      <div className="modal-grid">
        <div>
          <h4>Problem Statement</h4>
          <p>{project.mission.problem}</p>
        </div>
        <div>
          <h4>Architecture</h4>
          <p>{project.mission.architecture}</p>
          <div className="architecture-frame">
            <div className="architecture-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="architecture-label">
              {project.mission.architectureSketch || "Sketch placeholder"}
            </div>
          </div>
        </div>
        <div>
          <h4>Key Features</h4>
          <ul>
            {project.mission.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Challenges Solved</h4>
          <ul>
            {project.mission.challenges.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      {shotCount > 0 && (
        <div className="modal-carousel">
          <div className="shot-card large">
            {activeShot?.src ? (
              <img
                src={activeShot.src}
                alt={activeShot.title || "Screenshot"}
              />
            ) : (
              <div className="shot-placeholder">
                <span>{activeShot?.title}</span>
                <span className="shot-sub">Screenshot placeholder</span>
              </div>
            )}
          </div>
          <div className="carousel-controls">
            <button
              type="button"
              onClick={handlePrevShot}
              disabled={shotCount < 2}
            >
              Previous
            </button>
            <span className="carousel-count">
              Frame {String(activeShotIndex + 1).padStart(2, "0")} /{" "}
              {String(shotCount).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={handleNextShot}
              disabled={shotCount < 2}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default ProjectModal;