import "./Modal.css";

/*
  Modal
  -----
  A generic modal component.
  IMPORTANT: When isOpen is false, we return null so no invisible overlay
  can block clicks on the page.
*/

type ModalProps = {
  isOpen: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
};

const Modal = ({ isOpen, title, onClose, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onMouseDown={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onMouseDown={(e) => e.stopPropagation()}>
        {title ? <h2 className="modal-title">{title}</h2> : null}
        <div className="modal-body">{children}</div>

        <button className="modal-close" type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default Modal;
