import SectionHeader from "../components/SectionHeader";
import { timeline } from "../data";

function Experience() {
  return (
    <section id="experience" className="section" data-section="experience">
      <div className="container">
        <SectionHeader
          label="EXPERIENCE"
          title="Orbit Trajectory"
          subtitle="Roles, impact, and mission checkpoints along the journey."
          ghost="Trajectory"
        />
        <div className="timeline reveal">
          {timeline.map((item, index) => (
            <div
              key={item.company}
              className={`timeline-item ${index % 2 === 0 ? "left" : "right"} reveal`}
            >
              <div className="timeline-card">
                <div className="timeline-header">
                  <h3>{item.company}</h3>
                  <span>{item.period}</span>
                </div>
                <p className="timeline-role">{item.role}</p>
                <ul>
                  {item.summary.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
