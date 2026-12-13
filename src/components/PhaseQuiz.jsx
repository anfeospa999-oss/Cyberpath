import React, { useState } from 'react';
import { Award, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';

const KEYCAPS = ['A', 'B', 'C', 'D'];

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
    <form className="quiz-container" onSubmit={handleSubmit}>
      <div className="quiz-header-panel">
        <div className="quiz-header-top">
          <div>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem' }}>
              {quiz.title}
            </strong>
            <div className="eyebrow-meta">
              Aprobación mínima: <span className="mono-num">{passingScore}/{totalQuestions} (80%)</span>
            </div>
          </div>

          {alreadyPassed ? (
            <span className="status-chip is-accent">
              <Award size={14} strokeWidth={1.65} />
              Aprobada · Mejor puntaje: {savedResult.score}/{savedResult.total}
            </span>
          ) : savedResult ? (
            <span className="status-chip">
              Último intento: {savedResult.score}/{savedResult.total}
            </span>
          ) : (
            <span className="status-chip">Pendiente</span>
          )}
        </div>

        <div className="quiz-segments" aria-label="Progreso de preguntas">
          {quiz.questions.map((question) => {
            const chosen = selectedAnswers[question.id];
            let segClass = 'quiz-segment';
            if (submittedAttempt) {
              segClass += chosen === question.correctIndex ? ' is-correct' : ' is-wrong';
            } else if (chosen !== undefined) {
              segClass += ' is-answered';
            }
            return <div key={question.id} className={segClass} />;
          })}
        </div>
      </div>

      {submittedAttempt && (
        <div
          className={`notice-banner ${submittedAttempt.passed ? 'is-accent' : 'is-warning'}`}
          role="status"
        >
          {submittedAttempt.passed ? (
            <CheckCircle2 size={18} strokeWidth={1.65} />
          ) : (
            <AlertCircle size={18} strokeWidth={1.65} />
          )}
          <div>
            <strong>
              Resultado del intento:{' '}
              <span className="mono-num">
                {submittedAttempt.score}/{submittedAttempt.total} (
                {Math.round((submittedAttempt.score / submittedAttempt.total) * 100)}%)
              </span>
            </strong>{' '}
            —{' '}
            {submittedAttempt.passed
              ? 'Evaluación aprobada. Revisa las explicaciones para consolidar los conceptos.'
              : `Necesitas al menos ${passingScore}/${submittedAttempt.total} para aprobar. Revisa las explicaciones y vuelve a intentarlo.`}
            {alreadyPassed && !submittedAttempt.passed && (
              <div style={{ marginTop: '0.25rem' }}>
                Tu estado previo de evaluación <strong>Aprobada</strong> se mantiene intacto.
              </div>
            )}
          </div>
        </div>
      )}

      <div>
        {quiz.questions.map((question, qIndex) => {
          const chosenIndex = selectedAnswers[question.id];
          const isCorrect = chosenIndex === question.correctIndex;

          return (
            <div key={question.id} className="quiz-question-block">
              <p className="quiz-q-prompt">
                <span className="quiz-q-num">0{qIndex + 1}</span>
                {question.prompt}
              </p>

              <div className="quiz-options-list">
                {question.options.map((optionText, optIdx) => {
                  const isSelected = chosenIndex === optIdx;
                  let rowClass = 'quiz-option-row';

                  if (submittedAttempt) {
                    if (optIdx === question.correctIndex) {
                      rowClass += ' is-correct';
                    } else if (isSelected && optIdx !== question.correctIndex) {
                      rowClass += ' is-wrong';
                    }
                  } else if (isSelected) {
                    rowClass += ' is-selected';
                  }

                  return (
                    <label key={optIdx} className={rowClass}>
                      <input
                        type="radio"
                        className="sr-only"
                        name={`quiz-${quiz.id}-${question.id}`}
                        checked={isSelected}
                        disabled={Boolean(submittedAttempt)}
                        onChange={() => handleSelectOption(question.id, optIdx)}
                      />
                      <span className="quiz-keycap" aria-hidden="true">
                        {KEYCAPS[optIdx] ?? optIdx + 1}
                      </span>
                      <span>{optionText}</span>
                    </label>
                  );
                })}
              </div>

              {submittedAttempt && (
                <div className={`quiz-explanation-box ${isCorrect ? '' : 'is-wrong'}`}>
                  <strong>{isCorrect ? 'Correcto:' : 'Incorrecto:'}</strong> {question.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {validationMsg && (
        <div className="notice-banner is-danger" role="alert">
          <AlertCircle size={18} strokeWidth={1.65} />
          <span>{validationMsg}</span>
        </div>
      )}

      <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
        {!submittedAttempt ? (
          <button type="submit" className="btn btn-primary">
            <CheckCircle2 size={16} strokeWidth={1.65} />
            Calificar evaluación
          </button>
        ) : (
          <button type="button" className="btn" onClick={handleRetry}>
            <RotateCcw size={16} strokeWidth={1.65} />
            Reintentar evaluación
          </button>
        )}
      </div>
    </form>
  );
}
