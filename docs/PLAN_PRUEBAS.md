# Plan de Pruebas y Aseguramiento de Calidad (QA) — CyberPath

Este documento define las pruebas automatizadas (con **Vitest**) y las verificaciones manuales de calidad necesarias antes de publicar o actualizar **CyberPath v1.0**.

---

## 1. Pruebas Unitarias Automatizadas (`Vitest`)

Ejecución mediante `npm test`. Cubren la lógica pura de negocio sin depender del DOM ni del navegador.

### A. `src/tests/progress.test.js`
Prueba las funciones de `src/utils/progress.js`:

1. **Cálculo de progreso por fase:**
   - Verifica que el total de puntos de una fase sea `tareas.length + 2` (1 punto por laboratorio completado + 1 punto por evaluación aprobada).
   - Verifica el caso de **tareas completas pero lab y evaluación pendientes** (ej. 5/5 tareas = 5 de 7 puntos ≈ `71 %`).
   - Verifica que el indicador de desglose refleje exactamente `Tareas X/Y · Lab [hecho|pendiente] · Eval [aprobada|pendiente]`.
2. **Aprobación de evaluación (≥ 80 %):**
   - Verifica que un puntaje de `3/5` (`60 %`) **no** sume el punto de evaluación aprobada.
   - Verifica que un puntaje de `4/5` (`80 %`) o `5/5` (`100 %`) **sí** sume el punto de evaluación aprobada.
3. **Porcentaje global:**
   - Verifica cálculo en `0 %` inicial, avance parcial y `100 %` cuando todas las fases cumplen tareas + lab + eval.
4. **Detección de fase actual activa:**
   - Con la Fase 1 incompleta, devuelve la Fase 1.
   - Al completar al 100 % la Fase 1 (tareas + lab + eval ≥ 4/5), cambia automáticamente a la Fase 2.
   - Cuando las 5 fases están al 100 %, devuelve el estado **Ruta completada**.
5. **Suma de tiempo de estudio:**
   - Verifica la conversión exacta de minutos registrados en la bitácora a horas acumuladas (ej. `90 min` → `1.5 h`).

### B. `src/tests/storage.test.js`
Prueba las funciones de `src/utils/storage.js`:

1. **Esquema `cyberpath_state_v1`:**
   - Verifica la creación del estado inicial limpio con versión `1` y estructura válida.
2. **Serialización y exportación/importación:**
   - Verifica que un estado válido exportado a JSON se pueda importar y restaurar íntegramente.
3. **Rechazo de JSON corrupto o incompleto (antes de confirmar reemplazo):**
   - Si el texto no es JSON válido, devuelve error controlado sin alterar el estado actual.
   - Si el JSON carece de campos obligatorios, tiene versión incompatible o tipos inválidos, la función de validación lo rechaza devolviendo un mensaje de error claro antes de mostrar el diálogo de confirmación.
4. **Sanitización y reinicio (`reset`):**
   - Verifica que el reinicio restaure el estado inicial sin residuos.

---

## 2. Checklist de Pruebas Manuales (QA antes de publicar)

Antes de desplegar a producción, verificar manualmente en el navegador:

- [ ] **Persistencia:** Marcar tareas, escribir apuntes, completar un lab y registrar minutos; recargar con `F5` y cerrar/abrir la pestaña para confirmar que todo sigue guardado.
- [ ] **Importación segura:** Intentar importar un archivo `.json` corrupto o de texto plano y confirmar que muestra error **sin** abrir el diálogo de confirmación de reemplazo; luego importar un respaldo válido y confirmar que pide confirmación y restaura los datos.
- [ ] **Reinicio completo:** Usar el botón de reiniciar, confirmar en el diálogo y verificar que los contadores vuelvan a `0 %` y no queden apuntes ni sesiones anteriores.
- [ ] **Filtros del catálogo:** Probar los 5 filtros (*Todos*, *Cursos*, *Sistemas y Virtualización*, *Análisis y Red*, *Práctica*) y verificar que se muestren las tarjetas correctas (7 en total).
- [ ] **Enlaces externos seguros:** Comprobar que todos los enlaces del catálogo abran en pestaña nueva con `target="_blank"` y `rel="noopener noreferrer"`.
- [ ] **Diseño responsive:** Probar la interfaz en escritorio (`1280px`) y móvil (`375px`) sin desbordamientos horizontales ni botones superpuestos.
