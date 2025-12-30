import ContactForm from "./ContactForm";
import Modal from "./Modal";

function ContactModal({ onClose, onSubmit, status }) {
  return (
    <Modal onClose={onClose}>
      <div className="modal-header">
        <p className="section-label">CONTACT PORTAL</p>
        <h3>Open Docking Channel</h3>
        <p>Send a quick transmission and I will respond soon.</p>
      </div>
      <ContactForm onSubmit={onSubmit} status={status} />
    </Modal>
  );
}

export default ContactModal;