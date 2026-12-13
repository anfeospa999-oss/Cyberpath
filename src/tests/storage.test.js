import { describe, it, expect } from 'vitest';
import {
  SCHEMA_VERSION,
  createInitialState,
  validateBackup,
  serializeState,
  parseStoredState
} from '../utils/storage.js';

describe('Esquema y almacenamiento — cyberpath_state_v1', () => {
  it('crea un estado inicial válido con versión 1', () => {
    const initial = createInitialState();
    expect(initial).toEqual({
      version: SCHEMA_VERSION,
      completedTasks: {},
      completedLabs: {},
      quizScores: {},
      notes: {},
      studyLog: []
    });
  });

  it('serializa y restaura un respaldo válido correctamente', () => {
    const state = createInitialState();
    state.completedTasks['p1-t1'] = true;
    state.completedLabs['lab-1'] = true;
    state.quizScores['quiz-1'] = { score: 4, total: 5, passed: true };
    state.notes['phase-1'] = 'DNS traduce dominios a IP.';
    state.studyLog.push({
      id: 'log-1',
      date: '2026-12-13',
      phaseId: 'phase-1',
      topic: 'Redes',
      minutes: 30
    });

    const json = serializeState(state);
    const validation = validateBackup(json);

    expect(validation.valid).toBe(true);
    expect(validation.data).toEqual(state);
  });

  it('rechaza JSON malformado o vacío con un mensaje de error claro', () => {
    const emptyRes = validateBackup('');
    expect(emptyRes.valid).toBe(false);
    expect(emptyRes.error).toBeTruthy();

    const corruptRes = validateBackup('{ "version": 1, "completedTasks": ');
    expect(corruptRes.valid).toBe(false);
    expect(corruptRes.error).toContain('JSON válido');
  });

  it('rechaza respaldos con versión incorrecta', () => {
    const wrongVersion = JSON.stringify({
      ...createInitialState(),
      version: 99
    });
    const res = validateBackup(wrongVersion);

    expect(res.valid).toBe(false);
    expect(res.error).toContain('Versión de respaldo incompatible');
  });

  it('rechaza respaldos con campos faltantes o tipos inválidos', () => {
    const missingFields = JSON.stringify({ version: 1, completedTasks: {} });
    const resMissing = validateBackup(missingFields);
    expect(resMissing.valid).toBe(false);
    expect(resMissing.error).toBeTruthy();

    const invalidStudyLog = JSON.stringify({
      ...createInitialState(),
      studyLog: [{ id: '1', minutes: 'treinta' }]
    });
    const resInvalidLog = validateBackup(invalidStudyLog);
    expect(resInvalidLog.valid).toBe(false);
    expect(resInvalidLog.error).toContain('studyLog');

    const invalidNotes = JSON.stringify({
      ...createInitialState(),
      notes: { 'phase-1': 12345 }
    });
    const resInvalidNotes = validateBackup(invalidNotes);
    expect(resInvalidNotes.valid).toBe(false);
    expect(resInvalidNotes.error).toContain('notes');
  });

  it('parseStoredState devuelve estado inicial limpio si localStorage está corrupto', () => {
    const recovered = parseStoredState('texto-corrupto-no-json');
    expect(recovered).toEqual(createInitialState());
  });
});
