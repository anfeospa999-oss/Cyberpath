export const LAB_COMMANDS = {
  'lab-1': [
    {
      id: 'cmd-1-1',
      label: 'Ver IPv4 local y puerta de enlace (Windows)',
      command: 'ipconfig'
    },
    {
      id: 'cmd-1-2',
      label: 'Consultar resolución DNS de un dominio',
      command: 'nslookup cisco.com'
    }
  ],
  'lab-2': [
    {
      id: 'cmd-2-1',
      label: 'Crear carpeta de práctica y entrar en ella',
      command: 'mkdir ~/lab_permisos && cd ~/lab_permisos'
    },
    {
      id: 'cmd-2-2',
      label: 'Crear archivo y ajustar permisos restrictivos',
      command: 'touch nota.txt && chmod 600 nota.txt && ls -l nota.txt'
    },
    {
      id: 'cmd-2-3',
      label: 'Inspeccionar interfaces IP y puertos en escucha',
      command: 'ip a && ss -tuln'
    }
  ],
  'lab-3': [
    {
      id: 'cmd-3-1',
      label: 'Crear archivo de prueba en Linux o macOS',
      command: 'echo "Prueba de integridad CyberPath" > documento.txt && sha256sum documento.txt'
    },
    {
      id: 'cmd-3-2',
      label: 'Calcular huella SHA-256 en Windows PowerShell',
      command: 'Get-FileHash documento.txt -Algorithm SHA256'
    }
  ],
  'lab-4': [
    {
      id: 'cmd-4-1',
      label: 'Filtro de visualización Wireshark para consultas DNS',
      command: 'dns'
    },
    {
      id: 'cmd-4-2',
      label: 'Filtro de visualización Wireshark para tráfico cifrado HTTPS',
      command: 'tls'
    }
  ],
  'lab-5': [
    {
      id: 'cmd-5-1',
      label: 'Verificar interfaz de red de tu máquina virtual',
      command: 'ip a'
    },
    {
      id: 'cmd-5-2',
      label: 'Comprobar resolución DNS hacia plataforma de práctica',
      command: 'nslookup tryhackme.com'
    }
  ]
};
