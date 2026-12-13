import React, { useState } from 'react';
import { Clock, Plus, Trash2, AlertCircle } from 'lucide-react';

function formatLocalDate(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getLast7DaysData(studyLog) {
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const totalsByDate = {};
  for (const entry of studyLog) {
    if (entry?.date && typeof entry.minutes === 'number') {
      totalsByDate[entry.date] = (totalsByDate[entry.date] || 0) + entry.minutes;
    }
  }

  const days = [];
  const today = new Date();
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    const iso = formatLocalDate(d);
    days.push({
      iso,
      label: dayNames[d.getDay()],
      minutes: totalsByDate[iso] || 0
    });
  }

  const maxMinutes = Math.max(60, ...days.map((d) => d.minutes));
  return days.map((d) => ({
    ...d,
    heightPct: d.minutes > 0 ? Math.max(12, Math.round((d.minutes / maxMinutes) * 100)) : 0
  }));
}

export default function StudyLog({ phases, studyLog, studyTime, onAddEntry, onDeleteEntry }) {
  const [date, setDate] = useState(() => formatLocalDate(new Date()));
  const [phaseId, setPhaseId] = useState(phases[0]?.id ?? 'phase-1');
  const [topic, setTopic] = useState('');
  const [minutes, setMinutes] = useState('30');
  const [errorMsg, setErrorMsg] = useState('');

  const phaseTitleById = Object.fromEntries(
    phases.map((p) => [p.id, `Fase ${p.number} · ${p.title}`])
  );

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedTopic = topic.trim();
    const parsedMinutes = Number(minutes);

    if (!date) {
      setErrorMsg('Selecciona una fecha válida.');
      return;
    }

    if (trimmedTopic.length < 2) {
      setErrorMsg('Escribe el tema estudiado (mínimo 2 caracteres).');
      return;
    }

    if (!Number.isFinite(parsedMinutes) || parsedMinutes <= 0) {
      setErrorMsg('Ingresa una duración válida mayor a 0 minutos.');
      return;
    }

    onAddEntry({
      date,
      phaseId,
      topic: trimmedTopic,
      minutes: Math.round(parsedMinutes)
    });

    setTopic('');
    setMinutes('30');
    setErrorMsg('');
  }

  const weekData = getLast7DaysData(studyLog);
  const orderedEntries = [...studyLog].reverse();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <header className="editorial-header has-dot-grid">
        <div className="eyebrow-row">
          <span className="eyebrow-code">TELEMETRÍA DE CONSTANCIA</span>
          <span className="eyebrow-sep">/</span>
          <span className="eyebrow-meta">Atajo B</span>
        </div>
        <h2 className="editorial-title">Bitácora de Estudio</h2>
        <p className="editorial-desc">
          Registra tus bloques de práctica y teoría para medir tu constancia semanal.
        </p>
      </header>

      <div className="consistency-panel">
        <div>
          <div className="sidebar-label" style={{ paddingLeft: 0, paddingBottom: '0.65rem' }}>
            <span>Últimos 7 días (minutos)</span>
          </div>
          <div className="week-bars" aria-label="Actividad de los últimos 7 días">
            {weekData.map((day) => (
              <div
                key={day.iso}
                className="week-bar-col"
                title={`${day.iso}: ${day.minutes} min`}
              >
                <div className="week-bar-track">
                  <div
                    className="week-bar-fill"
                    style={{ height: `${day.heightPct}%` }}
                  />
                </div>
                <span className="week-bar-day">{day.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="study-summary-stats">
          <div className="stat-stack">
            <span className="stat-stack-label">Horas</span>
            <span className="stat-stack-val" style={{ color: 'var(--accent)' }}>
              {studyTime.totalHours}h
            </span>
          </div>
          <div className="stat-stack">
            <span className="stat-stack-label">Minutos</span>
            <span className="stat-stack-val">{studyTime.totalMinutes}</span>
          </div>
          <div className="stat-stack">
            <span className="stat-stack-label">Sesiones</span>
            <span className="stat-stack-val">{studyLog.length}</span>
          </div>
        </div>
      </div>

      <form className="study-form-grid" onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label htmlFor="study-date">Fecha</label>
          <input
            id="study-date"
            type="date"
            className="field-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="study-phase">Módulo</label>
          <select
            id="study-phase"
            className="field-input"
            value={phaseId}
            onChange={(e) => setPhaseId(e.target.value)}
          >
            {phases.map((phase) => (
              <option key={phase.id} value={phase.id}>
                {phase.number} · {phase.title}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="study-topic">Tema o práctica</label>
          <input
            id="study-topic"
            type="text"
            className="field-input"
            placeholder="Ej. Modelo OSI, IPv4 y DNS"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
          />
        </div>

        <div className="field-group">
          <label htmlFor="study-minutes">Minutos</label>
          <input
            id="study-minutes"
            type="number"
            min="1"
            step="1"
            className="field-input mono-num"
            value={minutes}
            onChange={(e) => {
              setMinutes(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          <Plus size={15} strokeWidth={1.8} />
          Registrar
        </button>
      </form>

      {errorMsg && (
        <div className="notice-banner is-danger" role="alert">
          <AlertCircle size={17} strokeWidth={1.65} />
          <span>{errorMsg}</span>
        </div>
      )}

      {orderedEntries.length === 0 ? (
        <div className="notice-banner">
          <Clock size={17} strokeWidth={1.65} />
          <span>
            Aún no hay sesiones registradas. Anota tu primera práctica arriba para empezar a medir tu
            constancia.
          </span>
        </div>
      ) : (
        <ul className="log-rows">
          {orderedEntries.map((entry) => (
            <li key={entry.id} className="log-row">
              <div className="log-row-main">
                <span className="log-row-topic">{entry.topic}</span>
                <span className="log-row-meta">
                  {entry.date} · {phaseTitleById[entry.phaseId] ?? entry.phaseId}
                </span>
              </div>
              <div className="log-row-right">
                <span className="mono-tag is-accent">{entry.minutes} min</span>
                <button
                  type="button"
                  className="btn btn-sm btn-danger-ghost"
                  aria-label={`Eliminar sesión ${entry.topic}`}
                  onClick={() => onDeleteEntry(entry.id)}
                >
                  <Trash2 size={14} strokeWidth={1.65} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
