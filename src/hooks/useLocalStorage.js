import { useState, useEffect, useCallback } from 'react';
import {
  STORAGE_KEY,
  createInitialState,
  parseStoredState,
  serializeState,
  validateBackup
} from '../utils/storage.js';

/**
 * Hook que conecta el estado de CyberPath con localStorage de forma segura.
 */
export function useCyberPathStorage() {
  const [state, setState] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return parseStoredState(raw);
    } catch {
      return createInitialState();
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeState(state));
    } catch {
      // Ignorar errores de cuota o modo privado sin romper la UI
    }
  }, [state]);

  const resetState = useCallback(() => {
    setState(createInitialState());
  }, []);

  const exportStateJson = useCallback(() => {
    return serializeState(state);
  }, [state]);

  const importValidatedState = useCallback((validatedData) => {
    setState(validatedData);
  }, []);

  return {
    state,
    setState,
    resetState,
    exportStateJson,
    importValidatedState,
    validateBackup
  };
}
