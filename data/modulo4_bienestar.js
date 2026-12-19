window.TO_OVA_MODULES = window.TO_OVA_MODULES || [];
window.TO_OVA_MODULES.push({
  id: 'm4-bienestar',
  order: 4,
  code: 'Módulo 4',
  title: 'Bienestar Institucional, Permanencia y Sistema de Alertas Tempranas (SAT-V)',
  shortTitle: 'Bienestar y SAT',
  badgeId: 'medalla-bienestar',
  duration: '50 min',
  icon: 'fa-heart-pulse',
  accentColor: '#008C44',
  coverImage: 'assets/illustrations/m4_bienestar.jpg',
  heroSubtitle: 'Conoce las rutas de bienestar y permanencia, las 24 estrategias TO y el funcionamiento real del sistema multiagente SAT-V 2026 conectado a Moodle.',
  sources: [
    'Decreto 1330 de 2019 (Art. 2.5.3.2.3.4)',
    'Acuerdo 01 de 2025 CESU (Factor 9)',
    'Lineamientos Modelo de Bienestar (.docx)',
    'Matriz Científica de Deserción Virtual 2026',
    'Programa de Prevención de la Deserción TO (24 estrategias)',
    'MEMORIA_PROYECTO_SAT_V.md y agents.py'
  ],
  aiLessonsLinked: ['04-tool-use', '13-agent-memory'],
  apertura: {
    storyTitle: 'Cuando una nota de 3.4 esconde una despedida silenciosa',
    storyText: 'Abres el seguimiento de tu aula en Moodle. Un estudiante de pregrado sacó 3.4 en el primer parcial, así que a primera vista parece "ir bien". Pero el registro muestra siete días sin entrar y dos descargas rápidas en menos de un minuto justo antes de desconectarse. No es pereza: a veces hay un turno laboral nuevo, una caída de internet o una situación familiar difícil. Ahí es donde el Sistema Automático de Alertas Tempranas (SAT-V 2026) y tu llamada cercana cambian una deserción por una historia de permanencia.',
    reflectionPrompt: '¿Cuándo fue la última vez que escribiste un mensaje corto y humano a un estudiante que dejó de participar antes de que llegara el cierre del corte?',
    objectives: [
      'Comprender el enfoque preventivo, formativo y participativo del bienestar universitario bajo el Decreto 1330 (Art. 2.5.3.2.3.4) y el Acuerdo 01 de 2025 (Factor 9).',
      'Reconocer las 6 dimensiones y las 24 estrategias del Programa de Prevención de la Deserción TO, además del canal PQRSF.',
      'Interpretar con rigor la matriz de semaforización del SAT-V 2026: cruce Left Join, exclusión de notas futuras, inclusión de ceros reales (0.0), umbrales 3.0/3.5 y Veto Aprobatorio.',
      'Articular el trabajo del enjambre multiagente FIPA-ACL con la empatía e intervención oportuna de docentes y Consejería Académica.'
    ],
    keyTakeaway: 'Los datos no reemplazan el abrazo ni la escucha: señalan a quién vale la pena llamar hoy mismo.'
  },
  marco: {
    intro: 'Este módulo integra la normativa de bienestar (Decreto 1330 y Acuerdo 01 de 2025), la Matriz Científica Virtual 2026 y la ingeniería real del proyecto SAT-V de la Tecnológica del Oriente.',
    cards: [
      {
        icon: 'fa-shield-heart',
        title: 'Bienestar Preventivo',
        tag: 'Dec. 1330 · Art. 2.5.3.2.3.4',
        text: 'Exige políticas y programas para toda la comunidad (estudiantes, docentes, administrativos, egresados y familias). Su enfoque es preventivo, formativo y participativo, no solo reactivo.',
        sourceRef: 'Lineamientos Modelo de Bienestar (.docx), p. 1'
      },
      {
        icon: 'fa-chart-line',
        title: 'Factor 9: Impacto e Inclusión',
        tag: 'Acuerdo 01/2025 CESU',
        text: 'El nuevo modelo de acreditación evalúa el impacto real del bienestar en la inclusión, la permanencia y la graduación oportuna, articulado con el diagnóstico de caracterización inicial (ECI).',
        sourceRef: 'MEMORIA_PROYECTO_SAT_V.md, sec. 7'
      },
      {
        icon: 'fa-comments',
        title: 'Canal PQRSF y Apoyo Integral',
        tag: 'PEI · 4.2.3 y 4.2.6',
        text: 'Bienestar gestiona peticiones, quejas, reclamos, solicitudes y felicitaciones (PQRSF), además de psicología, consejería, monitores tutores, talleres de habilidades y estilos de vida saludables.',
        sourceRef: 'Proyecto Educativo Institucional, pp. 45–46'
      },
      {
        icon: 'fa-database',
        title: 'Cruce Exacto (Left Join) SAT-V',
        tag: 'Integridad de cohorte',
        text: 'La sábana oficial de notas define el universo exacto de matriculados. Un Left Join filtra cuentas de docentes o administradores y detecta a quienes nunca entraron (0 clics, 999 días inactivos → Rojo).',
        sourceRef: 'MEMORIA_PROYECTO_SAT_V.md, sec. 2 y 11'
      },
      {
        icon: 'fa-scale-unbalanced',
        title: 'Umbral Asimétrico y Ceros Reales',
        tag: 'EvaluatorAgent',
        text: 'Pregrado aprueba desde 3.0; posgrado desde 3.5. El agente incluye los ceros (0.0) de actividades reprobadas, pero excluye celdas vacías ("-") de semanas futuras para no distorsionar el promedio.',
        sourceRef: 'sat-moodle-service/agents.py, líneas 68–145'
      },
      {
        icon: 'fa-lock',
        title: 'Privacidad y Ley 1581',
        tag: 'Habeas Data',
        text: 'La app standalone de alertas tempranas procesa los archivos Excel localmente en el navegador con Pyodide (WebAssembly), evitando enviar datos personales de estudiantes a servidores externos.',
        sourceRef: 'MEMORIA_PROYECTO_SAT_V.md, sec. 2'
      }
    ],
    accordions: [
      {
        title: 'Las 6 dimensiones y 24 estrategias de permanencia (Programa TO)',
        badge: '4 estrategias por dimensión',
        body: '<ul style="margin-left:18px;line-height:1.7;"><li><strong>D1 Individual / Psicosocial:</strong> Tamizaje diagnóstico, mentoría par a par, autorregulación y protocolo de crisis.</li><li><strong>D2 Académica / Pedagógica:</strong> SAT-V automatizado, plan de tutorías remediatorias, microcurrículo DUA y formación docente tecno-pedagógica.</li><li><strong>D3 Tecnológica:</strong> Bootcamp digital, conectividad/equipos, mesa de ayuda 24/7 + chatbot y recursos offline/app móvil.</li><li><strong>D4 Socioeconómica:</strong> Fondo becas permanencia, flexibilidad financiera e ICETEX, bolsa de empleo virtual e incubadora/fondo semilla.</li><li><strong>D5 Institucional:</strong> Inducción holística, ventanilla única VUEV, bienestar digital (cultura/deporte) y reenganche para graduación oportuna.</li><li><strong>D6 Familiar / Entorno:</strong> Escuela de familias, corresponsabilidad en el hogar, alianzas territoriales y flexibilidad para cuidadores.</li></ul>',
        sourceRef: 'MEMORIA_PROYECTO_SAT_V.md, sec. 10'
      },
      {
        title: 'Matriz de semaforización SAT-V 2026 (actores y protocolos)',
        badge: 'ROJO · AMARILLO · VERDE',
        body: '<p><strong>ROJO (Riesgo Crítico):</strong> cero accesos, inactividad mayor al tope configurado sin promedio aprobatorio, ráfaga masiva (&lt;60 s) o promedio inferior al umbral (3.0 pregrado / 3.5 posgrado). <em>Responsable:</em> Consejería Académica (contacto prioritario) y derivación a Coordinación, Bienestar o Soporte Tecnológico.</p><p style="margin-top:8px;"><strong>AMARILLO (Riesgo Medio):</strong> inactividad entre 3 días y el tope, sesión breve (&lt;15 min), promedio medio (3.0–3.4 pre / 3.5–3.8 pos) o <strong>Veto Aprobatorio</strong> (aprueba, pero supera el tope de inactividad). <em>Responsable:</em> Docente de aula mediante seguimiento preventivo.</p><p style="margin-top:8px;"><strong>VERDE (Sin riesgo):</strong> navegación activa (≤3 días), descargas graduadas y buen promedio. <em>Responsable:</em> Docente de aula (refuerzo positivo).</p>',
        sourceRef: 'MEMORIA_PROYECTO_SAT_V.md, sec. 2'
      },
      {
        title: 'Prueba real documentada: cohorte Cátedra de la Paz (85 estudiantes)',
        badge: 'Caso real TO',
        body: '<p>Al corregir el error del <em>Outer Join</em> (que inflaba artificialmente 85 matriculados a 141 filas al incluir cuentas docentes y administrativas), la sábana real arrojó exactamente <strong>85 estudiantes</strong>: 32 en Verde (37,6 %), 26 en Amarillo (30,6 %) y 27 en Rojo (31,8 %), incluyendo 9 estudiantes sin accesos marcados automáticamente en alerta crítica.</p>',
        sourceRef: 'MEMORIA_PROYECTO_SAT_V.md, sec. 11'
      }
    ]
  },
  multimedia: {
    timelineTitle: 'Arquitectura multiagente FIPA-ACL del SAT-V 2026',
    timeline: [
      { step: '01', title: 'HarvesterAgent', subtitle: 'Normalización y limpieza', detail: 'Cruza logs y sábana de calificaciones Moodle con Left Join, incluye notas 0.0 reales y excluye celdas futuras vacías.' },
      { step: '02', title: 'EvaluatorAgent', subtitle: 'Semaforización y Veto Aprobatorio', detail: 'Aplica umbrales asimétricos (3.0 pregrado / 3.5 posgrado), tope dinámico de inactividad (2–14 días) y descargas en ráfaga.' },
      { step: '03', title: 'NotifierAgent', subtitle: 'Reportes ejecutivos', detail: 'Genera informes Excel y correos institucionales con las alertas estudiantiles y la trazabilidad docente.' },
      { step: '04', title: 'CoordinatorAgent + Intervención Humana', subtitle: 'Supervisión y acompañamiento', detail: 'Consolida mensajes FIPA-ACL para que docentes y Consejería Académica actúen con empatía y oportunidad.' }
    ],
    flipCards: [
      { icon: 'fa-filter', frontTitle: '¿Por qué Left Join?', frontHint: 'Clic para recordar', backTitle: 'Cero filas fantasmas', backText: 'Si cruzas con Outer Join entran cuentas de docentes y administradores. Con Left Join sobre la lista oficial, el conteo coincide al 100 % con los matriculados reales.' },
      { icon: 'fa-ban', frontTitle: 'Veto Aprobatorio', frontHint: 'Clic para recordar', backTitle: 'Aprobar no siempre es estar a salvo', backText: 'Si un estudiante lleva 3.4 en pregrado pero supera el límite de días sin entrar a Moodle, pasa a Amarillo para seguimiento preventivo.' },
      { icon: 'fa-0', frontTitle: 'Cero (0.0) vs. Vacío (-)', frontHint: 'Clic para recordar', backTitle: 'Diferencia clave en promedios', backText: 'El 0.0 sí entra al promedio porque fue una entrega reprobada o vencida. El guion "-" se excluye porque corresponde a semanas futuras aún no evaluadas.' },
      { icon: 'fa-user-shield', frontTitle: 'Ley 1581 / WASM', frontHint: 'Clic para recordar', backTitle: 'Privacidad estudiantil', backText: 'El procesamiento en navegador (Pyodide) evita exponer listados de notas y datos sensibles fuera del equipo institucional.' }
    ],
    imageGallery: [
      { src: 'assets/ai-agents/multi-agent-filtering.png', caption: 'Arquitectura multiagente (Lección 08 de Microsoft): equivalente conceptual al reparto de roles Harvester / Evaluator / Notifier / Coordinator en SAT-V.', credit: 'microsoft/ai-agents-for-beginners · 08-multi-agent' },
      { src: 'assets/ai-agents/human-in-the-loop.png', caption: 'Supervisión humana en alertas de permanencia (Lección 06): los datos orientan, pero Consejería y el docente deciden y acompañan.', credit: 'microsoft/ai-agents-for-beginners · 06-building-trustworthy-agents' }
    ],
    video: {
      title: 'Memoria en agentes de IA para acompañamiento estudiantil continuo',
      youtubeId: 'QrYbHesIxpw',
      lessonRef: 'microsoft/ai-agents-for-beginners · Lección 13',
      duration: 'Guion breve 3 min + video oficial',
      description: 'Cómo la memoria estructurada y los agentes coordinados ayudan a sostener el seguimiento de un estudiante a lo largo de todo el bloque sin perder su historia.',
      scriptScenes: [
        { time: '00:00', title: 'Lo que un chat suelto olvida', narration: 'Si cada semana arrancas desde cero, pierdes el rastro de si un estudiante ya había tenido una alerta en la Unidad 1. La memoria agéntica evita ese vacío.', visualNote: 'Comparativa entre tabla estática e historial longitudinal.' },
        { time: '01:00', title: 'Del dato a la llamada humana', narration: 'El SAT-V detecta días de inactividad, ceros reales y ráfagas de descarga. Pero quien pregunta "¿cómo estás y en qué te apoyo?" sigue siendo el docente o el consejero.', visualNote: 'Flujo ROJO / AMARILLO / VERDE con actores reales.' },
        { time: '02:00', title: 'Cuidar los datos', narration: 'Usar memoria nunca significa acumular datos innecesarios ni exponer notas. La Ley 1581 y la ética de cuidado mandan en todo momento.', visualNote: 'Checklist Habeas Data en bienestar virtual.' }
      ]
    }
  },
  laboratorio: {
    title: 'Laboratorio interactivo: prueba en vivo el motor SAT-V 2026',
    intro: 'Mueve los controles del simulador para comprobar cómo cambian el semáforo, la regla aplicada y el actor responsable según nivel académico, promedio y slider de inactividad.',
    aiConnection: [
      { lesson: '04-tool-use', concept: 'Invocación de reglas exactas', teacherUse: 'Delegar el cálculo de promedios y el Left Join de Moodle a funciones deterministas en Python en lugar de estimarlos con texto.' },
      { lesson: '13-agent-memory', concept: 'Historial longitudinal', teacherUse: 'Registrar intervenciones previas de Consejería y acuerdos de tutoría para evaluar si la alerta baja o reincide.' }
    ],
    simulatorId: 'sim-m4'
  },
  evaluacion: {
    passingScorePct: 80,
    intro: 'Seis casos basados en el Decreto 1330, el Acuerdo 01 de 2025, la Matriz Científica Virtual 2026 y la lógica exacta del sistema SAT-V. Aprueba con 80% (5/6) para ganar Motor de Bienestar.',
    questions: [
      {
        id: 'm4-q1',
        competencia: 'Interpretación de alertas tempranas (SAT-V)',
        afirmacion: 'Aplica la regla de Veto Aprobatorio y los umbrales asimétricos de pregrado y posgrado.',
        evidencia: 'sat-moodle-service/agents.py · MEMORIA_PROYECTO_SAT_V.md',
        contexto: 'En una asignatura virtual de pregrado, el tope dinámico de inactividad está fijado en 5 días. Una estudiante lleva promedio evaluado de 3.4 (aprobatorio para pregrado), pero el reporte Moodle registra 8 días consecutivos sin ingresar al campus.',
        pregunta: 'Según el motor EvaluatorAgent del SAT-V 2026, ¿qué alerta y qué acción corresponden?',
        opciones: [
          'Estado VERDE, porque al superar el umbral aprobatorio de 3.0 en pregrado la inactividad digital deja de activar seguimiento preventivo.',
          'Alerta ROJA por inactividad mayor a 5 días, derivando de inmediato el caso a cancelación preventiva de matrícula con Consejería Académica.',
          'Alerta AMARILLA (Veto Aprobatorio con inactividad), activando seguimiento preventivo del docente de aula antes de que escale a deserción.',
          'Sin clasificación hasta semana 16, pues las alertas de permanencia solo se consolidan cuando cierran definitivamente las actas del bloque.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'La regla de Veto Aprobatorio activa AMARILLO cuando el estudiante aprueba (≥3.0 en pregrado) pero supera el tope de inactividad (8 d > 5 d). El docente de aula realiza seguimiento preventivo oportuno.',
        retroalimentacion_distractores: 'La A ignora la señal temprana de abandono; la B exagera la severidad (Rojo aplica sin promedio aprobatorio o con cero accesos); la D anula el carácter temprano.'
      },
      {
        id: 'm4-q2',
        competencia: 'Integridad de datos educativos',
        afirmacion: 'Explica el impacto del Left Join y el manejo de celdas vacías vs. ceros en reportes SAT.',
        evidencia: 'MEMORIA_PROYECTO_SAT_V.md (sec. 2 y 11) · agents.py',
        contexto: 'Un coordinador observa que en el Excel consolidado de un curso de 85 estudiantes aparecen 141 filas y promedios artificialmente bajos porque el sistema contó notas vacías de las semanas 6 y 7 (aún no cursadas) como si fueran 0.0.',
        pregunta: '¿Qué dos correcciones técnicas aplicadas en SAT-V 2026 resuelven exactamente esas distorsiones?',
        opciones: [
          'Aplicar Left Join sobre la sábana oficial de notas y excluir celdas vacías futuras ("-") manteniendo solo los ceros reales (0.0) ya evaluados.',
          'Mantener el Outer Join sobre los logs de Moodle para conservar cuentas de soporte y reemplazar los guiones futuros ("-") por un promedio neutro de 3.0.',
          'Cruzar por Inner Join excluyendo estudiantes sin accesos y eliminar también los ceros reales (0.0) de actividades entregadas y reprobadas.',
          'Unificar la lista de matriculados con registros de docentes y administradores para calcular el indicador de riesgo general de la cohorte.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'El Left Join sobre la sábana de notas garantiza las 85 filas exactas (sin docentes ni administradores) e identifica a quienes tienen cero accesos. Excluir "-" futuros e incluir 0.0 reales evita promedios falsos.',
        retroalimentacion_distractores: 'La B conserva las filas fantasma del Outer Join e inventa notas; la C oculta a los estudiantes sin ingresos (riesgo crítico); la D contamina la cohorte con cuentas no estudiantiles.'
      },
      {
        id: 'm4-q3',
        competencia: 'Diferenciación de niveles académicos',
        afirmacion: 'Aplica correctamente el umbral asimétrico entre pregrado y posgrado en el análisis de riesgo.',
        evidencia: 'sat-moodle-service/agents.py (umbral_aprobatorio)',
        contexto: 'Un estudiante de Especialización (posgrado) tiene promedio acumulado evaluado de 3.2 y lleva 2 días ingresando con normalidad. Su docente supone que, como en pregrado se aprueba con 3.0, el estudiante se encuentra en estado VERDE.',
        pregunta: 'A la luz de la lógica del SAT-V 2026, ¿por qué esa interpretación es incorrecta?',
        opciones: [
          'Porque en modalidad virtual de posgrado el umbral se calcula solo con los minutos de navegación y no incluye el promedio de calificaciones.',
          'Porque en posgrado el umbral aprobatorio del SAT-V es 3.5; un promedio de 3.2 ubica al estudiante en alerta ROJA por riesgo académico crítico.',
          'Porque con 3.2 en posgrado se activa únicamente el Veto Aprobatorio en estado AMARILLO, dado que la nota supera el mínimo general de 3.0.',
          'Porque los programas de especialización no ingresan al sistema SAT-V y se reportan exclusivamente a través del módulo de graduados del PEI.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'En agents.py, umbral_aprobatorio = 3.0 para pregrado y 3.5 para posgrado. Con 3.2, el estudiante de posgrado requiere activación de ruta de riesgo crítico (ROJO) por Consejería Académica.',
        retroalimentacion_distractores: 'La A ignora las notas evaluadas; la C aplica erróneamente el umbral de pregrado; la D excluye a los posgrados de la cobertura de permanencia.'
      },
      {
        id: 'm4-q4',
        competencia: 'Enfoque normativo del bienestar',
        afirmacion: 'Distingue el bienestar formativo y preventivo de un enfoque meramente asistencialista.',
        evidencia: 'Lineamientos Modelo de Bienestar (Decreto 1330, Art. 2.5.3.2.3.4)',
        contexto: 'Al planear la agenda semestral, una unidad propone que Bienestar se limite a entregar auxilios únicamente cuando un estudiante ya radicó su solicitud formal de retiro voluntario.',
        pregunta: '¿Por qué esa propuesta incumple el espíritu del Decreto 1330 de 2019 y del Factor 9 del Acuerdo 01 de 2025?',
        opciones: [
          'Porque los auxilios socioeconómicos están restringidos por el Acuerdo 01 de 2025 a estudiantes de último semestre próximos a graduarse.',
          'Porque el Decreto 1330 exige atender únicamente a docentes y administrativos, delegando la permanencia estudiantil al área financiera.',
          'Porque la gestión de bienestar debe ejecutarse de forma reactiva solo después de que el Consejo Académico apruebe las estadísticas anuales.',
          'Porque el bienestar debe ser preventivo, formativo, participativo y transversal a toda la comunidad antes de que se materialice la deserción.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'Los lineamientos institucionales basados en el artículo 2.5.3.2.3.4 subrayan que bienestar potencia capacidades mediante diagnóstico inicial (ECI), alertas tempranas y estrategias transversales para toda la comunidad.',
        retroalimentacion_distractores: 'La A limita erróneamente la cobertura socioeconómica; la B invierte los grupos atendidos; la C contradice el carácter preventivo exigido por la norma.'
      },
      {
        id: 'm4-q5',
        competencia: 'Articulación de rutas de atención',
        afirmacion: 'Asigna correctamente el actor responsable según la severidad de la alerta y el tipo de causal.',
        evidencia: 'MEMORIA_PROYECTO_SAT_V.md (Matriz de Intervención SAT 2026)',
        contexto: 'Un estudiante de pregrado no ha ingresado a la plataforma en 12 días (0 clics) y manifiesta por correo que no cuenta con computador ni conectividad estable desde hace dos semanas.',
        pregunta: '¿Qué ruta de intervención institucional resulta más coherente con el protocolo SAT-V y las 6 dimensiones del programa de permanencia?',
        opciones: [
          'Mantener la alerta en AMARILLO bajo manejo exclusivo del docente, aplazando el contacto de Consejería hasta la semana 16 del bloque.',
          'Derivar el caso directamente al Comité de Investigaciones para evaluar si el problema de conectividad corresponde a una innovación educativa.',
          'Activar Alerta ROJA liderada por Consejería Académica, tipificar la causal tecnológica y articular apoyo con Soporte / Dimensión 3 (conectividad).',
          'Registrar 0.0 definitivo en todas las unidades restantes sin abrir ruta de acompañamiento ni clasificar la causal en el sistema de permanencia.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'Cero accesos activa alerta ROJA. Consejería Académica realiza el contacto directo prioritario, clasifica la causal y deriva al área pertinente (en este caso Dimensión 3: conectividad/equipos y Soporte Tecnológico).',
        retroalimentacion_distractores: 'La A subestima el riesgo crítico (cero accesos es Rojo); la B confunde permanencia con investigación; la D ignora la ruta de retención institucional.'
      },
      {
        id: 'm4-q6',
        competencia: 'Protección de datos y ética digital',
        afirmacion: 'Evalúa riesgos de privacidad al procesar datos de bienestar con herramientas de IA.',
        evidencia: 'Ley 1581 / Habeas Data · MEMORIA_PROYECTO_SAT_V.md (sec. 2)',
        contexto: 'Un docente descarga la sábana de notas y tamizaje psicosocial (con nombres, cédulas y alertas de salud mental) y quiere subirla a un sitio gratuito externo desconocido para pedir gráficos bonitos.',
        pregunta: '¿Qué criterio institucional debe frenar inmediatamente esa acción?',
        opciones: [
          'La protección de datos personales (Ley 1581): notas y datos sensibles deben procesarse en entornos seguros o localmente (como WASM/Pyodide), nunca en terceros no autorizados.',
          'El requisito de anonimización únicamente para los nombres de docentes, pues los puntajes psicosociales estudiantiles pueden compartirse en hojas públicas.',
          'La obligación de solicitar permiso previo a cada proveedor comercial de gráficos antes de usar archivos exportados en formato Excel desde Moodle.',
          'El criterio de eficiencia operativa, ya que procesar los archivos en el navegador local impide calcular el Left Join sobre cohortes mayores a 50 personas.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'Por esa razón la aplicación standalone del SAT-V fue construida con Pyodide (WebAssembly) en el navegador: cero salida de datos personales ni de notas hacia servidores externos sin contrato de confidencialidad.',
        retroalimentacion_distractores: 'La B desprotege precisamente los datos más sensibles (salud mental); la C enfoca el permiso al revés; la D afirma algo falso (la app WASM ya procesó 85 estudiantes localmente).'
      }
    ]
  }
});
