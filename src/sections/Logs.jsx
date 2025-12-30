import SectionHeader from "../components/SectionHeader";
import { logs } from "../data";

function Logs() {
  return (
    <section id="logs" className="section" data-section="logs">
      <div className="container">
        <SectionHeader
          label="LOGS"
          title="Signal Transmissions"
          subtitle="Notes from backend systems, design strategy, and lessons learned."
          ghost="Logs"
        />
        <div className="logs-grid">
          {logs.map((log) => (
            <article key={log.title} className="log-card reveal">
              <div className="log-wave"></div>
              <h3>{log.title}</h3>
              <p>{log.excerpt}</p>
              <div className="log-tags">
                {log.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Logs;
