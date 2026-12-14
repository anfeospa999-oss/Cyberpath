import React, { useRef, useState, useEffect } from 'react';
import {
  Shield,
  Check,
  Clock,
  BookOpen,
  Download,
  Upload,
  RotateCcw,
  Scale,
  AlertCircle,
  CheckCircle2,
  X
} from 'lucide-react';
import { getPhaseProgress } from '../utils/progress.js';

const SIDEBAR_PHASE_LABELS = {
  'phase-1': 'Fundamentos de Redes',
  'phase-2': 'Linux y Sistemas',
  'phase-3': 'Ciberseguridad Base',
  'phase-4': 'Herramientas de Red',
  'phase-5': 'Labs Integradores'
};

function getLocalDateStamp() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function Sidebar({
  phases,
  state,
  quizzes,
  globalProgress,
  activePhase,
  studyTime,
  currentView,
  selectedPhaseId,
  isOpenMobile,
  onSelectPhase,
  onSelectView,
  onCloseMobile,
  onExportJson,
  onValidateBackup,
  onConfirmImport,
  onResetAll,
  onOpenEthicsModal
}) {
  const fileInputRef = useRef(null);
  const [feedback, setFeedback] = useState(null);
  const [pendingImport, setPendingImport] = useState(null);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

  const hasDialog = Boolean(pendingImport) || isResetDialogOpen;

  useEffect(() => {
    if (!hasDialog) {
      return undefined;
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setPendingImport(null);
        setIsResetDialogOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasDialog]);

  function handleExportClick() {
    const json = onExportJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cyberpath-respaldo-${getLocalDateStamp()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setFeedback({
      type: 'accent',
      message: 'Respaldo JSON exportado.'
    });
  }

  function handleImportFileChange(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = onValidateBackup(content);

      if (!result.valid) {
        setPendingImport(null);
        setFeedback({
          type: 'danger',
          message: `Archivo inválido: ${result.error}`
        });
        return;
      }

      setFeedback(null);
      setPendingImport({
        fileName: file.name,
        data: result.data
      });
    };

    reader.onerror = () => {
      setFeedback({
        type: 'danger',
        message: 'No se pudo leer el archivo seleccionado.'
      });
    };

    reader.readAsText(file, 'utf-8');
  }

  function confirmImport() {
    if (!pendingImport) {
      return;
    }
    onConfirmImport(pendingImport.data);
    const name = pendingImport.fileName;
    setPendingImport(null);
    setFeedback({
      type: 'accent',
      message: `Restaurado desde "${name}".`
    });
  }

  function confirmReset() {
    onResetAll();
    setIsResetDialogOpen(false);
    setFeedback({
      type: 'warning',
      message: 'Progreso reiniciado a 0%.'
    });
  }

  // Anillo SVG minimalista
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (globalProgress.percentage / 100) * circumference;

  const activePhaseId = activePhase.phase?.id ?? null;

  return (
    <>
      {isOpenMobile && (
        <div
          className="drawer-backdrop"
          aria-hidden="true"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`sidebar ${isOpenMobile ? 'is-mobile-open' : ''}`}
        aria-label="Navegación principal de CyberPath"
      >
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <div className="brand-lockup">
              <div className="brand-mark" aria-hidden="true">
                <Shield size={17} strokeWidth={1.65} />
              </div>
              <div style={{ minWidth: 0 }}>
                <h1 className="brand-name">CyberPath</h1>
                <span className="brand-tag">v1.1 · Ruta técnica</span>
              </div>
            </div>

            <div className="ring-progress-wrap" title={`Progreso global: ${globalProgress.percentage}%`}>
              <svg className="ring-svg" viewBox="0 0 36 36" aria-hidden="true">
                <circle className="ring-track" cx="18" cy="18" r={radius} />
                <circle
                  className="ring-fill"
                  cx="18"
                  cy="18"
                  r={radius}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <div className="ring-meta">
                <span className="ring-pct">{globalProgress.percentage}%</span>
                <span className="ring-hours">{studyTime.totalHours}h</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-sm btn-ghost sidebar-close-btn"
              aria-label="Cerrar menú"
              onClick={onCloseMobile}
            >
              <X size={16} strokeWidth={1.65} />
            </button>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">
              <span>Topología de Ruta</span>
              <span className="mono-num">
                {globalProgress.completedPoints}/{globalProgress.totalPoints}
              </span>
            </div>

            <ol className="topology-rail">
              {phases.map((phase) => {
                const p = getPhaseProgress(phase, state, quizzes);
                const isSelected = currentView === 'phase' && selectedPhaseId === phase.id;
                const isInProgress = activePhaseId === phase.id || p.percentage > 0;

                let nodeClass = 'rail-node';
                if (p.isComplete) {
                  nodeClass += ' is-complete';
                } else if (isInProgress) {
                  nodeClass += ' is-active';
                }

                return (
                  <li key={phase.id}>
                    <button
                      type="button"
                      className={`rail-item-btn ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => onSelectPhase(phase.id)}
                    >
                      <span className={nodeClass} aria-hidden="true">
                        {p.isComplete ? (
                          <Check size={13} strokeWidth={2.2} />
                        ) : (
                          phase.number
                        )}
                      </span>

                      <div className="rail-info">
                        <div className="rail-title-row">
                          <span className="rail-title">
                            {SIDEBAR_PHASE_LABELS[phase.id] ?? phase.title}
                          </span>
                          <span className={`rail-pct ${p.isComplete ? 'is-complete' : ''}`}>
                            {p.percentage}%
                          </span>
                        </div>
                        <div className="rail-mini-track">
                          <div
                            className="rail-mini-fill"
                            style={{ width: `${p.percentage}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="sidebar-section" style={{ paddingTop: '0.35rem' }}>
            <div className="sidebar-label">
              <span>Herramientas</span>
            </div>

            <div className="sidebar-nav-list">
              <button
                type="button"
                className={`sidebar-nav-btn ${currentView === 'log' ? 'is-selected' : ''}`}
                onClick={() => onSelectView('log')}
              >
                <span className="sidebar-nav-left">
                  <Clock size={16} strokeWidth={1.65} />
                  Bitácora de Estudio
                </span>
                <span className="kbd-hint">B</span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-btn ${currentView === 'resources' ? 'is-selected' : ''}`}
                onClick={() => onSelectView('resources')}
              >
                <span className="sidebar-nav-left">
                  <BookOpen size={16} strokeWidth={1.65} />
                  Catálogo de Recursos
                </span>
                <span className="kbd-hint">R</span>
              </button>
            </div>
          </div>
        </div>

        <div className="sidebar-footer">
          {feedback && (
            <div className={`notice-banner is-${feedback.type}`} role="status" style={{ padding: '0.55rem 0.7rem', fontSize: '0.78rem' }}>
              {feedback.type === 'danger' ? (
                <AlertCircle size={15} strokeWidth={1.65} />
              ) : (
                <CheckCircle2 size={15} strokeWidth={1.65} />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          <div className="sidebar-footer-grid">
            <button type="button" className="btn btn-sm" onClick={handleExportClick}>
              <Download size={14} strokeWidth={1.65} />
              Exportar
            </button>

            <button
              type="button"
              className="btn btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} strokeWidth={1.65} />
              Importar
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="sr-only"
              aria-label="Seleccionar archivo de respaldo JSON"
              onChange={handleImportFileChange}
            />
          </div>

          <div className="sidebar-footer-meta">
            <button type="button" className="sidebar-link-btn" onClick={onOpenEthicsModal}>
              <Scale size={13} strokeWidth={1.65} />
              Marco Ético
            </button>

            <button
              type="button"
              className="sidebar-link-btn is-danger"
              onClick={() => setIsResetDialogOpen(true)}
            >
              <RotateCcw size={13} strokeWidth={1.65} />
              Reiniciar
            </button>

            <span className="kbd-hint" title="Atajos: 1-5 fases, B bitácora, R recursos, F enfoque">
              1–5 · F
            </span>
          </div>
        </div>
      </aside>

      {pendingImport && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="import-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setPendingImport(null);
            }
          }}
        >
          <div className="modal-panel">
            <div className="modal-header">
              <h3 id="import-dialog-title">Confirmar restauración de respaldo</h3>
            </div>
            <p className="editorial-desc" style={{ marginTop: 0 }}>
              El archivo <strong>{pendingImport.fileName}</strong> es válido. Al confirmar,
              reemplazará tu progreso actual en este navegador.
            </p>
            <div className="modal-footer">
              <button type="button" className="btn" onClick={() => setPendingImport(null)}>
                Cancelar
              </button>
              <button type="button" className="btn btn-primary" onClick={confirmImport}>
                Sí, restaurar respaldo
              </button>
            </div>
          </div>
        </div>
      )}

      {isResetDialogOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsResetDialogOpen(false);
            }
          }}
        >
          <div className="modal-panel">
            <div className="modal-header">
              <h3 id="reset-dialog-title">Confirmar reinicio completo</h3>
            </div>
            <p className="editorial-desc" style={{ marginTop: 0 }}>
              Se borrarán todas las tareas marcadas, apuntes, evaluaciones, laboratorios y horas de
              estudio. Si deseas conservarlos, exporta un respaldo JSON primero.
            </p>
            <div className="modal-footer">
              <button
                type="button"
                className="btn"
                onClick={() => setIsResetDialogOpen(false)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-danger-ghost"
                onClick={confirmReset}
              >
                Sí, reiniciar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
