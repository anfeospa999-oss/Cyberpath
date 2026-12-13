import React, { useRef, useState, useEffect } from 'react';
import {
  Shield,
  CheckCircle2,
  FlaskConical,
  Award,
  Clock,
  Download,
  Upload,
  RotateCcw,
  AlertCircle,
  Sparkles
} from 'lucide-react';

function getLocalDateStamp() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function HeaderDashboard({
  globalProgress,
  activePhase,
  studyTime,
  onExportJson,
  onValidateBackup,
  onConfirmImport,
  onResetAll
}) {
  const fileInputRef = useRef(null);
  const [feedback, setFeedback] = useState(null);
  const [pendingImport, setPendingImport] = useState(null);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

  const hasModalOpen = Boolean(pendingImport) || isResetDialogOpen;

  useEffect(() => {
    if (!hasModalOpen) {
      return undefined;
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setPendingImport(null);
        setIsResetDialogOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasModalOpen]);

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
      type: 'success',
      message: 'Respaldo exportado correctamente en formato JSON.'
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
          type: 'error',
          message: `No se pudo importar el respaldo: ${result.error}`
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
        type: 'error',
        message: 'Ocurrió un error al leer el archivo seleccionado.'
      });
    };

    reader.readAsText(file, 'utf-8');
  }

  function confirmImport() {
    if (!pendingImport) {
      return;
    }
    onConfirmImport(pendingImport.data);
    const importedName = pendingImport.fileName;
    setPendingImport(null);
    setFeedback({
      type: 'success',
      message: `Progreso restaurado correctamente desde "${importedName}".`
    });
  }

  function confirmReset() {
    onResetAll();
    setIsResetDialogOpen(false);
    setFeedback({
      type: 'info',
      message: 'Progreso reiniciado. Todas las fases volvieron al estado inicial.'
    });
  }

  const isAllComplete = globalProgress.isAllComplete;

  return (
    <header className="dashboard-card">
      <div className="dashboard-top">
        <div className="brand-block">
          <div className="brand-icon" aria-hidden="true">
            <Shield size={24} />
          </div>
          <div>
            <h1 className="brand-title">CyberPath</h1>
            <p className="brand-subtitle">
              Tu ruta guiada y ética de ciberseguridad y redes desde cero. Todo tu avance se guarda
              localmente en este navegador.
            </p>
          </div>
        </div>

        <div
          className={`active-phase-badge ${activePhase.allCompleted ? 'is-complete' : ''}`}
          aria-live="polite"
        >
          {activePhase.allCompleted ? <Sparkles size={16} /> : <CheckCircle2 size={16} />}
          <span>
            {activePhase.allCompleted ? activePhase.label : `Fase activa: ${activePhase.label}`}
          </span>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>
            Progreso global ({globalProgress.completedPoints} de {globalProgress.totalPoints} puntos
            completados)
          </span>
          <span className={`progress-percent ${isAllComplete ? 'is-complete' : ''}`}>
            {globalProgress.percentage}%
          </span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={globalProgress.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progreso global de CyberPath"
        >
          <div
            className={`progress-fill ${isAllComplete ? 'is-complete' : ''}`}
            style={{ width: `${globalProgress.percentage}%` }}
          />
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-box">
          <span className="metric-label">
            <CheckCircle2 size={15} />
            Tareas completadas
          </span>
          <span className="metric-value">
            {globalProgress.completedTasksCount} / {globalProgress.totalTasksCount}
          </span>
        </div>

        <div className="metric-box">
          <span className="metric-label">
            <FlaskConical size={15} />
            Laboratorios hechos
          </span>
          <span className="metric-value">
            {globalProgress.completedLabsCount} / {globalProgress.totalLabsCount}
          </span>
        </div>

        <div className="metric-box">
          <span className="metric-label">
            <Award size={15} />
            Evaluaciones aprobadas
          </span>
          <span className="metric-value">
            {globalProgress.passedQuizzesCount} / {globalProgress.totalQuizzesCount}
          </span>
        </div>

        <div className="metric-box">
          <span className="metric-label">
            <Clock size={15} />
            Tiempo estudiado
          </span>
          <span className="metric-value">
            {studyTime.totalHours} h ({studyTime.totalMinutes} min)
          </span>
        </div>
      </div>

      <div className="actions-bar">
        <div className="actions-group">
          <button type="button" className="btn btn-sm" onClick={handleExportClick}>
            <Download size={15} />
            Exportar respaldo (.json)
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} />
            Importar respaldo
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

        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={() => setIsResetDialogOpen(true)}
        >
          <RotateCcw size={15} />
          Reiniciar progreso
        </button>
      </div>

      {feedback && (
        <div className={`alert alert-${feedback.type}`} role="status">
          {feedback.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{feedback.message}</span>
        </div>
      )}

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
          <div className="modal-panel is-compact">
            <div className="modal-header">
              <h3 id="import-dialog-title">Confirmar restauración de respaldo</h3>
            </div>
            <p className="phase-objective">
              El archivo <strong>{pendingImport.fileName}</strong> es válido. Si continúas, se
              reemplazará tu progreso actual (tareas, apuntes, evaluaciones, laboratorios y
              bitácora).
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
          <div className="modal-panel is-compact">
            <div className="modal-header">
              <h3 id="reset-dialog-title">Confirmar reinicio completo</h3>
            </div>
            <p className="phase-objective">
              ¿Seguro que deseas reiniciar todo tu progreso? Se borrarán tus tareas marcadas,
              apuntes, calificaciones, laboratorios y horas registradas. Puedes exportar un respaldo
              antes si quieres conservarlos.
            </p>
            <div className="modal-footer">
              <button type="button" className="btn" onClick={() => setIsResetDialogOpen(false)}>
                Cancelar
              </button>
              <button type="button" className="btn btn-danger" onClick={confirmReset}>
                Sí, reiniciar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
