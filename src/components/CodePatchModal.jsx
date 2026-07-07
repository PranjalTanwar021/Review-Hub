import "../styles/Modal.css";

function CodePatchModal({ suggestion, onClose }) {
  if (!suggestion) return null;

  const renderDiffLines = (patch) => {
    return patch.split("\n").map((line, index) => {
      let className = "diff-line";
      if (line.startsWith("+")) className += " diff-added";
      else if (line.startsWith("-")) className += " diff-removed";

      return (
        <div key={index} className={className}>
          <span className="diff-line-number">{index + 1}</span>
          <span className="diff-line-content">{line}</span>
        </div>
      );
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Code Patch</h2>
            <p className="modal-subtitle">{suggestion.id} — {suggestion.component}</p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">×</button>
        </div>
        <div className="modal-body">
          <div className="diff-container">
            {renderDiffLines(suggestion.codePatch)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CodePatchModal;
