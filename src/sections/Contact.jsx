import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";
import ContactForm from "../components/ContactForm";
import SectionHeader from "../components/SectionHeader";

function Contact({ onSubmit, status }) {
  return (
    <section id="contact" className="section" data-section="contact">
      <div className="container">
        <SectionHeader
          label="CONTACT"
          title="Request Docking"
          subtitle="Open a channel for collaboration, hiring, or shared ideas."
          ghost="Contact"
        />
        <div className="contact-grid">
          <div className="contact-copy reveal">
            <h3>Ready to collaborate?</h3>
            <p>
              Want to build systems, launch new products, or swap space and
              system design ideas? Send a message and we will sync.
            </p>
            <div className="socials">
              <a
                href="#"
                aria-label="GitHub"
                onClick={(event) => event.preventDefault()}
              >
                <FaGithub />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                onClick={(event) => event.preventDefault()}
              >
                <FaLinkedinIn />
              </a>
              <a href="mailto:hello@example.com" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>
          <div className="contact-panel reveal">
            <ContactForm onSubmit={onSubmit} status={status} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
