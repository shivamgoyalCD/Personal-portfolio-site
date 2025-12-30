import { useMemo, useState } from "react";
import SectionHeader from "../components/SectionHeader";
import { filters, orbitRadii, techStack } from "../data";

function Stack() {
  const [activeFilter, setActiveFilter] = useState("All");

  const stackGroups = useMemo(() => {
    return filters
      .filter((filter) => filter !== "All")
      .map((filter) => ({
        label: filter,
        items: techStack.filter((item) => item.category === filter),
      }));
  }, []);

  return (
    <section id="stack" className="section" data-section="stack">
      <div className="container">
        <SectionHeader
          label="STACK"
          title="Ship Systems"
          subtitle="Languages, frameworks, and infrastructure powering the fleet."
          ghost="Stack"
        />
        <div className="stack-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={filter === activeFilter ? "filter active" : "filter"}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={filter === activeFilter}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="orbit-map reveal">
          <div className="orbit-ring ring-inner"></div>
          <div className="orbit-ring ring-middle"></div>
          <div className="orbit-ring ring-outer"></div>
          <div className="orbit-core">
            <span>Core Systems</span>
            <small>APIs, reliability, scale</small>
          </div>
          {techStack.map((item) => {
            const radius = orbitRadii[item.orbit];
            const dim = activeFilter !== "All" && item.category !== activeFilter;
            return (
              <button
                key={item.name}
                type="button"
                className={`planet ${dim ? "dim" : ""}`}
                style={{
                  "--angle": `${item.angle}deg`,
                  "--radius": `${radius}px`,
                }}
                aria-label={item.name}
              >
                <span className="planet-dot"></span>
                <span className="planet-label">{item.name}</span>
                <span className="planet-tooltip">{item.detail}</span>
              </button>
            );
          })}
        </div>
        <div className="stack-grid">
          {stackGroups.map((group) => (
            <div className="stack-card reveal" key={group.label}>
              <h3>{group.label}</h3>
              <div className="stack-items">
                {group.items.map((item) => {
                  const dim =
                    activeFilter !== "All" && item.category !== activeFilter;
                  return (
                    <span
                      key={item.name}
                      className={`stack-pill ${dim ? "dim" : ""}`}
                    >
                      {item.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stack;
