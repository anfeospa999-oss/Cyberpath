import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  ListChecks,
  FlaskConical,
  HelpCircle,
  FileText,
  ArrowRight
} from 'lucide-react';
import LabView from './LabView.jsx';
import PhaseQuiz from './PhaseQuiz.jsx';
import PhaseNotes from './PhaseNotes.jsx';

const TABS = [
  { id: 'tasks', label: 'Ruta y Tareas', icon: ListChecks },
  { id: 'lab', label: 'Laboratorio', icon: FlaskConical },
  { id: 'quiz', label: 'Autoevaluación', icon: HelpCircle },
  { id: 'notes', label: 'Apuntes', icon: FileText }
];

export default function PhaseWorkspace({
  phase,
  quiz,
  lab,
  progress,
  isActivePhase,
  completedTasks,
  onToggleTask,
  noteText,
  onChangeNote,
  savedQuizResult,
  onSaveQuizAttempt,
  onToggleLabComplete
}) {
  const [activeTab, setActiveTab] = useState('tasks');

  useEffect(() => {
    setActiveTab('tasks');
  }, [phase.id]);

  const allTasksDone = progress.completedTasksCount === progress.totalTasks;

  return (
    <>
      <header className="editorial-header has-dot-grid">
        <div className="eyebrow-row">
          <span className="eyebrow-code">MÓDULO {phase.number}</span>
          <span className="eyebrow-sep">/</span>
          <span className="eyebrow-meta">{phase.level}</span>
          <span className="eyebrow-sep">/</span>
          <span className="eyebrow-meta">{phase.resourceLabel}</span>

          {progress.isComplete ? (
            <span className="status-chip is-accent">Completada</span>
          ) : isActivePhase ? (
            <span className="status-chip is-accent">En curso</span>
          ) : (
            <span className="status-chip">Pendiente</span>
          )}
        </div>

        <h2 className="editorial-title">{phase.title}</h2>
        <p className="editorial-desc">{phase.objective}</p>

        <div className="telemetry-strip">
          <div className="telemetry-row">
            <div className="telemetry-metrics">
              <div className="telemetry-item">
                <span className="telemetry-label">Tareas</span>
                <span className="telemetry-val">
                  {progress.completedTasksCount}/{progress.totalTasks}
                </span>
              </div>
              <div className="telemetry-item">
                <span className="telemetry-label">Lab</span>
                <span
                  className={`telemetry-val ${
                    progress.labDone ? 'is-accent' : 'is-warning'
                  }`}
                >
                  {progress.labDone ? 'Completado' : 'Pendiente'}
                </span>
              </div>
              <div className="telemetry-item">
                <span className="telemetry-label">Evaluación</span>
                <span
                  className={`telemetry-val ${
                    progress.quizPassed ? 'is-accent' : 'is-warning'
                  }`}
                >
                  {progress.quizPassed ? 'Aprobada' : 'Pendiente'}
                </span>
              </div>
            </div>

            <span className="telemetry-pct">{progress.percentage}%</span>
          </div>

          <div
            className="progress-bar-3px"
            role="progressbar"
            aria-valuenow={progress.percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progreso de ${phase.title}`}
          >
            <div
              className="progress-bar-3px-fill"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
        </div>
      </header>

      <nav className="underline-tabs" role="tablist" aria-label={`Secciones de ${phase.title}`}>
        {TABS.map((tab) => {
          const Icon = tab.icon;
          let countLabel = null;
          if (tab.id === 'tasks') {
            countLabel = `${progress.completedTasksCount}/${progress.totalTasks}`;
          } else if (tab.id === 'lab') {
            countLabel = progress.labDone ? 'OK' : '0/1';
          } else if (tab.id === 'quiz') {
            countLabel = progress.quizPassed ? 'OK' : '0/1';
          }

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`underline-tab ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={15} strokeWidth={1.65} />
              <span>{tab.label}</span>
              {countLabel && <span className="tab-count">{countLabel}</span>}
            </button>
          );
        })}
      </nav>

      <div key={activeTab} className="tab-panel-enter">
        {activeTab === 'tasks' && (
          <div className="tasks-container">
            <div className="ethical-plaque" role="note">
              <AlertTriangle size={18} strokeWidth={1.65} />
              <div>
                <strong>Alcance ético:</strong> {phase.ethicalNote}
              </div>
            </div>

            <ul className="issue-list">
              {phase.tasks.map((task) => {
                const checked = Boolean(completedTasks?.[task.id]);
                return (
                  <li key={task.id} className="issue-row">
                    <label className="issue-label">
                      <input
                        type="checkbox"
                        className="issue-checkbox"
                        checked={checked}
                        onChange={() => onToggleTask(task.id)}
                      />
                      <span className="issue-id">{task.id}</span>
                      <span className={`issue-title ${checked ? 'is-done' : ''}`}>
                        {task.title}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>

            {allTasksDone && !progress.labDone && (
              <div className="next-step-strip">
                <div>
                  <strong style={{ fontSize: '0.92rem' }}>
                    Tareas de la fase completadas.
                  </strong>
                  <div className="eyebrow-meta">
                    Siguiente paso recomendado: ejecuta el laboratorio guiado.
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setActiveTab('lab')}
                >
                  <span>Ir al Laboratorio</span>
                  <ArrowRight size={14} strokeWidth={1.8} />
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'lab' && (
          <LabView
            lab={lab}
            isCompleted={progress.labDone}
            onToggleComplete={onToggleLabComplete}
          />
        )}

        {activeTab === 'quiz' && (
          <PhaseQuiz
            quiz={quiz}
            savedResult={savedQuizResult}
            onSaveQuizAttempt={onSaveQuizAttempt}
          />
        )}

        {activeTab === 'notes' && (
          <PhaseNotes
            phase={phase}
            noteText={noteText}
            onChangeNote={onChangeNote}
          />
        )}
      </div>
    </>
  );
}
