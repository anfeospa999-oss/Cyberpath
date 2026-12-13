export const LABS = {
  'lab-1': {
    id: 'lab-1',
    phaseId: 'phase-1',
    title: 'Laboratorio 1: Inspección local de IP, DNS y seguridad de tu router Wi-Fi',
    tool: 'Terminal del sistema + Panel de administración del router',
    objective:
      'Identificar la dirección IP local de tu equipo, comprobar cómo resuelve nombres el DNS y auditar de manera defensiva la configuración de tu propio router Wi-Fi.',
    prerequisites: [
      'Estar conectado a tu propia red Wi-Fi doméstica.',
      'Conocer las credenciales de acceso al panel de tu router.'
    ],
    steps: [
      'Abre la terminal (PowerShell o CMD en Windows) y ejecuta ipconfig para ubicar tu dirección IPv4 local y tu puerta de enlace predeterminada (Gateway).',
      'Ejecuta nslookup cisco.com para observar qué servidor DNS respondió y qué dirección IP devolvió.',
      'Abre el navegador e ingresa la IP de tu puerta de enlace (normalmente 192.168.1.1 o 192.168.0.1) para entrar a tu router.',
      'Verifica que el cifrado inalámbrico esté configurado en WPA2-AES o WPA3 (nunca WEP).',
      'Confirma que la función WPS esté desactivada, que la contraseña de administración no sea la de fábrica y revisa la lista de dispositivos conectados.'
    ],
    expectedResult:
      'Conoces tu IP local y puerta de enlace, comprobaste la resolución DNS y confirmaste que tu red Wi-Fi doméstica usa cifrado moderno con WPS desactivado.',
    ethicalWarning:
      'Realiza esta revisión únicamente sobre tu propio router y red doméstica. Nunca intentes acceder a paneles de administración de redes que no te pertenecen.'
  },
  'lab-2': {
    id: 'lab-2',
    phaseId: 'phase-2',
    title: 'Laboratorio 2: Usuarios, permisos y red básica en terminal Linux',
    tool: 'VirtualBox + Máquina virtual Linux',
    objective:
      'Practicar la creación de directorios, asignación de permisos con chmod y consulta de interfaces de red desde la terminal de Linux.',
    prerequisites: [
      'Tener instalada una máquina virtual Linux (por ejemplo Ubuntu o Kali) en VirtualBox.',
      'Haber repasado los comandos básicos de navegación y permisos.'
    ],
    steps: [
      'Inicia tu máquina virtual Linux y abre una terminal.',
      'Crea una carpeta de práctica con mkdir ~/lab_permisos y entra con cd ~/lab_permisos.',
      'Crea un archivo de prueba con touch nota.txt y verifica sus permisos iniciales con ls -l nota.txt.',
      'Cambia los permisos a solo lectura y escritura para tu usuario ejecutando chmod 600 nota.txt y vuelve a comprobar con ls -l.',
      'Ejecuta ip a y ss -tuln para identificar la IP interna de tu máquina virtual y los puertos en escucha.'
    ],
    expectedResult:
      'El archivo muestra permisos -rw------- y lograste identificar tu interfaz de red virtual y los servicios locales activos.',
    ethicalWarning:
      'Ejecuta estos comandos dentro de tu propia máquina virtual de práctica.'
  },
  'lab-3': {
    id: 'lab-3',
    phaseId: 'phase-3',
    title: 'Laboratorio 3: Verificación de integridad con funciones hash (SHA-256)',
    tool: 'Terminal Linux o PowerShell',
    objective:
      'Comprobar prácticamente el pilar de Integridad de la Tríada CIA verificando cómo cambia un hash SHA-256 ante la mínima modificación de un archivo.',
    prerequisites: [
      'Acceso a terminal en Linux (sha256sum) o PowerShell en Windows (Get-FileHash).'
    ],
    steps: [
      'Crea un archivo de texto llamado documento.txt con el contenido: "Prueba de integridad CyberPath".',
      'Calcula su huella digital: en Linux ejecuta sha256sum documento.txt (o en PowerShell: Get-FileHash documento.txt -Algorithm SHA256).',
      'Copia y guarda el código hexadecimal generado.',
      'Edita documento.txt agregando un solo punto al final del texto y guarda el archivo.',
      'Vuelve a calcular el hash SHA-256 y compara el nuevo resultado con el anterior.'
    ],
    expectedResult:
      'Aunque solo agregaste un carácter, el hash SHA-256 cambia por completo, demostrando cómo se detecta cualquier alteración en archivos o descargas.',
    ethicalWarning:
      'Usa archivos propios de prueba para validar este concepto defensivo de integridad.'
  },
  'lab-4': {
    id: 'lab-4',
    phaseId: 'phase-4',
    title: 'Laboratorio 4: Captura y análisis de tráfico propio en Wireshark',
    tool: 'Wireshark (en tu equipo o máquina virtual aislada)',
    objective:
      'Observar en tiempo real cómo viajan las peticiones DNS y distinguir tráfico cifrado (HTTPS) dentro de tu propio entorno autorizado.',
    prerequisites: [
      'Tener instalado Wireshark (con interfaz configurada en español si lo prefieres).',
      'Conocer qué interfaz de red usas (Wi-Fi o adaptador virtual).'
    ],
    steps: [
      'Abre Wireshark y selecciona tu interfaz de red activa para iniciar una captura.',
      'Abre una pestaña del navegador y visita un sitio HTTPS oficial (por ejemplo, skillsforall.com).',
      'Detén la captura en Wireshark tras unos segundos usando el botón rojo de Stop.',
      'Escribe dns en la barra de filtro de visualización y observa las consultas de dominio realizadas.',
      'Cambia el filtro a tls y comprueba que los datos intercambiados con el sitio web aparecen cifrados.'
    ],
    expectedResult:
      'Logras filtrar paquetes DNS para ver qué dominios se consultaron y confirmas que el contenido bajo TLS/HTTPS no es legible en texto plano.',
    ethicalWarning:
      'Captura tráfico únicamente en tu propio equipo o en tu laboratorio virtual aislado. Nunca interceptes tráfico de redes públicas o de terceros.'
  },
  'lab-5': {
    id: 'lab-5',
    phaseId: 'phase-5',
    title: 'Laboratorio 5: Sala introductoria guiada en TryHackMe y mini-informe',
    tool: 'TryHackMe + Navegador con traductor (opcional)',
    objective:
      'Aplicar los conocimientos de redes, Linux y análisis en una sala introductoria legal y documentar lo aprendido en un mini-informe.',
    prerequisites: [
      'Cuenta gratuita creada en TryHackMe.',
      'Haber completado las fases anteriores (redes, Linux, seguridad y herramientas).'
    ],
    steps: [
      'Ingresa a TryHackMe y abre una sala gratuita de nivel introductorio en la ruta Pre Security (si lo necesitas, activa el traductor al español de Chrome o Edge).',
      'Lee los objetivos de la sala y despliega la máquina de práctica autorizada desde el navegador.',
      'Resuelve las preguntas guiadas aplicando comandos de red o Linux vistos en las Fases 1 a 4.',
      'Redacta en tu sección "Mis Apuntes" un mini-informe de 4 líneas: objetivo de la sala, herramientas usadas, hallazgo principal y recomendación defensiva.'
    ],
    expectedResult:
      'Completaste tu primer laboratorio guiado en una plataforma legal internacional y documentaste tus hallazgos con criterio técnico.',
    ethicalWarning:
      'Realiza las pruebas exclusivamente sobre las máquinas virtuales proporcionadas dentro de la plataforma TryHackMe.'
  }
};
