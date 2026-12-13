# CyberPath — Tu ruta guiada de ciberseguridad y redes desde cero

**CyberPath** es una aplicación web interactiva, ética y 100 % en español diseñada para convertir una ruta de estudio dispersa en una academia personal estructurada. Permite aprender fundamentos de redes, Linux y ciberseguridad, tomar apuntes, practicar en laboratorios seguros, autoevaluarse y medir la constancia sin necesidad de crear cuentas ni depender de un servidor.

---

## Stack Tecnológico

- **Frontend:** React + Vite (JavaScript ES6+)
- **Estilos:** CSS modular con variables CSS (modo oscuro ergonómico `#0F172A` / `#1E293B`)
- **Iconografía:** `lucide-react`
- **Pruebas unitarias:** Vitest
- **Persistencia:** `localStorage` bajo esquema versionado (`cyberpath_state_v1`) con exportación e importación en formato `.json`

---

## Estructura del Proyecto

```text
cyberpath/
├── docs/
│   ├── MANUAL_USUARIO.md        # Guía paso a paso para estudiantes
│   ├── MARCO_LEGAL_ETICO.md     # Descargo de responsabilidad y uso autorizado
│   └── PLAN_PRUEBAS.md          # Casos de prueba unitarios y de QA manual
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── HeaderDashboard.jsx  # Progreso global, fase actual, respaldo/reinicio
│   │   ├── PhaseCard.jsx        # Fase, checklist, mini-barra y nota ética
│   │   ├── PhaseNotes.jsx       # Cuaderno personal con preguntas guía por fase
│   │   ├── PhaseQuiz.jsx        # Autoevaluación con retroalimentación explicada
│   │   ├── LabModal.jsx         # Ficha de laboratorio guiado paso a paso
│   │   ├── StudyLog.jsx         # Registro simple de sesiones y minutos estudiados
│   │   └── ResourceCatalog.jsx  # Catálogo filtrable de cursos y herramientas
│   ├── data/
│   │   ├── phases.js            # 5 fases (incluye Wi-Fi doméstico en Fase 1), tareas y preguntas guía
│   │   ├── quizzes.js           # 25 preguntas (5 por fase) con explicación por respuesta
│   │   ├── labs.js              # 5 fichas prácticas paso a paso con aviso ético
│   │   ├── resources.js         # 7 tarjetas (incluye tip de traductor en TryHackMe)
│   │   └── roadmap.js           # Punto de entrada que ensambla toda la ruta
│   ├── hooks/
│   │   └── useLocalStorage.js   # Puente entre React y storage.js
│   ├── utils/
│   │   ├── progress.js          # Cálculos puros de progreso, fase activa y horas
│   │   └── storage.js           # Validación de esquema v1, sanitización, export/import y reset
│   ├── tests/
│   │   ├── progress.test.js     # Pruebas unitarias de cálculo de progreso
│   │   └── storage.test.js      # Pruebas unitarias de esquema y almacenamiento
│   ├── styles/
│   │   └── theme.css            # Variables de color, tipografía y diseño responsive
│   ├── App.jsx
│   └── main.jsx
├── README.md
└── package.json
```

---

## Regla Exacta de Progreso

El avance en **CyberPath** combina teoría, práctica y validación:

- **Puntos por fase:** `cantidad de tareas de la fase + 1 (laboratorio completado) + 1 (evaluación aprobada con ≥ 80 %, es decir, 4/5 aciertos)`.
- **Porcentaje global:** `(puntos completados en las 5 fases / puntos totales) × 100`.
- **Fase actual activa:** Se detecta automáticamente como la primera fase cuyo progreso sea `< 100 %`. Cuando las 5 fases alcanzan el 100 %, el panel muestra el estado **Ruta completada**.
- **Desglose visible:** Cada tarjeta de fase muestra un indicador corto debajo de su mini-barra (por ejemplo: `Tareas 5/5 · Lab pendiente · Eval pendiente`) para que el estudiante sepa exactamente qué falta para cerrar la fase.

---

## Instalación y Uso Local

Asegúrate de tener instalado **Node.js** (v18 o superior) y ejecuta:

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Ejecutar pruebas unitarias (Vitest)
npm test
```

Para generar la versión de producción:

```bash
npm run build
```

---

## Cómo Personalizar la Ruta (`src/data/`)

Toda la información pedagógica vive separada de la interfaz en `src/data/` y se ensambla en `src/data/roadmap.js`:

1. **Añadir una nueva fase (ej. Fase 6):** Agrega el objeto de la fase en `src/data/phases.js` con su `id`, título, objetivo, tareas y 3 preguntas guía.
2. **Agregar su evaluación y laboratorio:** Añade las 5 preguntas correspondientes en `src/data/quizzes.js` y la ficha práctica en `src/data/labs.js` vinculadas al mismo `phaseId`.
3. **Añadir cursos o herramientas:** Agrega una nueva tarjeta en `src/data/resources.js` indicando su categoría y fases asociadas.

Las funciones de `src/utils/progress.js` calculan todo dinámicamente a partir de `roadmap.js`, por lo que no necesitas modificar los cálculos al ampliar el temario.

---

## Despliegue Gratuito

Al ser una aplicación 100 % estática (sin backend), puedes publicarla gratis en minutos:

- **Vercel:** Conecta tu repositorio de GitHub/GitLab o sube la carpeta; Vercel detecta Vite automáticamente (`npm run build` y carpeta `dist/`).
- **Netlify:** Arrastra la carpeta `dist/` generada con `npm run build` en Netlify Drop o conecta tu repositorio con comando `npm run build` y directorio `dist`.
- **GitHub Pages:** Configura `base` en `vite.config.js` con el nombre de tu repositorio y publica el contenido de `dist/` usando GitHub Actions o la rama `gh-pages`.

---

## Documentación Adicional

- [Manual de Usuario](docs/MANUAL_USUARIO.md)
- [Marco Legal y Ético](docs/MARCO_LEGAL_ETICO.md)
- [Plan de Pruebas y QA](docs/PLAN_PRUEBAS.md)
