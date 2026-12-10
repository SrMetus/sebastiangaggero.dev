import type { Locale } from './routes';

const en = {
  backLabel: '← Back to work',
  lead: 'IRC notifications need to be useful without interrupting the client or overwhelming the user.',
  introduction:
    'Surtr Alert v3.0.1 is an open-source Python plugin for WeeChat on Linux, distributed as a single script under the MIT license. It connects IRC activity to local notifications and optional audio without third-party Python runtime dependencies.',
  repositoryLabel: 'View repository →',
  releaseLabel: 'Read v3.0.1 release notes →',
  upstreamLabel: 'View WeeChat contribution →',
  diagnostics: {
    beforeCode: 'The diagnostic command',
    afterCode:
      'reports platform and runtime versions, delivery tools, service evidence, audio and focus capability using bounded asynchronous probes. Finding an executable or display variable does not prove successful notification or audio delivery.',
  },
  trace: {
    label: 'SYSTEM TRACE',
    title: 'From IRC activity to a local alert',
    stages: [
      {
        label: 'EVENTS',
        description: 'Native WeeChat hooks → IRCv3 event parsing',
      },
      {
        label: 'PRESENCE',
        description: 'Per-server MONITOR / ISON state → silent initial synchronization',
      },
      {
        label: 'CONTROLS',
        description:
          'Channel and nickname filters, cooldowns, Do Not Disturb, privacy and X11 focus',
      },
      {
        label: 'DELIVERY',
        description: 'Asynchronous notifications and optional audio → delivery fallbacks',
      },
    ],
    caption:
      'Conceptual responsibilities, not a strict execution sequence. Message events and presence updates are distinct inputs; initial presence synchronization does not generate an alert.',
  },
  sections: [
    {
      id: 'problem',
      label: 'PROBLEM',
      title: 'Notice relevant activity without adding noise',
      paragraphs: [
        'Mentions and private messages are easy to miss while working outside WeeChat. Reporting every event creates a different problem: repeated alerts, interruptions while already reading the client, and message content exposed on the desktop.',
        'Friend presence adds another constraint. A nickname can be online on one IRC server and offline on another. Initial synchronization must establish that state without announcing existing connections as new arrivals.',
      ],
    },
    {
      id: 'solution',
      label: 'SOLUTION',
      title: 'Local alerts with explicit controls',
      paragraphs: [
        'Surtr Alert handles channel mentions, private messages, IRC notices and configured friend presence changes. Native WeeChat settings control delivery, channel and nickname filters, optional sounds, Do Not Disturb and privacy.',
        'Notifications and audio run asynchronously through WeeChat process hooks. Delivery supports notify-send and fallback methods using the terminal, Zenity or a local log, so a desktop notification failure has an alternative path.',
      ],
    },
    {
      id: 'architecture',
      label: 'ARCHITECTURE',
      title: 'Native hooks, server state and asynchronous delivery',
      paragraphs: [
        'The event-driven design uses native WeeChat hooks and IRCv3 event parsing to interpret incoming activity. Notification controls decide whether an event should produce an alert; process hooks handle external notification and audio tools without blocking the client.',
        'Presence state is maintained per server using MONITOR and ISON. Automatic mode uses advertised MONITOR support with ISON fallback; ISON snapshots also reconcile presence. The initial observation is silent, and subsequent online or offline transitions can trigger alerts.',
        'Friend tracking follows nicknames rather than accounts. It does not require a shared channel, and channel JOIN/PART events are not treated as friend presence.',
      ],
    },
    {
      id: 'decisions',
      label: 'ENGINEERING DECISIONS',
      title: 'Keep deployment small and interruption rules explicit',
      paragraphs: [
        'A single Python script keeps installation within WeeChat’s scripting model. No third-party Python runtime packages are needed, while desktop delivery, audio and X11 focus detection still depend on optional system tools and a working session.',
        'Cooldowns are scoped by server, sender and event type to limit repeated notifications. Do Not Disturb suppresses delivery and sound while presence tracking continues. Privacy hides message bodies across delivery methods, retaining sender and context; it does not redact existing logs or notifications.',
        'X11 focus detection compares the active window title to avoid alerts while the user is already reading WeeChat. This is a heuristic: remote terminals and multiplexers can make title matching unreliable. Failed or unsupported focus checks allow notifications.',
      ],
    },
    {
      id: 'testing',
      label: 'TESTING & RELIABILITY',
      title: 'Separate automated behavior from desktop integration',
      paragraphs: [
        'Version 3.0.1 has 350 automated tests, with GitHub Actions CI across Python 3.9–3.14. This is a test count, not a code coverage percentage. Tests mock WeeChat and process hooks, so they do not establish that a desktop notification service or audio device works.',
        'Real integration has been verified with WeeChat 4.10.5 on CachyOS, XFCE and X11. This provides concrete environment evidence without implying testing on every Linux distribution.',
      ],
    },
    {
      id: 'results',
      label: 'RESULTS & LIMITATIONS',
      title: 'A released plugin with a defined compatibility boundary',
      paragraphs: [
        'Surtr Alert v3.0.1 brings configurable notifications, per-server presence tracking and diagnostics into one MIT-licensed WeeChat script. The release and repository provide public implementation and testing evidence.',
        'Wayland integration remains unverified, and native Wayland focus suppression is unsupported. Other Linux distributions still need integration testing. Presence updates can be delayed by polling or server throttling; desktop services control notification rendering and expiration, and sound requires working audio.',
        'The contribution to the upstream WeeChat scripts repository, pull request #620, is pending review. Submission is not acceptance into the official script collection.',
      ],
    },
  ],
};

