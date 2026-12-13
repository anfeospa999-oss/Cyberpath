import React, { useState } from 'react';
import { Clock, Plus, Trash2, AlertCircle } from 'lucide-react';

function getTodayLocalDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function StudyLog({ phases, studyLog, studyTime, onAddEntry, onDeleteEntry }) {
  const [date, setDate] = useState(getTodayLocalDate);
  const [phaseId, setPhaseId] = useState(phases[0]?.id ?? 'phase-1');
  const [topic, setTopic] = useState('');
  const [minutes, setMinutes] = useState('30');
  const [errorMsg, setErrorMsg] = useState('');

  const phaseTitleById = Object.fromEntries(
    phases.map((p) => [p.id, `Fase ${p.number}: ${p.title}`])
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
      setErrorMsg('Escribe el tema o actividad estudiada (mínimo 2 caracteres).');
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

  const orderedEntries = [...studyLog].reverse();

  return (
    <section className="section-block" aria-labelledby="study-log-heading">
      <div className="section-heading">
        <h2 id="study-log-heading">
          <Clock size={20} />
          Bitácora de Estudio
        </h2>
        <p>
          Acumulado total: <strong>{studyTime.totalHours} h</strong> ({studyTime.totalMinutes} min)
        </p>
      </div>

      <div className="card-panel">
        <form className="study-form" onSubmit={handleSubmit} noValidate>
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
            <label htmlFor="study-phase">Fase</label>
            <select
              id="study-phase"
              className="field-input"
              value={phaseId}
              onChange={(e) => setPhaseId(e.target.value)}
            >
              {phases.map((phase) => (
                <option key={phase.id} value={phase.id}>
                  Fase {phase.number}: {phase.title}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="study-topic">Tema estudiado</label>
            <input
              id="study-topic"
              type="text"
              className="field-input"
              placeholder="Ej. Puertos TCP/UDP y DNS"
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
              className="field-input"
              value={minutes}
              onChange={(e) => {
                setMinutes(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            <Plus size={16} />
            Registrar
          </button>
        </form>

        {errorMsg && (
          <div className="alert alert-error" role="alert">
            <AlertCircle size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        {orderedEntries.length === 0 ? (
          <p className="phase-breakdown">
            Aún no has registrado sesiones de estudio. Anota tu primera práctica arriba para medir tu
            constancia.
          </p>
        ) : (
          <ul className="study-list">
            {orderedEntries.map((entry) => (
              <li key={entry.id} className="study-item">
                <div className="study-item-main">
                  <span className="study-item-topic">{entry.topic}</span>
                  <span className="study-item-meta">
                    {entry.date} · {phaseTitleById[entry.phaseId] ?? entry.phaseId}
                  </span>
                </div>
                <div className="study-item-right">
                  <span className="pill pill-accent">{entry.minutes} min</span>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    aria-label={`Eliminar sesión ${entry.topic}`}
                    onClick={() => onDeleteEntry(entry.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
