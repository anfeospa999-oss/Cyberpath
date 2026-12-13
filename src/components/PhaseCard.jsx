import React, { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ListChecks,
  FileText,
  FlaskConical,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';
import PhaseNotes from './PhaseNotes.jsx';
import PhaseQuiz from './PhaseQuiz.jsx';

const TABS = [
  { id: 'tasks', label: 'Tareas', icon: ListChecks },
  { id: 'notes', label: 'Mis Apuntes', icon: FileText },
  { id: 'lab', label: 'Laboratorio', icon: FlaskConical },
  { id: 'quiz', label: 'Evaluación', icon: HelpCircle }
];

export default function PhaseCard({
  phase,
  quiz,
  lab,
  progress,
  isActive,
  isExpanded,
  onToggleExpand,
  completedTasks,
  onToggleTask,
  noteText,
  onChangeNote,
  savedQuizResult,
  onSaveQuizAttempt,
  onOpenLab,
  onToggleLabComplete
}) {
  const [activeTab, setActiveTab] = useState('tasks');

  const cardClass = `phase-card ${progress.isComplete ? 'is-complete' : isActive ? 'is-active' : ''}`;

  return (
    <article className={cardClass}>
      <button
        type="button"
        className="phase-header-btn"
        aria-expanded={isExpanded}
        onClick={() => onToggleExpand(phase.id)}
      >
        <div className="phase-header-top">
          <div className="phase-title-wrap">
            <div className="phase-meta">
              <span className="phase-number">Fase {phase.number}</span>
              <span className="pill">{phase.level}</span>
              <span className="pill">{phase.resourceLabel}</span>
              {progress.isComplete ? (
                <span className="pill pill-success">
                  <CheckCircle2 size={13} />
                  Completada
                </span>
              ) : isActive ? (
                <span className="pill pill-accent">En curso</span>
              ) : null}
            </div>
            <h3 className="phase-title">{phase.title}</h3>
          </div>

          <div className="phase-chevron">
            <span className={`progress-percent ${progress.isComplete ? 'is-complete' : ''}`}>
              {progress.percentage}%
            </span>
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>

        <div className="phase-mini-progress">
          <div
            className="progress-track is-mini"
            role="progressbar"
            aria-valuenow={progress.percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progreso de ${phase.title}`}
          >
            <div
              className={`progress-fill ${progress.isComplete ? 'is-complete' : ''}`}
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
          <div className="phase-mini-row">
            <span className="phase-breakdown">{progress.breakdownLabel}</span>
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="phase-body">
          <p className="phase-objective">{phase.objective}</p>

          <div className="alert alert-warning">
            <AlertTriangle size={18} />
            <div>
              <strong>Alcance ético:</strong> {phase.ethicalNote}
            </div>
          </div>

          <div className="tabs-bar" role="tablist" aria-label={`Secciones de ${phase.title}`}>
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === 'tasks' && (
            <ul className="tasks-list">
              {phase.tasks.map((task) => {
                const checked = Boolean(completedTasks?.[task.id]);
                return (
                  <li key={task.id} className="task-item">
                    <label>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleTask(task.id)}
                      />
                      <span className={`task-text ${checked ? 'is-done' : ''}`}>{task.title}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          )}

          {activeTab === 'notes' && (
            <PhaseNotes phase={phase} noteText={noteText} onChangeNote={onChangeNote} />
          )}

          {activeTab === 'lab' && lab && (
            <div className="lab-preview-card">
              <div className="phase-meta">
                <span className="pill pill-accent">{lab.tool}</span>
                <span className={`pill ${progress.labDone ? 'pill-success' : ''}`}>
                  {progress.labDone ? 'Laboratorio completado' : 'Pendiente por realizar'}
                </span>
              </div>
              <h4>{lab.title}</h4>
              <p>{lab.objective}</p>
              <div className="lab-actions">
                <button type="button" className="btn btn-primary" onClick={() => onOpenLab(lab.id)}>
                  <FlaskConical size={16} />
                  Abrir ficha paso a paso
                </button>
                <button
                  type="button"
                  className={`btn ${progress.labDone ? 'btn-success' : ''}`}
                  onClick={() => onToggleLabComplete(lab.id)}
                >
                  <CheckCircle2 size={16} />
                  {progress.labDone ? 'Completado (desmarcar)' : 'Marcar como hecho'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <PhaseQuiz
              quiz={quiz}
              savedResult={savedQuizResult}
              onSaveQuizAttempt={onSaveQuizAttempt}
            />
          )}
        </div>
      )}
    </article>
  );
}
