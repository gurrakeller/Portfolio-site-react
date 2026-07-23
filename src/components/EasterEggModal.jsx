import React from "react";

function EasterEggModal({ show, onClose }) {
  if (!show) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabindex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">🎉 Du hittade påskägget!</h5>
            <button type="button" className="btn-close" onClick={onClose} aria-label="Stäng"></button>
          </div>
          <div className="modal-body">
            <p>Du skrev in <strong>1337</strong> på tangentbordet! Du är en riktig React-hacker! 👾</p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Stäng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EasterEggModal;
