import React, { useEffect } from 'react';
import { X, AlertTriangle, CheckCircle2, FlaskConical } from 'lucide-react';

export default function LabModal({ lab, isOpen, isCompleted, onToggleComplete, onClose }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !lab) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lab-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <div className="phase-meta" style={{ marginBottom: '0.4rem' }}>
              <span className="pill pill-accent">
                <FlaskConical size={13} />
                {lab.tool}
              </span>
              {isCompleted && (
                <span className="pill pill-success">
                  <CheckCircle2 size={13} />
                  Completado
                </span>
              )}
            </div>
            <h3 id="lab-modal-title">{lab.title}</h3>
          </div>

          <button
            type="button"
            className="btn btn-sm"
            aria-label="Cerrar laboratorio"
            onClick={onClose}
          >
            <X size={16} />
          </button>
        </div>

        <div className="alert alert-warning">
          <AlertTriangle size={18} />
          <div>
            <strong>Aviso ético obligatorio:</strong> {lab.ethicalWarning}
          </div>
        </div>

        <div className="modal-section">
          <h4>Objetivo</h4>
          <p>{lab.objective}</p>
        </div>

        <div className="modal-section">
          <h4>Requisitos previos</h4>
          <ul>
            {lab.prerequisites.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Pasos a seguir</h4>
          <ol>
            {lab.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="modal-section">
          <h4>Resultado esperado</h4>
          <p>{lab.expectedResult}</p>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn" onClick={onClose}>
            Cerrar
          </button>
          <button
            type="button"
            className={`btn ${isCompleted ? 'btn-success' : 'btn-primary'}`}
            onClick={() => onToggleComplete(lab.id)}
          >
            <CheckCircle2 size={16} />
            {isCompleted ? 'Laboratorio completado (desmarcar)' : 'Marcar laboratorio como hecho'}
          </button>
        </div>
      </div>
    </div>
  );
}
