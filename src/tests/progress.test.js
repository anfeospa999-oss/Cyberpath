import { describe, it, expect } from 'vitest';
import { PHASES } from '../data/phases.js';
import { QUIZZES } from '../data/quizzes.js';
import {
  isQuizPassed,
  getPhaseProgress,
  getGlobalProgress,
  getActivePhase,
  getTotalStudyTime
} from '../utils/progress.js';
import { createInitialState } from '../utils/storage.js';

describe('Cálculos de progreso — CyberPath', () => {
  it('inicia en 0% global y detecta la Fase 1 como fase activa', () => {
    const state = createInitialState();
    const global = getGlobalProgress(PHASES, state, QUIZZES);
    const active = getActivePhase(PHASES, state, QUIZZES);

    expect(global.percentage).toBe(0);
    expect(global.completedPoints).toBe(0);
    expect(global.isAllComplete).toBe(false);
    expect(active.allCompleted).toBe(false);
    expect(active.phase.id).toBe('phase-1');
  });

  it('no marca 100% ni cambia de fase activa si solo tiene todas las tareas sin lab ni evaluación', () => {
    const state = createInitialState();
    const phase1 = PHASES[0];

    for (const task of phase1.tasks) {
      state.completedTasks[task.id] = true;
    }

    const p1Progress = getPhaseProgress(phase1, state, QUIZZES);
    const active = getActivePhase(PHASES, state, QUIZZES);

    // 5 tareas de 7 puntos totales (5 tareas + 1 lab + 1 quiz) = 71%
    expect(p1Progress.completedTasksCount).toBe(5);
    expect(p1Progress.totalPoints).toBe(7);
    expect(p1Progress.completedPoints).toBe(5);
    expect(p1Progress.percentage).toBe(71);
    expect(p1Progress.isComplete).toBe(false);
    expect(p1Progress.breakdownLabel).toBe('Tareas 5/5 · Lab pendiente · Eval pendiente');
    expect(active.phase.id).toBe('phase-1');
  });

  it('reprueba evaluación con 3/5 (no suma punto) y aprueba con 4/5 y 5/5 (sí suma punto)', () => {
    const phase1 = PHASES[0];
    const state = createInitialState();

    // 3/5 no aprueba
    state.quizScores[phase1.quizId] = { score: 3, total: 5, passed: false };
    expect(isQuizPassed(state.quizScores[phase1.quizId], 4)).toBe(false);
    expect(getPhaseProgress(phase1, state, QUIZZES).quizPassed).toBe(false);
    expect(getPhaseProgress(phase1, state, QUIZZES).completedPoints).toBe(0);

    // 4/5 aprueba y suma 1 punto
    state.quizScores[phase1.quizId] = { score: 4, total: 5, passed: true };
    expect(isQuizPassed(state.quizScores[phase1.quizId], 4)).toBe(true);
    expect(getPhaseProgress(phase1, state, QUIZZES).quizPassed).toBe(true);
    expect(getPhaseProgress(phase1, state, QUIZZES).completedPoints).toBe(1);

    // 5/5 también aprueba
    state.quizScores[phase1.quizId] = { score: 5, total: 5, passed: true };
    expect(isQuizPassed(state.quizScores[phase1.quizId], 4)).toBe(true);
  });

  it('cambia la fase activa a Fase 2 cuando la Fase 1 alcanza el 100%', () => {
    const state = createInitialState();
    const phase1 = PHASES[0];

    for (const task of phase1.tasks) {
      state.completedTasks[task.id] = true;
    }
    state.completedLabs[phase1.labId] = true;
    state.quizScores[phase1.quizId] = { score: 4, total: 5, passed: true };

    const p1Progress = getPhaseProgress(phase1, state, QUIZZES);
    const active = getActivePhase(PHASES, state, QUIZZES);

    expect(p1Progress.percentage).toBe(100);
    expect(p1Progress.isComplete).toBe(true);
    expect(p1Progress.breakdownLabel).toBe('Tareas 5/5 · Lab completado · Eval aprobada');
    expect(active.allCompleted).toBe(false);
    expect(active.phase.id).toBe('phase-2');
  });

  it('devuelve Ruta completada sin error cuando todas las fases llegan al 100%', () => {
    const state = createInitialState();

    for (const phase of PHASES) {
      for (const task of phase.tasks) {
        state.completedTasks[task.id] = true;
      }
      state.completedLabs[phase.labId] = true;
      state.quizScores[phase.quizId] = { score: 5, total: 5, passed: true };
    }

    const global = getGlobalProgress(PHASES, state, QUIZZES);
    const active = getActivePhase(PHASES, state, QUIZZES);

    expect(global.percentage).toBe(100);
    expect(global.isAllComplete).toBe(true);
    expect(global.completedLabsCount).toBe(5);
    expect(global.passedQuizzesCount).toBe(5);
    expect(active.allCompleted).toBe(true);
    expect(active.phase).toBeNull();
    expect(active.label).toBe('Ruta completada');
  });

  it('suma correctamente los minutos estudiados y los convierte a horas', () => {
    const log = [
      { id: '1', date: '2026-12-12', phaseId: 'phase-1', topic: 'DNS', minutes: 45 },
      { id: '2', date: '2026-12-13', phaseId: 'phase-1', topic: 'Wi-Fi', minutes: 45 }
    ];

    const result = getTotalStudyTime(log);
    expect(result.totalMinutes).toBe(90);
    expect(result.totalHours).toBe(1.5);
  });
});
