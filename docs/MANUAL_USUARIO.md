# Manual de Usuario — CyberPath

Bienvenido a **CyberPath**. Esta guía explica cómo aprovechar la plataforma para aprender redes, Linux y ciberseguridad desde cero, de forma ordenada y segura.

---

## 1. Las 5 Fases y por qué seguir el orden

CyberPath está dividido en **5 fases progresivas**:

1. **Fundamentos de Redes:** Cómo viajan los datos, direcciones IP, DNS, puertos y seguridad defensiva básica de tu propio router Wi-Fi.
2. **Sistemas Operativos y Linux:** Uso básico de la terminal, archivos, usuarios, permisos y comandos de red.
3. **Fundamentos de Ciberseguridad:** Tríada CIA, amenazas comunes, ingeniería social, hashes, cifrado y contraseñas seguras.
4. **Herramientas de Seguridad:** Creación de un laboratorio aislado con VirtualBox y Kali Linux, uso autorizado de Nmap y análisis de paquetes con Wireshark.
5. **Laboratorios Prácticos Integradores:** Resolución de retos guiados en plataformas legales y redacción de un mini-informe técnico.

> **¿Por qué no saltar directo a herramientas avanzadas?**  
> Usar herramientas como Nmap o Wireshark sin entender cómo funcionan las IPs, los puertos o los protocolos solo genera confusión. Completar las bases primero hace que todo cobre sentido y evita errores en tus prácticas.

---

## 2. Flujo Recomendado por Cada Fase

Para sacar el máximo provecho de cada módulo, sigue siempre este orden:

1. **Estudia el recurso asociado:** Abre el curso o herramienta recomendada en el catálogo (por ejemplo, *Cisco Skills for All* en la Fase 1).
2. **Marca tus tareas:** Conforme domines cada tema, marca la casilla correspondiente en el checklist de la fase.
3. **Escribe en "Mis Apuntes":** Responde con tus propias palabras las 3 preguntas guía precargadas en el cuaderno digital de esa fase. Se guardan automáticamente.
4. **Haz el Laboratorio guiado:** Abre la ficha de laboratorio de la fase, lee el **aviso ético** y ejecuta los pasos en tu entorno autorizado. Al finalizar, márcalo como completado.
5. **Aprueba la Evaluación:** Responde el cuestionario de 5 preguntas. Necesitas al menos **4 de 5 aciertos (80 %)** para aprobar. Lee las explicaciones de cada respuesta para reforzar lo aprendido.
6. **Registra tu tiempo:** Anota la fecha, el tema y los minutos estudiados en la **Bitácora de Estudio** para ver tus horas acumuladas en el panel superior.

---

## 3. Cómo leer tu barra de progreso

Debajo de la mini-barra de cada fase verás un desglose corto como este:

> `Tareas 5/5 · Lab pendiente · Eval pendiente`

Esto te indica en todo momento por qué una fase aún no llega al **100 %** aunque ya hayas marcado todas las casillas del checklist. Una fase solo se considera **completada** cuando cumples los tres requisitos:
- Todas las tareas marcadas.
- El laboratorio marcado como realizado.
- La evaluación aprobada con **≥ 80 % (4/5)**.

El panel superior detecta automáticamente como **Fase actual** la primera fase que esté por debajo del 100 %.

---

## 4. Cuidado de tus datos y respaldos (`.json`)

CyberPath **no usa servidores ni cuentas de usuario**. Todo tu progreso (tareas, apuntes, resultados de evaluaciones, laboratorios y horas registradas) se guarda localmente en el navegador mediante `localStorage` (`cyberpath_state_v1`).

Esto significa que:
- Si borras las cookies/datos del sitio, usas modo incógnito o cambias de computadora, el progreso local se perderá.
- **Buena práctica:** Usa el botón **Exportar respaldo (`.json`)** en el panel superior cada semana o antes de limpiar tu navegador.
- Para restaurar tu avance en otro navegador o equipo, haz clic en **Importar respaldo** y selecciona tu archivo `.json`. La aplicación validará que el archivo sea válido antes de pedirte confirmación para reemplazar el progreso actual.

---

## 5. Tip de idioma para TryHackMe

En la Fase 5 trabajarás con **TryHackMe**, cuya interfaz principal está en inglés. Si no te sientes cómodo con el idioma:
- Abre TryHackMe en **Google Chrome** o **Microsoft Edge**.
- Haz clic derecho en cualquier parte de la página y selecciona **"Traducir al español"** (o usa el icono de traducción en la barra de direcciones).
- Así podrás seguir las salas gratuitas y guías visuales en español sin perder el ritmo, mientras te familiarizas poco a poco con los términos técnicos.
