export const QUIZZES = {
  'quiz-1': {
    id: 'quiz-1',
    phaseId: 'phase-1',
    title: 'Evaluación — Fase 1: Fundamentos de Redes',
    passingScore: 4,
    questions: [
      {
        id: 'q1-1',
        prompt: '¿Cuál es la función principal del sistema DNS en una red?',
        options: [
          'Cifrar el tráfico Wi-Fi entre tu laptop y el router',
          'Traducir nombres de dominio legibles (como ejemplo.com) a direcciones IP',
          'Asignar contraseñas automáticas a los puertos USB',
          'Bloquear el acceso a todas las páginas HTTP'
        ],
        correctIndex: 1,
        explanation:
          'DNS (Domain Name System) actúa como una agenda telefónica de internet: traduce nombres fáciles de recordar a las direcciones IP que usan los equipos para conectarse.'
      },
      {
        id: 'q1-2',
        prompt: '¿Qué diferencia clave existe entre TCP y UDP?',
        options: [
          'TCP verifica la entrega y el orden de los paquetes; UDP prioriza velocidad sin confirmar entrega',
          'UDP solo funciona por cable Ethernet y TCP solo por Wi-Fi',
          'TCP usa puertos y UDP no utiliza puertos',
          'UDP es más seguro porque cifra todos los datos automáticamente'
        ],
        correctIndex: 0,
        explanation:
          'TCP es orientado a conexión y garantiza que los datos lleguen completos y en orden (ideal para web o archivos). UDP envía datagramas sin esperar confirmación (ideal para streaming, voz o DNS).'
      },
      {
        id: 'q1-3',
        prompt: '¿A qué servicio corresponde normalmente el puerto estándar 443?',
        options: ['SSH', 'DNS', 'HTTPS (web cifrada)', 'FTP'],
        correctIndex: 2,
        explanation:
          'El puerto 443 se utiliza para HTTPS (tráfico web cifrado con TLS), mientras que el 80 corresponde a HTTP sin cifrar, el 22 a SSH y el 53 a DNS.'
      },
      {
        id: 'q1-4',
        prompt: 'Al revisar de forma defensiva tu router Wi-Fi doméstico, ¿qué configuración es la más recomendable?',
        options: [
          'Usar cifrado WEP y dejar WPS activado para mayor comodidad',
          'Usar WPA2-AES o WPA3, desactivar WPS y cambiar la clave de administración por defecto',
          'Dejar la red abierta y ocultar el nombre de la red (SSID)',
          'Usar la misma contraseña del Wi-Fi en todas tus cuentas personales'
        ],
        correctIndex: 1,
        explanation:
          'WEP es obsoleto y WPS tiene debilidades conocidas frente a ataques al PIN. Lo recomendado es WPA2-AES o WPA3, WPS desactivado y una contraseña única para administrar el router.'
      },
      {
        id: 'q1-5',
        prompt: '¿Qué representa una dirección IP dentro de una red?',
        options: [
          'La marca física del fabricante del procesador',
          'Un identificador lógico que permite localizar y enrutar paquetes hacia un dispositivo',
          'La velocidad máxima de descarga contratada con el proveedor',
          'El número de serie del cable de red'
        ],
        correctIndex: 1,
        explanation:
          'La dirección IP identifica de forma lógica a una interfaz de red para que los routers sepan exactamente a dónde entregar los paquetes.'
      }
    ]
  },
  'quiz-2': {
    id: 'quiz-2',
    phaseId: 'phase-2',
    title: 'Evaluación — Fase 2: Sistemas Operativos y Linux',
    passingScore: 4,
    questions: [
      {
        id: 'q2-1',
        prompt: '¿En qué directorio de Linux suelen almacenarse los archivos de configuración del sistema?',
        options: ['/home', '/etc', '/tmp', '/bin'],
        correctIndex: 1,
        explanation:
          '/etc contiene los archivos de configuración del sistema y de los servicios instalados, mientras /home guarda las carpetas personales de los usuarios.'
      },
      {
        id: 'q2-2',
        prompt: '¿Qué hace el comando chmod 700 archivo.sh en Linux?',
        options: [
          'Borra el archivo después de 700 segundos',
          'Da permisos totales (lectura, escritura, ejecución) solo al propietario y ninguno al grupo ni a otros',
          'Cambia el propietario del archivo al usuario 700',
          'Comprime el archivo en formato .tar'
        ],
        correctIndex: 1,
        explanation:
          'En notación octal, 7 significa rwx (4+2+1) para el dueño, y 0 significa sin permisos para el grupo y para el resto de usuarios.'
      },
      {
        id: 'q2-3',
        prompt: '¿Para qué sirve el comando sudo al inicio de una instrucción?',
        options: [
          'Para apagar la máquina virtual de forma segura',
          'Para ejecutar un comando temporalmente con privilegios de administrador (root)',
          'Para buscar archivos duplicados en el disco',
          'Para abrir el navegador web desde la terminal'
        ],
        correctIndex: 1,
        explanation:
          'sudo permite que un usuario autorizado ejecute tareas administrativas puntuales sin necesidad de trabajar todo el tiempo conectado como root.'
      },
      {
        id: 'q2-4',
        prompt: '¿Qué comando moderno muestra las interfaces de red y sus direcciones IP en Linux?',
        options: ['ls -la', 'ip a', 'mkdir', 'cat /etc/passwd'],
        correctIndex: 1,
        explanation:
          'ip a (abreviatura de ip addr) muestra las interfaces de red activas e inactivas junto con sus direcciones IPv4 e IPv6 asignadas.'
      },
      {
        id: 'q2-5',
        prompt: 'Si quieres ver qué puertos están abiertos o en escucha localmente en Linux, ¿qué comando utilizas?',
        options: ['ss -tuln', 'touch', 'chmod +x', 'pwd'],
        correctIndex: 0,
        explanation:
          'ss -tuln lista sockets TCP y UDP en estado de escucha (listening) mostrando los números de puerto sin resolver nombres.'
      }
    ]
  },
  'quiz-3': {
    id: 'quiz-3',
    phaseId: 'phase-3',
    title: 'Evaluación — Fase 3: Fundamentos de Ciberseguridad',
    passingScore: 4,
    questions: [
      {
        id: 'q3-1',
        prompt: '¿Qué significan las siglas CIA en la tríada fundamental de la ciberseguridad?',
        options: [
          'Control, Internet y Auditoría',
          'Confidencialidad, Integridad y Disponibilidad',
          'Cifrado, Identidad y Antivirus',
          'Conexión, Inspección y Acceso'
        ],
        correctIndex: 1,
        explanation:
          'La Tríada CIA representa los tres pilares de la seguridad: Confidencialidad (solo accede quien tiene permiso), Integridad (los datos no se alteran sin control) y Disponibilidad (el servicio funciona cuando se necesita).'
      },
      {
        id: 'q3-2',
        prompt: '¿Cuál es la característica principal de una función hash como SHA-256?',
        options: [
          'Es reversible si conoces la contraseña del usuario',
          'Es unidireccional y sirve para verificar integridad comparando huellas digitales',
          'Solo funciona con archivos de texto menores a 1 KB',
          'Acelera la conexión Wi-Fi del router'
        ],
        correctIndex: 1,
        explanation:
          'Un hash genera una huella de longitud fija a partir de los datos. No está pensado para revertirse, sino para comprobar que un archivo o mensaje no fue modificado.'
      },
      {
        id: 'q3-3',
        prompt: 'Un correo urgente que finge ser de tu banco y pide hacer clic en un enlace para "evitar el bloqueo de tu cuenta" es un ejemplo de:',
        options: ['Cifrado asimétrico', 'Phishing (ingeniería social)', 'Actualización de firmware', 'Segmentación de red'],
        correctIndex: 1,
        explanation:
          'El phishing usa urgencia, miedo o suplantación de identidad para engañar a la persona y lograr que entregue credenciales o ejecute acciones inseguras.'
      },
      {
        id: 'q3-4',
        prompt: '¿Por qué es importante activar la autenticación multifactor (MFA)?',
        options: [
          'Porque elimina la necesidad de usar contraseñas largas',
          'Porque añade una segunda capa de verificación aunque alguien descubra tu contraseña',
          'Porque oculta tu dirección IP pública en internet',
          'Porque repara archivos corruptos automáticamente'
        ],
        correctIndex: 1,
        explanation:
          'Con MFA, un atacante que obtenga tu contraseña sigue necesitando el segundo factor (código temporal, llave física o biometría) para acceder.'
      },
      {
        id: 'q3-5',
        prompt: '¿Qué tipo de malware cifra los archivos de un equipo y exige un pago para recuperarlos?',
        options: ['Ransomware', 'Firewall', 'VPN', 'DNS'],
        correctIndex: 0,
        explanation:
          'El ransomware secuestra la disponibilidad e integridad de la información mediante cifrado y solicita un rescate económico.'
      }
    ]
  },
  'quiz-4': {
    id: 'quiz-4',
    phaseId: 'phase-4',
    title: 'Evaluación — Fase 4: Herramientas de Seguridad',
    passingScore: 4,
    questions: [
      {
        id: 'q4-1',
        prompt: '¿Qué modo de red en VirtualBox permite comunicar máquinas virtuales entre sí de forma aislada sin exponerse a redes externas?',
        options: [
          'Adaptador puente conectado a un Wi-Fi público',
          'Red interna / Host-Only o NAT Network aislada',
          'Compartir carpeta pública en internet',
          'Desactivar la tarjeta de red del anfitrión'
        ],
        correctIndex: 1,
        explanation:
          'Configurar VirtualBox en Host-Only, Red Interna o NAT Network aislada crea un laboratorio contenido donde puedes probar herramientas sin tocar equipos externos.'
      },
      {
        id: 'q4-2',
        prompt: '¿Para qué se utiliza principalmente Wireshark?',
        options: [
          'Para crear máquinas virtuales en Windows',
          'Para capturar e inspeccionar paquetes de red y protocolos en detalle',
          'Para generar contraseñas en un gestor',
          'Para formatear discos duros'
        ],
        correctIndex: 1,
        explanation:
          'Wireshark es un analizador de protocolos de red que permite ver paquete por paquete qué ocurre en una interfaz o archivo PCAP.'
      },
      {
        id: 'q4-3',
        prompt: '¿Cuál es la regla ética obligatoria antes de usar Nmap sobre una dirección IP?',
        options: [
          'Hacerlo solo de noche para no molestar',
          'Contar con autorización explícita o hacerlo exclusivamente en tu propio laboratorio aislado',
          'Usar siempre el puerto 80',
          'Desinstalar el antivirus primero'
        ],
        correctIndex: 1,
        explanation:
          'Escanear redes o servidores sin permiso es una actividad no autorizada. Nmap solo debe usarse en tus propios equipos, máquinas virtuales o entornos autorizados.'
      },
      {
        id: 'q4-4',
        prompt: 'En Wireshark, ¿qué ocurre cuando observas tráfico HTTP normal frente a tráfico HTTPS?',
        options: [
          'En HTTP el contenido viaja en texto legible; en HTTPS la carga útil viaja cifrada mediante TLS',
          'HTTPS no utiliza TCP ni puertos',
          'HTTP es más lento porque cifra cada letra',
          'No existe diferencia visible en la captura'
        ],
        correctIndex: 0,
        explanation:
          'Capturar tu propio tráfico HTTP y HTTPS en Wireshark demuestra de forma visual por qué el cifrado en tránsito es indispensable.'
      },
      {
        id: 'q4-5',
        prompt: '¿Qué es Kali Linux dentro de nuestra ruta de aprendizaje?',
        options: [
          'Un antivirus comercial para teléfonos',
          'Una distribución Linux pensada para aprendizaje de auditoría y pruebas en laboratorio',
          'Un navegador web creado por Google',
          'Un tipo de cable de fibra óptica'
        ],
        correctIndex: 1,
        explanation:
          'Kali Linux incluye herramientas de análisis y auditoría preinstaladas, por lo que resulta muy práctico usarlo dentro de una máquina virtual aislada.'
      }
    ]
  },
  'quiz-5': {
    id: 'quiz-5',
    phaseId: 'phase-5',
    title: 'Evaluación — Fase 5: Laboratorios Prácticos Integradores',
    passingScore: 4,
    questions: [
      {
        id: 'q5-1',
        prompt: '¿Por qué TryHackMe es adecuado para practicar de forma legal desde cero?',
        options: [
          'Porque permite atacar cualquier sitio web real de internet',
          'Porque ofrece máquinas virtuales y retos autorizados en un entorno controlado',
          'Porque reemplaza la necesidad de aprender cómo funciona DNS',
          'Porque funciona únicamente sin conexión a internet'
        ],
        correctIndex: 1,
        explanation:
          'TryHackMe provee salas y máquinas diseñadas específicamente para entrenar de manera legal, guiada y segura.'
      },
      {
        id: 'q5-2',
        prompt: '¿Qué es un archivo con extensión .pcap?',
        options: [
          'Una imagen ISO para instalar Windows',
          'Una captura de paquetes de red guardada para analizarse en herramientas como Wireshark',
          'Un archivo de texto plano para configurar el router',
          'Un certificado digital de navegador'
        ],
        correctIndex: 1,
        explanation:
          'Los archivos PCAP (Packet Capture) almacenan tráfico de red capturado para analizar incidentes, protocolos o anomalías sin conexión activa.'
      },
      {
        id: 'q5-3',
        prompt: 'Al analizar una captura PCAP buscando anomalías, ¿cuál sería una señal sospechosa digna de revisar?',
        options: [
          'Una consulta DNS normal hacia un dominio conocido',
          'Múltiples intentos repetidos de conexión hacia muchos puertos distintos en segundos desde un mismo origen',
          'Un paquete ARP habitual en la red local',
          'Una sesión HTTPS normal hacia el sitio oficial del curso'
        ],
        correctIndex: 1,
        explanation:
          'Ráfagas rápidas hacia múltiples puertos o destinos inusuales suelen indicar un escaneo o comportamiento anómalo que conviene documentar.'
      },
      {
        id: 'q5-4',
        prompt: '¿Qué debe incluir un buen mini-informe técnico de hallazgos?',
        options: [
          'Solo capturas de pantalla sin texto explicativo',
          'Qué se observó, evidencia concreta, impacto potencial y recomendación defensiva clara',
          'Únicamente el nombre del sistema operativo usado',
          'Un listado de herramientas sin explicar qué se encontró'
        ],
        correctIndex: 1,
        explanation:
          'Un informe útil conecta la evidencia técnica con su impacto y propone una medida concreta para corregir o mitigar el problema.'
      },
      {
        id: 'q5-5',
        prompt: 'Si necesitas usar TryHackMe y no dominas el inglés, ¿qué práctica sencilla te ayuda sin frenar tu avance?',
        options: [
          'Saltarte todas las instrucciones y adivinar comandos',
          'Activar el traductor integrado del navegador (Chrome/Edge) sobre la página de la sala',
          'Desactivar las actualizaciones del sistema',
          'Cambiar el puerto del router'
        ],
        correctIndex: 1,
        explanation:
          'El traductor integrado del navegador permite leer las explicaciones en español mientras mantienes intactos los comandos técnicos.'
      }
    ]
  }
};
