import React, { useState, useEffect } from 'react';
import { Check, Copy } from 'lucide-react';

export default function PhaseNotes({ phase, noteText, onChangeNote }) {
  const [justSaved, setJustSaved] = useState(false);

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

  return (
    <div className="notes-panel">
      <div className="guide-questions-box">
        <div className="guide-questions-header">
          <strong>Preguntas guía de esta fase</strong>
          <button type="button" className="btn btn-sm" onClick={handleInsertTemplate}>
            <Copy size={14} />
            Copiar preguntas guía al cuaderno
          </button>
        </div>
        <ol className="guide-questions-list">
          {phase.guideQuestions.map((question, idx) => (
            <li key={idx}>{question}</li>
          ))}
        </ol>
      </div>

      <label htmlFor={`notes-${phase.id}`} className="sr-only">
        Apuntes personales para {phase.title}
      </label>
      <textarea
        id={`notes-${phase.id}`}
        className="notes-textarea"
        value={noteText}
        onChange={handleTextChange}
        placeholder="Escribe aquí tus resúmenes, comandos útiles o respuestas a las preguntas guía..."
      />

      <div className="notes-status">
        <span>Los apuntes se guardan por fase en tu navegador.</span>
        <span className="autosave-badge" aria-live="polite">
          <Check size={14} />
          {justSaved ? 'Guardado hace un instante' : 'Autoguardado localmente'}
        </span>
      </div>
    </div>
  );
}
