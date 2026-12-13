import React, { useState, useEffect } from 'react';
import { Check, Copy, ChevronDown, ChevronRight } from 'lucide-react';

function countWords(text) {
  const trimmed = (text || '').trim();
  if (!trimmed) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

export default function PhaseNotes({ phase, noteText, onChangeNote }) {
  const [justSaved, setJustSaved] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(true);

  useEffect(() => {
    if (!justSaved) {
      return undefined;
    }
    const timer = setTimeout(() => setJustSaved(false), 1800);
    return () => clearTimeout(timer);
  }, [justSaved]);

  function handleTextChange(e) {
    onChangeNote(phase.id, e.target.value);
    setJustSaved(true);
  }

  function handleInsertTemplate() {
    const template = phase.guideQuestions
      .map((question, idx) => `${idx + 1}. ${question}\nRespuesta: `)
      .join('\n\n');

    const separator = noteText && noteText.trim().length > 0 ? '\n\n---\n\n' : '';
    onChangeNote(phase.id, `${noteText || ''}${separator}${template}`);
    setJustSaved(true);
  }

  const words = countWords(noteText);

  return (
    <div className="notebook-container">
      <div className="guide-accordion">
        <div className="guide-accordion-header">
          <button
            type="button"
            className="guide-toggle-btn"
            aria-expanded={guidesOpen}
            onClick={() => setGuidesOpen((prev) => !prev)}
          >
            {guidesOpen ? (
              <ChevronDown size={15} strokeWidth={1.65} />
            ) : (
              <ChevronRight size={15} strokeWidth={1.65} />
            )}
            <span>Preguntas guía de la fase ({phase.guideQuestions.length})</span>
          </button>

          <button type="button" className="btn btn-sm" onClick={handleInsertTemplate}>
            <Copy size={13} strokeWidth={1.65} />
            Insertar en el cuaderno
          </button>
        </div>

        {guidesOpen && (
          <ol className="guide-questions">
            {phase.guideQuestions.map((question, idx) => (
              <li key={idx}>{question}</li>
            ))}
          </ol>
        )}
      </div>

      <label htmlFor={`notes-${phase.id}`} className="sr-only">
        Cuaderno de apuntes para {phase.title}
      </label>
      <textarea
        id={`notes-${phase.id}`}
        className="notebook-editor"
        value={noteText}
        onChange={handleTextChange}
        placeholder="Escribe aquí tus apuntes de campo, comandos clave o respuestas con tus propias palabras..."
      />

      <div className="notebook-footer">
        <span>{words} {words === 1 ? 'palabra' : 'palabras'}</span>
        <span className="autosave-pill" aria-live="polite">
          <Check size={14} strokeWidth={1.8} />
          {justSaved ? 'Guardado hace un instante' : 'Guardado automáticamente'}
        </span>
      </div>
    </div>
  );
}
