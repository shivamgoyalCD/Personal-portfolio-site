import { useEffect, useState } from "react";
import {
  FaAtom,
  FaBolt,
  FaCloud,
  FaCode,
  FaDatabase,
  FaMicrochip,
  FaNetworkWired,
  FaRocket,
  FaSatelliteDish,
  FaServer,
} from "react-icons/fa";
import astronautImage from "../assets/ChatGPT Image Dec 31, 2025, 02_50_47 AM.png";
import { roles } from "../data";

function Hero({ onOpenContact, reducedMotion }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setRoleIndex(0);
      setRoleText(roles[0]);
      setIsDeleting(false);
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }
    const currentRole = roles[roleIndex % roles.length];

    if (!isDeleting && roleText === currentRole) {
      const pause = setTimeout(() => setIsDeleting(true), 1200);
      return () => clearTimeout(pause);
    }

    if (isDeleting && roleText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return undefined;
    }

    const nextLength = roleText.length + (isDeleting ? -1 : 1);
    const timer = setTimeout(
      () => {
        setRoleText(currentRole.slice(0, nextLength));
      },
      isDeleting ? 50 : 90
    );

    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIndex, reducedMotion]);

  return (
    <section id="hero" className="section hero" data-section="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-tag">SYSTEM STATUS: ONLINE [OK]</div>
          <p className="eyebrow">COMMAND CENTER</p>
          <h1 className="hero-title reveal delay-1">Hi, I am Shivam</h1>
          <p className="hero-tagline reveal delay-2">
            Building scalable systems and launching ideas into orbit.
          </p>
          <p className="hero-subtext reveal delay-3">
            Backend and fullstack engineer focused on resilient platforms.
          </p>
          <div className="hero-actions reveal delay-4 pop">
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>
            <a
              className="btn btn-ghost"
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Download Resume
            </a>
          </div>
          <div className="role-typing reveal delay-5">
            <span className="role-label">Current Signal</span>
            <span className="role-text">
              {roleText}
              <span className="cursor-blink">_</span>
            </span>
          </div>
        </div>
        <div className="hero-visual reveal delay-2">
          <div className="astro-image-wrap">
            <div className="floating-icons icons-back" aria-hidden="true">
              <span className="float-icon hero-icon-1 depth-back small">
                <FaCloud />
              </span>
              <span className="float-icon hero-icon-2 depth-back small">
                <FaDatabase />
              </span>
              <span className="float-icon hero-icon-3 depth-mid">
                <FaSatelliteDish />
              </span>
              <span className="float-icon hero-icon-4 depth-back small">
                <FaMicrochip />
              </span>
              <span className="float-icon hero-icon-5 depth-mid small">
                <FaNetworkWired />
              </span>
            </div>
            <img
              src={astronautImage}
              alt="Astronaut at a mission terminal"
              className="astro-image"
            />
            <div className="floating-icons icons-front" aria-hidden="true">
              <span className="float-icon hero-icon-6 depth-front large">
                <FaRocket />
              </span>
              <span className="float-icon hero-icon-7 depth-front">
                <FaCode />
              </span>
              <span className="float-icon hero-icon-8 depth-mid">
                <FaServer />
              </span>
              <span className="float-icon hero-icon-9 depth-front large">
                <FaBolt />
              </span>
              <span className="float-icon hero-icon-10 depth-mid">
                <FaAtom />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
