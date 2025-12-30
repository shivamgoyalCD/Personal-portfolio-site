import { useEffect, useRef, useState } from "react";
import ContactModal from "./components/ContactModal";
import Navigation from "./components/Navigation";
import ProjectModal from "./components/ProjectModal";
import Starfield from "./components/Starfield";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Logs from "./sections/Logs";
import Projects from "./sections/Projects";
import Stack from "./sections/Stack";

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );
  const [activeSection, setActiveSection] = useState("hero");
  const [activeProject, setActiveProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [reducedMotion, setReducedMotion] = useState(false);
  const cursorRef = useRef(null);

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const handler = () => setReducedMotion(media.matches);
    if (media.addEventListener) {
      media.addEventListener("change", handler);
    } else {
      media.addListener(handler);
    }
    return () => {
      if (media.removeEventListener) {
        media.removeEventListener("change", handler);
      } else {
        media.removeListener(handler);
      }
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const cursor = cursorRef.current;
    const pointerFine = window.matchMedia("(pointer: fine)").matches;
    if (!pointerFine) {
      return undefined;
    }
    if (cursor) {
      cursor.classList.add("active");
    }
    const interactiveSelector = "a, button, [role='button']";
    let rafId = null;
    const handleMouse = (event) => {
      const { clientX, clientY } = event;
      const xRatio = clientX / window.innerWidth - 0.5;
      const yRatio = clientY / window.innerHeight - 0.5;
      if (rafId) {
        return;
      }
      rafId = requestAnimationFrame(() => {
        if (cursor) {
          cursor.style.left = `${clientX}px`;
          cursor.style.top = `${clientY}px`;
        }
        root.style.setProperty("--mx", (xRatio * 2).toFixed(3));
        root.style.setProperty("--my", (yRatio * 2).toFixed(3));
        rafId = null;
      });
    };
    const handlePointerOver = (event) => {
      if (!cursor) {
        return;
      }
      const target = event.target.closest(interactiveSelector);
      if (target) {
        cursor.classList.add("hover");
      }
    };
    const handlePointerOut = (event) => {
      if (!cursor) {
        return;
      }
      const target = event.target.closest(interactiveSelector);
      if (!target) {
        return;
      }
      const related = event.relatedTarget;
      if (related && target.contains(related)) {
        return;
      }
      cursor.classList.remove("hover");
    };
    window.addEventListener("mousemove", handleMouse);
    document.addEventListener("mouseover", handlePointerOver);
    document.addEventListener("mouseout", handlePointerOut);
    return () => {
      window.removeEventListener("mousemove", handleMouse);
      document.removeEventListener("mouseover", handlePointerOver);
      document.removeEventListener("mouseout", handlePointerOut);
    };
  }, []);

  useEffect(() => {
    const sectionsEls = document.querySelectorAll("section[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.dataset.section);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.1 }
    );
    sectionsEls.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.2 }
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const open = Boolean(activeProject) || contactOpen;
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) {
      return undefined;
    }
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setActiveProject(null);
        setContactOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeProject, contactOpen]);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    setSubmitStatus("sent");
    window.setTimeout(() => setSubmitStatus("idle"), 4000);
  };

  return (
    <div className="app">
      <Starfield />
      <div className="custom-cursor" ref={cursorRef}></div>

      <Navigation
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark"))
        }
      />

      <main>
        <Hero onOpenContact={() => setContactOpen(true)} reducedMotion={reducedMotion} />
        <About />
        <Stack />
        <Projects onSelectProject={setActiveProject} />
        <Experience />
        <Logs />
        <Contact onSubmit={handleContactSubmit} status={submitStatus} />
      </main>

      <footer className="footer">
        BUILT WITH COFFEE AND ASTRONOMICAL AMBITIONS.
      </footer>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

      {contactOpen && (
        <ContactModal
          onClose={() => setContactOpen(false)}
          onSubmit={handleContactSubmit}
          status={submitStatus}
        />
      )}
    </div>
  );
}

export default App;