import "../styles/Modal.css";

function GuideModal({ suggestion, onClose }) {
  if (!suggestion) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Implementation Guide</h2>
            <p className="modal-subtitle">{suggestion.id} — {suggestion.title}</p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">×</button>
        </div>
        <div className="modal-body">
          <ol className="guide-steps">
            {suggestion.guide.map((step, index) => (
              <li key={index} className="guide-step">
                <span className="step-number">{index + 1}</span>
                <span className="step-text">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default GuideModal;
