import { QUIZZES } from '../data/quizzes.js';

/**
 * Determina si una evaluación fue aprobada según el puntaje mínimo (por defecto 4 de 5 = 80%).
 * @param {{ score: number, total: number, passed?: boolean } | undefined} quizResult
 * @param {number} passingScore
 * @returns {boolean}
 */
export function isQuizPassed(quizResult, passingScore = 4) {
  if (!quizResult || typeof quizResult.score !== 'number') {
    return false;
  }
  return quizResult.score >= passingScore;
}

/**
 * Calcula el progreso exacto de una fase:
 * puntos totales = cantidad de tareas + 1 (lab) + 1 (evaluación aprobada >= 4/5).
 * @param {object} phase
 * @param {object} state
 * @param {object} quizzes
 */
export function getPhaseProgress(phase, state, quizzes = QUIZZES) {
  const tasks = Array.isArray(phase?.tasks) ? phase.tasks : [];
  const totalTasks = tasks.length;
  const completedTasksCount = tasks.filter((task) =>
    Boolean(state?.completedTasks?.[task.id])
  ).length;

  const labDone = Boolean(state?.completedLabs?.[phase.labId]);
  const quizDef = quizzes?.[phase.quizId];
  const passingScore = quizDef?.passingScore ?? 4;
  const quizPassed = isQuizPassed(state?.quizScores?.[phase.quizId], passingScore);

  const totalPoints = totalTasks + 2;
  const completedPoints = completedTasksCount + (labDone ? 1 : 0) + (quizPassed ? 1 : 0);
  const percentage = totalPoints > 0 ? Math.round((completedPoints / totalPoints) * 100) : 0;
  const isComplete = totalPoints > 0 && completedPoints === totalPoints;

  const breakdownLabel = `Tareas ${completedTasksCount}/${totalTasks} · Lab ${
    labDone ? 'completado' : 'pendiente'
  } · Eval ${quizPassed ? 'aprobada' : 'pendiente'}`;

  return {
    phaseId: phase.id,
    totalTasks,
    completedTasksCount,
    labDone,
    quizPassed,
    totalPoints,
    completedPoints,
    percentage,
    isComplete,
    breakdownLabel
  };
}

/**
 * Calcula el progreso global y los contadores del panel superior.
 * @param {Array} phases
 * @param {object} state
 * @param {object} quizzes
 */
export function getGlobalProgress(phases, state, quizzes = QUIZZES) {
  const phaseSummaries = phases.map((phase) => getPhaseProgress(phase, state, quizzes));

  const totalPoints = phaseSummaries.reduce((acc, item) => acc + item.totalPoints, 0);
  const completedPoints = phaseSummaries.reduce((acc, item) => acc + item.completedPoints, 0);
  const percentage = totalPoints > 0 ? Math.round((completedPoints / totalPoints) * 100) : 0;

  const totalTasksCount = phaseSummaries.reduce((acc, item) => acc + item.totalTasks, 0);
  const completedTasksCount = phaseSummaries.reduce(
    (acc, item) => acc + item.completedTasksCount,
    0
  );
  const completedLabsCount = phaseSummaries.filter((item) => item.labDone).length;
  const passedQuizzesCount = phaseSummaries.filter((item) => item.quizPassed).length;
  const isAllComplete = phases.length > 0 && phaseSummaries.every((item) => item.isComplete);

  return {
    totalPoints,
    completedPoints,
    percentage,
    totalTasksCount,
    completedTasksCount,
    completedLabsCount,
    totalLabsCount: phases.length,
    passedQuizzesCount,
    totalQuizzesCount: phases.length,
    isAllComplete,
    phaseSummaries
  };
}

/**
 * Detecta la primera fase cuyo progreso sea < 100%.
 * Si todas están al 100%, retorna estado de Ruta completada.
 * @param {Array} phases
 * @param {object} state
 * @param {object} quizzes
 */
export function getActivePhase(phases, state, quizzes = QUIZZES) {
  for (const phase of phases) {
    const progress = getPhaseProgress(phase, state, quizzes);
    if (!progress.isComplete) {
      return {
        allCompleted: false,
        phase,
        label: `Fase ${phase.number}: ${phase.title}`
      };
    }
  }

  return {
    allCompleted: true,
    phase: null,
    label: 'Ruta completada'
  };
}

/**
 * Suma los minutos registrados en la bitácora y devuelve total en minutos y horas (1 decimal).
 * @param {Array} studyLog
 */
export function getTotalStudyTime(studyLog = []) {
  if (!Array.isArray(studyLog)) {
    return { totalMinutes: 0, totalHours: 0 };
  }

  const totalMinutes = studyLog.reduce((acc, entry) => {
    const mins = Number(entry?.minutes);
    return Number.isFinite(mins) && mins > 0 ? acc + mins : acc;
  }, 0);

  return {
    totalMinutes,
    totalHours: Number((totalMinutes / 60).toFixed(1))
  };
}