type SurtrAlertContent = typeof en;

export const surtrAlert = {
  en,
  es: {
    backLabel: '← Volver a proyectos',
    lead: 'Las notificaciones de IRC deben ser útiles sin interrumpir el cliente ni saturar al usuario.',
    introduction:
      'Surtr Alert v3.0.1 es un plugin de Python de código abierto para WeeChat en Linux, distribuido como un único script bajo licencia MIT. Conecta la actividad de IRC con notificaciones locales y audio opcional, sin dependencias de Python de terceros en tiempo de ejecución.',
    repositoryLabel: 'Ver repositorio →',
    releaseLabel: 'Leer notas de la versión v3.0.1 →',
    upstreamLabel: 'Ver contribución a WeeChat →',
    diagnostics: {
      beforeCode: 'El comando de diagnóstico',
      afterCode:
        'informa sobre la plataforma y las versiones, herramientas de entrega, indicios de servicios, audio y capacidad de detección de foco mediante comprobaciones asíncronas acotadas. Encontrar un ejecutable o una variable de pantalla no demuestra que las notificaciones o el audio se entreguen correctamente.',
    },
    trace: {
      label: 'RECORRIDO DEL SISTEMA',
      title: 'De la actividad en IRC a una alerta local',
      stages: [
        {
          label: 'EVENTOS',
          description: 'Hooks nativos de WeeChat → análisis de eventos IRCv3',
        },
        {
          label: 'PRESENCIA',
          description: 'Estado MONITOR / ISON por servidor → sincronización inicial silenciosa',
        },
        {
          label: 'CONTROLES',
          description:
            'Filtros de canales y nicks, intervalos de espera, No molestar, privacidad y foco en X11',
        },
        {
          label: 'ENTREGA',
          description: 'Notificaciones asíncronas y audio opcional → alternativas de entrega',
        },
      ],
      caption:
        'Responsabilidades conceptuales, no una secuencia estricta de ejecución. Los mensajes y los cambios de presencia son entradas distintas; la sincronización inicial de presencia no genera una alerta.',
    },
    sections: [
      {
        id: 'problem',
        label: 'PROBLEMA',
        title: 'Detectar actividad relevante sin añadir ruido',
        paragraphs: [
          'Es fácil pasar por alto menciones y mensajes privados al trabajar fuera de WeeChat. Avisar de cada evento crea otro problema: alertas repetidas, interrupciones mientras ya se está leyendo el cliente y contenido de mensajes expuesto en el escritorio.',
          'La presencia de amigos añade otra condición. Un nick puede estar conectado a un servidor IRC y desconectado de otro. La sincronización inicial debe establecer ese estado sin anunciar conexiones existentes como nuevas llegadas.',
        ],
      },
      {
        id: 'solution',
        label: 'SOLUCIÓN',
        title: 'Alertas locales con controles explícitos',
        paragraphs: [
          'Surtr Alert gestiona menciones en canales, mensajes privados, avisos de IRC y cambios de presencia de amigos configurados. Los ajustes nativos de WeeChat controlan la entrega, los filtros de canales y nicks, los sonidos opcionales, el modo No molestar y la privacidad.',
          'Las notificaciones y el audio se ejecutan de forma asíncrona mediante hooks de procesos de WeeChat. La entrega admite notify-send y métodos alternativos mediante el terminal, Zenity o un registro local, de modo que un fallo de notificación de escritorio dispone de otra vía.',
        ],
      },
      {
        id: 'architecture',
        label: 'ARQUITECTURA',
        title: 'Hooks nativos, estado por servidor y entrega asíncrona',
        paragraphs: [
          'El diseño orientado a eventos usa hooks nativos de WeeChat y análisis de eventos IRCv3 para interpretar la actividad entrante. Los controles de notificación deciden si un evento debe generar una alerta; los hooks de procesos gestionan las herramientas externas de notificación y audio sin bloquear el cliente.',
          'El estado de presencia se mantiene por servidor mediante MONITOR e ISON. El modo automático usa MONITOR cuando el servidor anuncia su soporte, con ISON como alternativa; las consultas de ISON también reconcilian la presencia. La primera observación es silenciosa y las transiciones posteriores de conexión o desconexión pueden generar alertas.',
          'El seguimiento de amigos se basa en nicks, no en cuentas. No requiere compartir un canal, y los eventos JOIN/PART de canales no se consideran cambios de presencia de amigos.',
        ],
      },
      {
        id: 'decisions',
        label: 'DECISIONES TÉCNICAS',
        title: 'Instalación sencilla y reglas de interrupción explícitas',
        paragraphs: [
          'Un único script de Python mantiene la instalación dentro del modelo de scripts de WeeChat. No requiere paquetes de Python de terceros en tiempo de ejecución, aunque las notificaciones de escritorio, el audio y la detección de foco en X11 dependen de herramientas opcionales del sistema y de una sesión funcional.',
          'Los intervalos de espera se aplican por servidor, remitente y tipo de evento para limitar notificaciones repetidas. El modo No molestar suprime la entrega y el sonido mientras continúa el seguimiento de presencia. La privacidad oculta el cuerpo de los mensajes en todos los métodos de entrega, conservando remitente y contexto; no modifica registros ni notificaciones anteriores.',
          'La detección de foco en X11 compara el título de la ventana activa para evitar alertas mientras el usuario ya está leyendo WeeChat. Es una heurística: los terminales remotos y multiplexores pueden volver poco fiable la coincidencia de títulos. Las comprobaciones fallidas o no compatibles permiten las notificaciones.',
        ],
      },
      {
        id: 'testing',
        label: 'PRUEBAS Y FIABILIDAD',
        title: 'Separar el comportamiento automatizado de la integración real',
        paragraphs: [
          'La versión 3.0.1 cuenta con 350 pruebas automatizadas y CI en GitHub Actions para Python 3.9–3.14. Es una cantidad de pruebas, no un porcentaje de cobertura de código. Las pruebas simulan WeeChat y los hooks de procesos, por lo que no demuestran que un servicio de notificaciones o un dispositivo de audio funcione.',
          'La integración real se ha verificado con WeeChat 4.10.5 en CachyOS, XFCE y X11. Esto aporta evidencia de un entorno concreto sin implicar pruebas en todas las distribuciones de Linux.',
        ],
      },
      {
        id: 'results',
        label: 'RESULTADOS Y LIMITACIONES',
        title: 'Un plugin publicado con límites de compatibilidad definidos',
        paragraphs: [
          'Surtr Alert v3.0.1 reúne notificaciones configurables, seguimiento de presencia por servidor y diagnósticos en un único script de WeeChat con licencia MIT. La versión publicada y el repositorio aportan evidencia pública de la implementación y las pruebas.',
          'La integración con Wayland sigue sin verificarse y la supresión por foco en Wayland nativo no está soportada. Otras distribuciones de Linux todavía requieren pruebas de integración. Las actualizaciones de presencia pueden retrasarse por el sondeo o los límites del servidor; los servicios de escritorio controlan la presentación y duración de las notificaciones, y el sonido requiere audio funcional.',
          'La contribución al repositorio de scripts de WeeChat, pull request #620, está pendiente de revisión. Su envío no implica aceptación en la colección oficial de scripts.',
        ],
      },
    ],
  },
} satisfies Record<Locale, SurtrAlertContent>;
