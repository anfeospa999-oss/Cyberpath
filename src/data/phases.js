export const PHASES = [
  {
    id: 'phase-1',
    number: '01',
    title: 'Fundamentos de Redes',
    level: 'Principiante',
    resourceLabel: 'Cisco Skills for All',
    objective:
      'Comprender cómo viajan los datos por internet, qué son las direcciones IP, los puertos, el DNS y cómo proteger tu propia red Wi-Fi doméstica.',
    ethicalNote:
      'Las prácticas de esta fase deben realizarse únicamente en tu propia red doméstica y sobre tu propio router.',
    labId: 'lab-1',
    quizId: 'quiz-1',
    tasks: [
      {
        id: 'p1-t1',
        title: 'Estudiar el modelo OSI y la arquitectura TCP/IP'
      },
      {
        id: 'p1-t2',
        title: 'Comprender direcciones IPv4, IPv6 y máscaras de subred básicas'
      },
      {
        id: 'p1-t3',
        title: 'Entender cómo funciona la resolución de nombres DNS'
      },
      {
        id: 'p1-t4',
        title: 'Diferenciar protocolos TCP vs. UDP y puertos comunes (80, 443, 22, 53)'
      },
      {
        id: 'p1-t5',
        title:
          'Revisión defensiva de tu router Wi-Fi doméstico: verificar cifrado WPA2/WPA3, desactivar WPS, cambiar clave de administración y revisar dispositivos conectados'
      }
    ],
    guideQuestions: [
      '¿Qué hace exactamente el servicio DNS cuando escribes una dirección web en tu navegador?',
      '¿Cuál es la diferencia principal entre TCP y UDP y en qué casos se usa cada uno?',
      '¿Qué ajustes de seguridad revisaste en tu router Wi-Fi y qué concepto aún debes repasar?'
    ]
  },
  {
    id: 'phase-2',
    number: '02',
    title: 'Sistemas Operativos y Linux',
    level: 'Principiante',
    resourceLabel: 'VirtualBox + Terminal Linux',
    objective:
      'Dominar la navegación en terminal Linux, gestión de archivos, permisos de usuarios y comandos esenciales de red.',
    ethicalNote:
      'Practica comandos de sistema y red dentro de tu propia máquina virtual en VirtualBox sin modificar sistemas de terceros.',
    labId: 'lab-2',
    quizId: 'quiz-2',
    tasks: [
      {
        id: 'p2-t1',
        title: 'Conocer la estructura de directorios en Linux (/, /home, /etc, /var)'
      },
      {
        id: 'p2-t2',
        title: 'Navegar y gestionar archivos desde terminal (ls, cd, cp, mv, rm, cat)'
      },
      {
        id: 'p2-t3',
        title: 'Administrar usuarios, grupos y permisos (chmod, chown, sudo)'
      },
      {
        id: 'p2-t4',
        title: 'Inspeccionar procesos y conectividad básica en terminal (ps, ip a, ss, ping)'
      }
    ],
    guideQuestions: [
      '¿Qué diferencia hay entre el usuario normal y el superusuario (root / sudo) en Linux?',
      '¿Cómo funcionan los permisos de lectura, escritura y ejecución (rwx) con chmod?',
      '¿Para qué sirven los comandos ip a y ss al revisar el estado de la red?'
    ]
  },
  {
    id: 'phase-3',
    number: '03',
    title: 'Fundamentos de Ciberseguridad',
    level: 'Principiante - Intermedio',
    resourceLabel: 'Google Cybersecurity Certificate',
    objective:
      'Asimilar los pilares de la seguridad de la información, amenazas frecuentes, ingeniería social y principios de criptografía.',
    ethicalNote:
      'El conocimiento sobre amenazas e ingeniería social tiene un fin estrictamente preventivo y defensivo.',
    labId: 'lab-3',
    quizId: 'quiz-3',
    tasks: [
      {
        id: 'p3-t1',
        title: 'Dominar la Tríada CIA (Confidencialidad, Integridad y Disponibilidad)'
      },
      {
        id: 'p3-t2',
        title: 'Identificar tipos de amenazas, malware común e ingeniería social (phishing)'
      },
      {
        id: 'p3-t3',
        title: 'Diferenciar entre función hash (ej. SHA-256) y cifrado simétrico/asimétrico'
      },
      {
        id: 'p3-t4',
        title: 'Aplicar buenas prácticas de contraseñas robustas y autenticación multifactor (MFA)'
      }
    ],
    guideQuestions: [
      '¿Cómo explicarías la Tríada CIA con un ejemplo cotidiano?',
      '¿Por qué un hash no se puede "descifrar" a diferencia del cifrado tradicional?',
      '¿Qué señales te permiten detectar un intento de phishing o ingeniería social?'
    ]
  },
  {
    id: 'phase-4',
    number: '04',
    title: 'Herramientas de Seguridad',
    level: 'Intermedio',
    resourceLabel: 'VirtualBox, Kali Linux, Wireshark, Nmap',
    objective:
      'Configurar un laboratorio aislado en red interna y aprender a observar tráfico con Wireshark y descubrir servicios con Nmap de forma segura.',
    ethicalNote:
      'Usa Nmap y Wireshark únicamente sobre tus propias máquinas virtuales en red interna aislada (Host-Only o NAT Network) o tu propio equipo. Nunca sobre redes ajenas.',
    labId: 'lab-4',
    quizId: 'quiz-4',
    tasks: [
      {
        id: 'p4-t1',
        title: 'Configurar una red interna aislada en VirtualBox (Host-Only o NAT Network)'
      },
      {
        id: 'p4-t2',
        title: 'Familiarizarse con el entorno de laboratorio en Kali Linux'
      },
      {
        id: 'p4-t3',
        title: 'Realizar descubrimiento básico de puertos en entorno autorizado con Nmap'
      },
      {
        id: 'p4-t4',
        title: 'Capturar, filtrar y leer paquetes de red en Wireshark'
      }
    ],
    guideQuestions: [
      '¿Por qué es importante usar una red Host-Only o NAT Network en VirtualBox para practicar?',
      '¿Qué información te entrega Nmap al escanear un equipo de tu laboratorio?',
      '¿Qué filtros básicos de Wireshark te ayudan a encontrar tráfico DNS o HTTP?'
    ]
  },
  {
    id: 'phase-5',
    number: '05',
    title: 'Laboratorios Prácticos Integradores',
    level: 'Intermedio',
    resourceLabel: 'TryHackMe + Wireshark',
    objective:
      'Integrar redes, Linux, análisis de paquetes y criterio defensivo resolviendo salas guiadas legales y documentando hallazgos.',
    ethicalNote:
      'Practica exclusivamente en plataformas diseñadas y autorizadas para entrenamiento como TryHackMe o con archivos PCAP de ejemplo.',
    labId: 'lab-5',
    quizId: 'quiz-5',
    tasks: [
      {
        id: 'p5-t1',
        title: 'Completar salas introductorias guiadas de redes y seguridad en TryHackMe'
      },
      {
        id: 'p5-t2',
        title: 'Analizar una captura PCAP de ejemplo para identificar protocolos y flujos'
      },
      {
        id: 'p5-t3',
        title: 'Detectar tráfico anómalo o conexiones sospechosas en el laboratorio'
      },
      {
        id: 'p5-t4',
        title: 'Redactar un mini-informe técnico claro con hallazgos y recomendaciones'
      }
    ],
    guideQuestions: [
      '¿Qué pasos seguiste para analizar una captura PCAP desde cero?',
      '¿Qué señales te indicaron que un flujo de tráfico era inusual o sospechoso?',
      '¿Cómo resumirías un hallazgo técnico para que alguien no técnico lo entienda?'
    ]
  }
];
