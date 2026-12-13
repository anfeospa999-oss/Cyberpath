export const STORAGE_KEY = 'cyberpath_state_v1';
export const SCHEMA_VERSION = 1;

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Crea un estado inicial limpio para CyberPath v1.
 * @returns {object}
 */
export function createInitialState() {
  return {
    version: SCHEMA_VERSION,
    completedTasks: {},
    completedLabs: {},
    quizScores: {},
    notes: {},
    studyLog: []
  };
}

function sanitizeBooleanMap(map) {
  const clean = {};
  for (const [key, val] of Object.entries(map)) {
    if (typeof key === 'string' && key.trim() !== '' && typeof val === 'boolean') {
      if (val) {
        clean[key] = true;
      }
    }
  }
  return clean;
}

function sanitizeQuizScores(map) {
  const clean = {};
  for (const [quizId, entry] of Object.entries(map)) {
    if (!isPlainObject(entry)) {
      return null;
    }
    if (
      typeof entry.score !== 'number' ||
      !Number.isFinite(entry.score) ||
      entry.score < 0 ||
      typeof entry.total !== 'number' ||
      !Number.isFinite(entry.total) ||
      entry.total <= 0
    ) {
      return null;
    }
    clean[quizId] = {
      score: entry.score,
      total: entry.total,
      passed: Boolean(entry.passed)
    };
  }
  return clean;
}

function sanitizeNotes(map) {
  const clean = {};
  for (const [phaseId, text] of Object.entries(map)) {
    if (typeof text !== 'string') {
      return null;
    }
    clean[phaseId] = text;
  }
  return clean;
}

function sanitizeStudyLog(list) {
  const clean = [];
  for (const item of list) {
    if (!isPlainObject(item)) {
      return null;
    }
    if (
      typeof item.id !== 'string' ||
      typeof item.date !== 'string' ||
      typeof item.phaseId !== 'string' ||
      typeof item.topic !== 'string' ||
      typeof item.minutes !== 'number' ||
      !Number.isFinite(item.minutes) ||
      item.minutes <= 0
    ) {
      return null;
    }
    clean.push({
      id: item.id,
      date: item.date,
      phaseId: item.phaseId,
      topic: item.topic,
      minutes: Math.round(item.minutes)
    });
  }
  return clean;
}

/**
 * Valida y sanitiza una cadena JSON de respaldo antes de confirmar reemplazo.
 * @param {string} rawJson
 * @returns {{ valid: true, data: object } | { valid: false, error: string }}
 */
export function validateBackup(rawJson) {
  if (typeof rawJson !== 'string' || rawJson.trim() === '') {
    return { valid: false, error: 'El archivo está vacío o no tiene un formato de texto válido.' };
  }

  let parsed;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { valid: false, error: 'El archivo no contiene un JSON válido (revisa si está dañado).' };
  }

  if (!isPlainObject(parsed)) {
    return { valid: false, error: 'La estructura raíz del respaldo debe ser un objeto JSON.' };
  }

  if (parsed.version !== SCHEMA_VERSION) {
    return {
      valid: false,
      error: `Versión de respaldo incompatible (se esperaba versión ${SCHEMA_VERSION}).`
    };
  }

  if (
    !isPlainObject(parsed.completedTasks) ||
    !isPlainObject(parsed.completedLabs) ||
    !isPlainObject(parsed.quizScores) ||
    !isPlainObject(parsed.notes) ||
    !Array.isArray(parsed.studyLog)
  ) {
    return {
      valid: false,
      error: 'El respaldo no contiene todos los campos obligatorios con el tipo correcto.'
    };
  }

  // Verificar que los valores de completedTasks y completedLabs sean booleanos
  for (const val of Object.values(parsed.completedTasks)) {
    if (typeof val !== 'boolean') {
      return { valid: false, error: 'El campo completedTasks contiene valores inválidos.' };
    }
  }
  for (const val of Object.values(parsed.completedLabs)) {
    if (typeof val !== 'boolean') {
      return { valid: false, error: 'El campo completedLabs contiene valores inválidos.' };
    }
  }

  const quizScores = sanitizeQuizScores(parsed.quizScores);
  if (quizScores === null) {
    return { valid: false, error: 'El campo quizScores tiene un formato inválido.' };
  }

  const notes = sanitizeNotes(parsed.notes);
  if (notes === null) {
    return { valid: false, error: 'El campo notes debe contener solo texto por fase.' };
  }

  const studyLog = sanitizeStudyLog(parsed.studyLog);
  if (studyLog === null) {
    return { valid: false, error: 'El campo studyLog contiene entradas inválidas.' };
  }

  return {
    valid: true,
    data: {
      version: SCHEMA_VERSION,
      completedTasks: sanitizeBooleanMap(parsed.completedTasks),
      completedLabs: sanitizeBooleanMap(parsed.completedLabs),
      quizScores,
      notes,
      studyLog
    }
  };
}

/**
 * Serializa el estado actual a JSON legible para exportar o guardar.
 * @param {object} state
 * @returns {string}
 */
export function serializeState(state) {
  return JSON.stringify(state, null, 2);
}

/**
 * Parsea un estado almacenado en localStorage; si falla o es inválido, devuelve estado inicial limpio.
 * @param {string | null | undefined} raw
 * @returns {object}
 */
export function parseStoredState(raw) {
  if (!raw) {
    return createInitialState();
  }
  const result = validateBackup(raw);
  return result.valid ? result.data : createInitialState();
}
