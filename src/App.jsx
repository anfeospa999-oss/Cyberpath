import React, { useState, useEffect } from 'react';
import {
  Menu,
  Maximize2,
  Minimize2,
  AlertTriangle,
  X
} from 'lucide-react';
import { PHASES, QUIZZES, LABS, RESOURCES, RESOURCE_CATEGORIES } from './data/roadmap.js';
import { useCyberPathStorage } from './hooks/useLocalStorage.js';
import {
  getPhaseProgress,
  getGlobalProgress,
  getActivePhase,
  getTotalStudyTime
} from './utils/progress.js';
import Sidebar from './components/Sidebar.jsx';
import PhaseWorkspace from './components/PhaseWorkspace.jsx';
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

  const [currentView, setCurrentView] = useState('phase');
  const [selectedPhaseId, setSelectedPhaseId] = useState(
    () => activePhaseId ?? PHASES[0].id
  );
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEthicsModalOpen, setIsEthicsModalOpen] = useState(false);

  // Atajos de teclado nativos (1-5 fases, B bitácora, R recursos, F enfoque)
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }

      const target = e.target;
      const tag = target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }

      if (e.key === 'Escape') {
        setIsEthicsModalOpen(false);
        setIsMobileMenuOpen(false);
        return;
      }

      if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        if (PHASES[idx]) {
          setSelectedPhaseId(PHASES[idx].id);
          setCurrentView('phase');
          setIsMobileMenuOpen(false);
        }
        return;
      }

      const lower = e.key.toLowerCase();
      if (lower === 'b') {
        setCurrentView('log');
        setIsMobileMenuOpen(false);
      } else if (lower === 'r') {
        setCurrentView('resources');
        setIsMobileMenuOpen(false);
      } else if (lower === 'f') {
        setIsFocusMode((prev) => !prev);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function handleSelectPhase(phaseId) {
    setSelectedPhaseId(phaseId);
    setCurrentView('phase');
    setIsMobileMenuOpen(false);
  }

  function handleSelectView(viewName) {
    setCurrentView(viewName);
    setIsMobileMenuOpen(false);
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

  const currentPhase =
    PHASES.find((p) => p.id === selectedPhaseId) ?? PHASES[0];
  const currentPhaseProgress = getPhaseProgress(currentPhase, state, QUIZZES);

  let breadcrumbLabel = `Módulo ${currentPhase.number} · ${currentPhase.title}`;
  if (currentView === 'log') {
    breadcrumbLabel = 'Herramientas · Bitácora de Estudio';
  } else if (currentView === 'resources') {
    breadcrumbLabel = 'Herramientas · Catálogo de Recursos';
  }

  return (
    <div className={`workspace-shell ${isFocusMode ? 'is-focus-mode' : ''}`}>
      <Sidebar
        phases={PHASES}
        state={state}
        quizzes={QUIZZES}
        globalProgress={globalProgress}
        activePhase={activePhase}
        studyTime={studyTime}
        currentView={currentView}
        selectedPhaseId={currentPhase.id}
        isOpenMobile={isMobileMenuOpen}
        onSelectPhase={handleSelectPhase}
        onSelectView={handleSelectView}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onExportJson={exportStateJson}
        onValidateBackup={validateBackup}
        onConfirmImport={importValidatedState}
        onResetAll={resetState}
        onOpenEthicsModal={() => setIsEthicsModalOpen(true)}
      />

      <div className="workspace-main">
        <div className="topbar-utility">
          <div className="topbar-left">
            <button
              type="button"
              className="btn btn-sm mobile-menu-btn"
              aria-label="Abrir navegación"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={16} strokeWidth={1.65} />
              <span>Ruta</span>
            </button>

            <div className="topbar-breadcrumb">
              <span>cyberpath</span>
              <span>/</span>
              <strong>{breadcrumbLabel}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <span className="status-chip is-accent" title="Fase activa recomendada">
              {activePhase.allCompleted ? 'Ruta completada' : `Activa: ${activePhase.phase?.number}`}
            </span>

            <button
              type="button"
              className="btn btn-sm btn-ghost"
              aria-pressed={isFocusMode}
              onClick={() => setIsFocusMode((prev) => !prev)}
              title="Alternar Modo Enfoque (Atajo: F)"
            >
              {isFocusMode ? (
                <>
                  <Minimize2 size={14} strokeWidth={1.65} />
                  <span>Salir de Enfoque</span>
                </>
              ) : (
                <>
                  <Maximize2 size={14} strokeWidth={1.65} />
                  <span>Enfoque</span>
                </>
              )}
              <span className="kbd-hint">F</span>
            </button>
          </div>
        </div>

        <main className="workspace-content">
          {currentView === 'phase' && (
            <PhaseWorkspace
              phase={currentPhase}
              quiz={QUIZZES[currentPhase.quizId]}
              lab={LABS[currentPhase.labId]}
              progress={currentPhaseProgress}
              isActivePhase={activePhaseId === currentPhase.id}
              completedTasks={state.completedTasks}
              onToggleTask={handleToggleTask}
              noteText={state.notes?.[currentPhase.id] ?? ''}
              onChangeNote={handleChangeNote}
              savedQuizResult={state.quizScores?.[currentPhase.quizId]}
              onSaveQuizAttempt={handleSaveQuizAttempt}
              onToggleLabComplete={handleToggleLab}
            />
          )}

          {currentView === 'log' && (
            <StudyLog
              phases={PHASES}
              studyLog={state.studyLog}
              studyTime={studyTime}
              onAddEntry={handleAddStudyEntry}
              onDeleteEntry={handleDeleteStudyEntry}
            />
          )}

          {currentView === 'resources' && (
            <ResourceCatalog
              resources={RESOURCES}
              categories={RESOURCE_CATEGORIES}
            />
          )}
        </main>
      </div>

      {isEthicsModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ethics-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsEthicsModalOpen(false);
            }
          }}
        >
          <div className="modal-panel">
            <div className="modal-header">
              <h3 id="ethics-modal-title">Marco Legal y Ético</h3>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                aria-label="Cerrar marco ético"
                onClick={() => setIsEthicsModalOpen(false)}
              >
                <X size={16} strokeWidth={1.65} />
              </button>
            </div>

            <div className="ethical-plaque">
              <AlertTriangle size={18} strokeWidth={1.65} />
              <div>
                <strong>Uso 100 % educativo y defensivo:</strong> Toda práctica técnica con Nmap,
                Wireshark o Kali Linux debe ejecutarse únicamente en tu propio equipo, máquinas
                virtuales aisladas en VirtualBox (Host-Only / NAT Network) o plataformas autorizadas
                como TryHackMe.
              </div>
            </div>

            <p className="editorial-desc" style={{ marginTop: 0 }}>
              Queda prohibido escanear, interceptar tráfico o realizar pruebas sobre redes públicas,
              escolares, empresariales o de terceros sin autorización escrita explícita. CyberPath
              almacena tu progreso únicamente en <code>localStorage</code> (
              <code>cyberpath_state_v1</code>) y no sustituye certificaciones oficiales.
            </p>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setIsEthicsModalOpen(false)}
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
