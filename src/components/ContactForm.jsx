import { FaRocket } from "react-icons/fa";

function ContactForm({ onSubmit, status }) {
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label className="form-field">
        <span>Name</span>
        <input type="text" name="name" placeholder="Commander name" required />
      </label>
      <label className="form-field">
        <span>Email</span>
        <input type="email" name="email" placeholder="you@domain.com" required />
      </label>
      <label className="form-field">
        <span>Message</span>
        <textarea
          name="message"
          placeholder="Tell me about the mission"
          rows="5"
          required
        />
      </label>
      <button
        className={`btn btn-primary launch-btn ${
          status === "sent" ? "launching" : ""
        }`}
        type="submit"
      >
        Launch Request
        <span className="launch-icon" aria-hidden="true">
          <FaRocket />
        </span>
      </button>
      <div className={`launch-status ${status === "sent" ? "show" : ""}`}>
        Launch request queued. I will respond soon.
      </div>
    </form>
  );
}

export default ContactForm;