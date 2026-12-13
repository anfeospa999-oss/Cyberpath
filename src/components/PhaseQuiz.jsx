import React, { useState } from 'react';
import { Award, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';

export default function PhaseQuiz({ quiz, savedResult, onSaveQuizAttempt }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedAttempt, setSubmittedAttempt] = useState(null);
  const [validationMsg, setValidationMsg] = useState('');

  if (!quiz) {
    return null;
  }

  const totalQuestions = quiz.questions.length;
  const passingScore = quiz.passingScore ?? 4;
  const alreadyPassed = Boolean(savedResult && savedResult.score >= passingScore);

  function handleSelectOption(questionId, optionIndex) {
    if (submittedAttempt) {
      return;
    }
    setValidationMsg('');
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const unansweredCount = quiz.questions.filter(
      (q) => selectedAnswers[q.id] === undefined
    ).length;

    if (unansweredCount > 0) {
      setValidationMsg(
        `Responde todas las preguntas antes de calificar (faltan ${unansweredCount}).`
      );
      return;
    }

    const score = quiz.questions.reduce((acc, q) => {
      return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);

    const passed = score >= passingScore;
    setValidationMsg('');
    setSubmittedAttempt({ score, total: totalQuestions, passed });
    onSaveQuizAttempt(quiz.id, score, totalQuestions, passingScore);
  }

  function handleRetry() {
    setSelectedAnswers({});
    setSubmittedAttempt(null);
    setValidationMsg('');
  }

  return (
    <form className="quiz-panel" onSubmit={handleSubmit}>
      <div className="quiz-status-bar">
        <div>
          <strong>{quiz.title}</strong>
          <div className="phase-breakdown">
            Mínimo para aprobar: {passingScore}/{totalQuestions} (80%)
          </div>
        </div>

        {alreadyPassed ? (
          <span className="pill pill-success">
            <Award size={14} />
            Aprobada · Mejor puntaje: {savedResult.score}/{savedResult.total}
          </span>
        ) : savedResult ? (
          <span className="pill">
            Último intento guardado: {savedResult.score}/{savedResult.total}
          </span>
        ) : (
          <span className="pill">Pendiente</span>
        )}
      </div>

      {submittedAttempt && (
        <div
          className={`alert ${submittedAttempt.passed ? 'alert-success' : 'alert-warning'}`}
          role="status"
        >
          {submittedAttempt.passed ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <div>
            <strong>
              Resultado del intento: {submittedAttempt.score}/{submittedAttempt.total} (
              {Math.round((submittedAttempt.score / submittedAttempt.total) * 100)}%)
            </strong>{' '}
            —{' '}
            {submittedAttempt.passed
              ? '¡Evaluación aprobada! Revisa las explicaciones abajo para reforzar.'
              : `Necesitas al menos ${passingScore}/${submittedAttempt.total} para aprobar. Lee las explicaciones e inténtalo de nuevo.`}
            {alreadyPassed && !submittedAttempt.passed && (
              <div>
                Tu estado previo de evaluación <strong>Aprobada</strong> se mantiene intacto.
              </div>
            )}
          </div>
        </div>
      )}

      {quiz.questions.map((question, qIndex) => {
        const chosenIndex = selectedAnswers[question.id];
        const isCorrect = chosenIndex === question.correctIndex;

        return (
          <div key={question.id} className="quiz-question-card">
            <p className="quiz-question-title">
              {qIndex + 1}. {question.prompt}
            </p>

            <div className="quiz-options">
              {question.options.map((optionText, optIdx) => {
                const isSelected = chosenIndex === optIdx;
                let optionClass = 'quiz-option';

                if (submittedAttempt) {
                  if (optIdx === question.correctIndex) {
                    optionClass += ' is-correct';
                  } else if (isSelected && optIdx !== question.correctIndex) {
                    optionClass += ' is-wrong';
                  }
                } else if (isSelected) {
                  optionClass += ' is-selected';
                }

                return (
                  <label key={optIdx} className={optionClass}>
                    <input
                      type="radio"
                      name={`quiz-${quiz.id}-${question.id}`}
                      checked={isSelected}
                      disabled={Boolean(submittedAttempt)}
                      onChange={() => handleSelectOption(question.id, optIdx)}
                    />
                    <span>{optionText}</span>
                  </label>
                );
              })}
            </div>

            {submittedAttempt && (
              <div className={`quiz-explanation ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                <strong>{isCorrect ? 'Correcto:' : 'Incorrecto:'}</strong> {question.explanation}
              </div>
            )}
          </div>
        );
      })}

      {validationMsg && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{validationMsg}</span>
        </div>
      )}

      <div className="lab-actions">
        {!submittedAttempt ? (
          <button type="submit" className="btn btn-primary">
            <CheckCircle2 size={16} />
            Calificar evaluación
          </button>
        ) : (
          <button type="button" className="btn" onClick={handleRetry}>
            <RotateCcw size={16} />
            Reintentar evaluación
          </button>
        )}
      </div>
    </form>
  );
}
