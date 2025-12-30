import { FaSatelliteDish, FaServer } from "react-icons/fa";
import SectionHeader from "../components/SectionHeader";

function About() {
  return (
    <section id="about" className="section" data-section="about">
      <div className="container">
        <SectionHeader
          label="ABOUT"
          title="Mission Origin"
          subtitle="Mission log of the journey and the focus areas in orbit."
          ghost="Origin"
        />
        <div className="about-grid">
          <div className="id-card reveal from-left">
            <div className="id-visor"></div>
            <div className="id-avatar">
              <span>SV</span>
            </div>
            <div className="id-details">
              <div className="id-name">Shivam Goyal</div>
              <div className="id-title">Backend and Fullstack</div>
              <div className="id-meta">
                <div>
                  <span>Location</span>
                  <strong>New Delhi, IN</strong>
                </div>
                <div>
                  <span>Specialty</span>
                  <strong>Microservices, APIs</strong>
                </div>
                <div>
                  <span>Experience</span>
                  <strong>2+ years</strong>
                </div>
              </div>
            </div>
            <div className="id-icons">
              <span className="float-icon icon-4">
                <FaSatelliteDish />
              </span>
              <span className="float-icon icon-5">
                <FaServer />
              </span>
            </div>
          </div>
          <div className="about-copy reveal from-right">
            <p>
              Started my journey in software development by building compact
              automation tools, then graduated to mission critical backends that
              support millions of requests every day.
            </p>
            <p>
              Currently working on carrier scale platforms, guiding services
              through high traffic moments and mapping clean paths for new
              product launches.
            </p>
            <p>
              Main focus areas include distributed systems, event driven
              services, and shipping thoughtful developer experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
