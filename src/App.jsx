import React, { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';
import { PHASES, QUIZZES, LABS, RESOURCES, RESOURCE_CATEGORIES } from './data/roadmap.js';
import { useCyberPathStorage } from './hooks/useLocalStorage.js';
import {
  getPhaseProgress,
  getGlobalProgress,
  getActivePhase,
  getTotalStudyTime
} from './utils/progress.js';
import HeaderDashboard from './components/HeaderDashboard.jsx';
import PhaseCard from './components/PhaseCard.jsx';
import LabModal from './components/LabModal.jsx';
import StudyLog from './components/StudyLog.jsx';
import ResourceCatalog from './components/ResourceCatalog.jsx';

export default function App() {
  const {
    state,
    setState,
    resetState,
    exportStateJson,
    importValidatedState,
    validateBackup
  } = useCyberPathStorage();

  const globalProgress = getGlobalProgress(PHASES, state, QUIZZES);
  const activePhase = getActivePhase(PHASES, state, QUIZZES);
  const studyTime = getTotalStudyTime(state.studyLog);

  const activePhaseId = activePhase.phase?.id ?? null;

  const [expandedPhases, setExpandedPhases] = useState(() => ({
    [activePhaseId ?? PHASES[0].id]: true
  }));
  const [activeLabId, setActiveLabId] = useState(null);

  useEffect(() => {
    if (activePhaseId) {
      setExpandedPhases((prev) => (prev[activePhaseId] ? prev : { ...prev, [activePhaseId]: true }));
    }
  }, [activePhaseId]);

  function handleToggleExpand(phaseId) {
    setExpandedPhases((prev) => ({
      ...prev,
      [phaseId]: !prev[phaseId]
    }));
  }

  function handleToggleTask(taskId) {
    setState((prev) => {
      const nextTasks = { ...prev.completedTasks };
      if (nextTasks[taskId]) {
        delete nextTasks[taskId];
      } else {
        nextTasks[taskId] = true;
      }
      return {
        ...prev,
        completedTasks: nextTasks
      };
    });
  }

  function handleChangeNote(phaseId, text) {
    setState((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [phaseId]: text
      }
    }));
  }

  function handleToggleLab(labId) {
    setState((prev) => {
      const nextLabs = { ...prev.completedLabs };
      if (nextLabs[labId]) {
        delete nextLabs[labId];
      } else {
        nextLabs[labId] = true;
      }
      return {
        ...prev,
        completedLabs: nextLabs
      };
    });
  }

  function handleSaveQuizAttempt(quizId, score, total, passingScore) {
    setState((prev) => {
      const prevEntry = prev.quizScores?.[quizId];
      const bestScore = Math.max(prevEntry?.score ?? 0, score);
      const passed = Boolean(prevEntry?.passed) || bestScore >= passingScore;

      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [quizId]: {
            score: bestScore,
            total,
            passed
          }
        }
      };
    });
  }

  function handleAddStudyEntry({ date, phaseId, topic, minutes }) {
    const entryId = `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setState((prev) => ({
      ...prev,
      studyLog: [
        ...prev.studyLog,
        {
          id: entryId,
          date,
          phaseId,
          topic,
          minutes
        }
      ]
    }));
  }

  function handleDeleteStudyEntry(entryId) {
    setState((prev) => ({
      ...prev,
      studyLog: prev.studyLog.filter((item) => item.id !== entryId)
    }));
  }

  const currentLab = activeLabId ? LABS[activeLabId] : null;
  const isCurrentLabCompleted = Boolean(activeLabId && state.completedLabs?.[activeLabId]);

  return (
    <div className="app-shell">
      <HeaderDashboard
        globalProgress={globalProgress}
        activePhase={activePhase}
        studyTime={studyTime}
        onExportJson={exportStateJson}
        onValidateBackup={validateBackup}
        onConfirmImport={importValidatedState}
        onResetAll={resetState}
      />

      <main className="section-block" aria-labelledby="roadmap-heading">
        <div className="section-heading">
          <h2 id="roadmap-heading">
            <Shield size={20} />
            Ruta de Aprendizaje (5 Fases)
          </h2>
          <p>Completa tareas, laboratorio y evaluación (≥ 80%) para cerrar cada fase.</p>
        </div>

        <div className="phases-list">
          {PHASES.map((phase) => {
            const progress = getPhaseProgress(phase, state, QUIZZES);
            return (
              <PhaseCard
                key={phase.id}
                phase={phase}
                quiz={QUIZZES[phase.quizId]}
                lab={LABS[phase.labId]}
                progress={progress}
                isActive={activePhaseId === phase.id}
                isExpanded={Boolean(expandedPhases[phase.id])}
                onToggleExpand={handleToggleExpand}
                completedTasks={state.completedTasks}
                onToggleTask={handleToggleTask}
                noteText={state.notes?.[phase.id] ?? ''}
                onChangeNote={handleChangeNote}
                savedQuizResult={state.quizScores?.[phase.quizId]}
                onSaveQuizAttempt={handleSaveQuizAttempt}
                onOpenLab={setActiveLabId}
                onToggleLabComplete={handleToggleLab}
              />
            );
          })}
        </div>
      </main>

      <StudyLog
        phases={PHASES}
        studyLog={state.studyLog}
        studyTime={studyTime}
        onAddEntry={handleAddStudyEntry}
        onDeleteEntry={handleDeleteStudyEntry}
      />

      <ResourceCatalog resources={RESOURCES} categories={RESOURCE_CATEGORIES} />

      <LabModal
        lab={currentLab}
        isOpen={Boolean(currentLab)}
        isCompleted={isCurrentLabCompleted}
        onToggleComplete={handleToggleLab}
        onClose={() => setActiveLabId(null)}
      />

      <footer className="app-footer">
        <span>
          <strong>CyberPath v1.0</strong> — Uso exclusivamente educativo, ético y defensivo. Practica
          únicamente en equipos propios, máquinas virtuales aisladas o plataformas autorizadas.
        </span>
        <span>
          Tus datos se guardan localmente en este navegador (<code>cyberpath_state_v1</code>);
          exporta un respaldo JSON periódicamente.
        </span>
      </footer>
    </div>
  );
}
