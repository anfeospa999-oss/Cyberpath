export const RESOURCE_CATEGORIES = [
  'Todos',
  'Cursos',
  'Sistemas y Virtualización',
  'Análisis y Red',
  'Práctica'
];

export const RESOURCES = [
  {
    id: 'res-cisco',
    title: 'Cisco Skills for All',
    category: 'Cursos',
    cost: 'Gratis',
    language: 'Español disponible',
    phases: ['Fase 1', 'Fase 2', 'Fase 3'],
    description:
      'Plataforma oficial gratuita con los cursos Conceptos básicos de redes e Introducción a la ciberseguridad en español.',
    url: 'https://skillsforall.com/',
    tip: null
  },
  {
    id: 'res-google',
    title: 'Google Cybersecurity Certificate (Coursera)',
    category: 'Cursos',
    cost: 'Auditoría gratis / Certificado pago',
    language: 'Subtítulos y material en ES',
    phases: ['Fase 3'],
    description:
      'Formación estructurada orientada a analista junior en seguridad, cubriendo tríada CIA, Linux, SQL, detección y Python.',
    url: 'https://www.coursera.org/professional-certificates/google-cybersecurity',
    tip: 'Puedes usar la opción "Auditar curso" para ver las clases sin costo o solicitar ayuda económica en Coursera.'
  },
  {
    id: 'res-virtualbox',
    title: 'VirtualBox',
    category: 'Sistemas y Virtualización',
    cost: 'Gratis / Open Source',
    language: 'Español disponible',
    phases: ['Fase 2', 'Fase 4'],
    description:
      'Software de virtualización para crear máquinas virtuales aisladas (Host-Only o NAT Network) sin arriesgar tu sistema principal.',
    url: 'https://www.virtualbox.org/',
    tip: null
  },
  {
    id: 'res-kali',
    title: 'Kali Linux',
    category: 'Sistemas y Virtualización',
    cost: 'Gratis',
    language: 'Multilenguaje',
    phases: ['Fase 4'],
    description:
      'Distribución Linux orientada a auditoría, análisis y aprendizaje en entornos de laboratorio aislados.',
    url: 'https://www.kali.org/',
    tip: 'Úsalo preferiblemente dentro de VirtualBox con imágenes preconstruidas para ahorrar tiempo de instalación.'
  },
  {
    id: 'res-nmap',
    title: 'Nmap',
    category: 'Análisis y Red',
    cost: 'Gratis',
    language: 'CLI',
    phases: ['Fase 4'],
    description:
      'Herramienta estándar para descubrimiento de hosts y puertos abiertos exclusivamente en redes propias o autorizadas.',
    url: 'https://nmap.org/',
    tip: null
  },
  {
    id: 'res-wireshark',
    title: 'Wireshark',
    category: 'Análisis y Red',
    cost: 'Gratis',
    language: 'Interfaz en español',
    phases: ['Fase 4', 'Fase 5'],
    description:
      'Analizador de protocolos que permite inspeccionar tráfico de red en vivo y estudiar archivos PCAP de ejemplo.',
    url: 'https://www.wireshark.org/',
    tip: null
  },
  {
    id: 'res-tryhackme',
    title: 'TryHackMe',
    category: 'Práctica',
    cost: 'Freemium (salas iniciales gratis)',
    language: 'Inglés con guías visuales',
    phases: ['Fase 5'],
    description:
      'Plataforma legal de laboratorios guiados en navegador para practicar redes, Linux y ciberseguridad desde cero.',
    url: 'https://tryhackme.com/',
    tip: 'Tip de idioma: ábrela en Chrome o Edge y activa el traductor integrado del navegador al español para seguir cada sala sin dificultad.'
  }
];
