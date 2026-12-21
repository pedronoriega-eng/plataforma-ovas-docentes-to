window.TO_OVA_MODULES = window.TO_OVA_MODULES || [];
window.TO_OVA_MODULES.push({
  id: 'm3-curricular',
  order: 3,
  code: 'Módulo 3',
  title: 'Gestión Curricular, Resultados de Aprendizaje y Agentes de IA en el Aula',
  shortTitle: 'Currículo e IA',
  badgeId: 'medalla-curricular',
  duration: '55 min',
  icon: 'fa-sitemap',
  accentColor: '#E65100',
  coverImage: 'assets/illustrations/m3_curricular.jpg',
  heroSubtitle: 'Domina la organización en bloques de 8 semanas, los créditos académicos, los Resultados de Aprendizaje, las Experiencias Significativas y el uso didáctico de agentes de IA.',
  sources: [
    'Organización Académica TO (.docx)',
    'Presentación Modelo Pedagógico (.pdf)',
    'OVA Institucional — Resultados de Aprendizaje',
    'Inducción Docente Académico (.html)',
    'Experiencias Significativas Ajustada (2).pdf'
  ],
  aiLessonsLinked: ['02-explore-agentic-frameworks', '03-agentic-design-patterns', '04-tool-use', '07-planning-design', '13-agent-memory'],
  apertura: {
    storyTitle: 'Ocho semanas pasan más rápido de lo que parece',
    storyText: 'En la reunión de apertura ves que tu semestre dura 16 semanas, pero tu asignatura se cursa en un bloque intensivo de 8 semanas con un grupo virtual de 70 estudiantes que llegan en el ingreso N3. Tienes una hora sincrónica semanal, tres unidades con entregables y una evaluación final. Si improvisas semana a semana, la intensidad te arrolla. Si alineas créditos, Resultados de Aprendizaje y un diseño didáctico apoyado con herramientas agénticas responsables, ganas tiempo para acompañar mejor a las personas.',
    reflectionPrompt: 'De las actividades que hoy calificas en tu aula, ¿cuántas miden realmente lo que declaraste en el Resultado de Aprendizaje y cuántas solo comprueban asistencia o lectura rápida?',
    objectives: [
      'Comprender la arquitectura del calendario TO: semestres de 16 semanas, 2 momentos de 8 semanas, 6 ingresos al año (N1–N6) y relaciones crediticias 1:2 (presencial) y 1:3 (virtual).',
      'Traducir el modelo "Formación en Contextos de Aplicación" en secuencias didácticas coherentes desde Perfil de Egreso hasta Resultado de Aprendizaje y rúbrica.',
      'Diseñar Experiencias Significativas verificables (antes, durante y después) articuladas a líneas de investigación.',
      'Integrar los patrones de microsoft/ai-agents-for-beginners (uso de herramientas, planificación y memoria) en tutores y guías de aula sin perder la mediación humana.'
    ],
    keyTakeaway: 'Un buen diseño microcurricular libera tiempo docente para retroalimentar con cercanía en lugar de perseguir entregas desordenadas.'
  },
  marco: {
    intro: 'Aquí convergen la estructura operativa de Organización Académica, las cargas de dedicación docente, el modelo de Resultados de Aprendizaje y las Experiencias Significativas.',
    cards: [
      {
        icon: 'fa-calendar-alt',
        title: 'Calendario en 2 Momentos',
        tag: 'Organización TO',
        text: 'Semestres de 16 semanas divididos en dos momentos de 8 semanas. Se realizan tres ingresos por semestre (N1–N3 y N4–N6, 6 al año) para completar los grupos ya ofertados, con un corte evaluativo en semana 8 y otro en semana 16.',
        sourceRef: 'Organización Académica.docx'
      },
      {
        icon: 'fa-hourglass-half',
        title: 'Créditos: 1:2 y 1:3',
        tag: 'Dedicación real',
        text: 'En presencial la relación crediticia es 1:2 (directo:independiente). En virtual es 1:3, con encuentros sincrónicos semanales de 1 hora en el campus virtual. Al cursar en 8 semanas, la intensidad semanal se duplica.',
        sourceRef: 'Organización Académica.docx · PEI 3.4.6'
      },
      {
        icon: 'fa-layer-group',
        title: 'Cuatro Áreas Curriculares',
        tag: 'PEI · 3.4.2',
        text: 'El currículo se estructura por competencias y Resultados de Aprendizaje bajo cuatro áreas: básica, profesional, socio-humanística y electiva, garantizando flexibilidad, transversalidad e interdisciplinariedad.',
        sourceRef: 'Proyecto Educativo Institucional, p. 38'
      },
      {
        icon: 'fa-chalkboard-teacher',
        title: 'Dedicación Virtual por Asignatura',
        tag: 'Modelo TO',
        text: 'Incluye encuentro semanal (60 min), alistamiento (45 min), cronograma (5 min), foros y chat (3 min por estudiante en foros/chat de dudas, 2 min presentación), 3 unidades con 2 actividades cada una y evaluación autocalificable de cierre.',
        sourceRef: 'prsentacion modelo.pdf, p. 1'
      },
      {
        icon: 'fa-bullseye',
        title: 'Resultados de Aprendizaje (RA)',
        tag: 'Bloom / ANECA',
        text: 'Describen lo que el estudiante es capaz de comprender, conocer y hacer al terminar el curso. Combinan verbo de desempeño observable, objeto conceptual y condición/contexto de aplicación real.',
        sourceRef: 'OVA_RA_Certificado.html · Inducción Académico'
      },
      {
        icon: 'fa-seedling',
        title: 'Experiencias Significativas',
        tag: 'Modelo Pedagógico',
        text: 'Situaciones intencionadas que articulan presaberes con problemas reales, promueven metacognición y dejan evidencias tangibles (prototipos, informes, estrategias) sistematizando el antes, el durante y el después.',
        sourceRef: 'Experiencias Significativas AJUSTADA (2).pdf, pp. 1–3'
      }
    ],
    accordions: [
      {
        title: 'Carga de referencia docente (Tiempo Completo vs. Medio Tiempo)',
        badge: 'prsentacion modelo.pdf',
        body: '<p>Para docentes de <strong>Tiempo Completo</strong> (40 h semanales / 480 h semestre): 30 h de docencia directa (22 h con función sustantiva), tope de referencia de 400 estudiantes por bloque / 800 semestre, grupos de hasta 70 estudiantes y máximo 6 asignaturas diferentes.</p><p style="margin-top:8px;">Para docentes de <strong>Medio Tiempo</strong> (20 h semanales / 250 h semestre): 14 h de docencia directa (12 h con función sustantiva), tope de referencia de 225 estudiantes por bloque / 450 semestre y máximo 4 asignaturas diferentes.</p>',
        sourceRef: 'prsentacion modelo.pdf, p. 1'
      },
      {
        title: 'Fundamentación teórica del currículo (los 5 autores de referencia)',
        badge: 'Inducción Académica',
        body: '<p>El modelo <em>Formación en Contextos de Aplicación</em> se apoya en referentes reconocidos en la documentación de inducción:</p><ul style="margin-left:18px;margin-top:6px;"><li><strong>Vygotsky (1979):</strong> aprendizaje social y mediación pedagógica.</li><li><strong>Ausubel, Novak &amp; Hanesian (1983):</strong> aprendizaje significativo desde saberes previos.</li><li><strong>Dewey / Kolb (2015):</strong> aprender haciendo y ciclo experiencial.</li><li><strong>Tobón (2013):</strong> formación socioformativa por competencias y resolución de problemas reales.</li><li><strong>ANECA / Bloom:</strong> alineación constructiva entre verbos de RA, actividades y rúbricas.</li></ul>',
        sourceRef: 'Inducción docente_Academico.html · Experiencias Significativas p. 1'
      },
      {
        title: 'Política de inclusión y Ajustes Razonables (PIAR)',
        badge: 'PEI · 3.4.5',
        body: '<p>El PEI ordena garantizar acceso, permanencia y promoción sin discriminación, aplicando los Ajustes Razonables contemplados en el PIAR mediante estrategias pedagógicas, accesibilidad digital y mediaciones flexibles acordes a la diversidad del estudiante.</p>',
        sourceRef: 'Proyecto Educativo Institucional, p. 39'
      }
    ]
  },
  multimedia: {
    timelineTitle: 'Secuencia operativa de un bloque virtual de 8 semanas',
    timeline: [
      { step: 'S0', title: 'Alistamiento y encuadre', subtitle: '45 min alistamiento + cronograma', detail: 'Verificar aulas en campus virtual, publicar syllabus, abrir foro de presentación y actualizar fechas exactas del bloque.' },
      { step: 'S1–2', title: 'Unidad 1 + Diagnóstico', subtitle: 'Actividad 1 y Actividad 2 entregable', detail: 'Activar presaberes, primer encuentro sincrónico de 60 min y acompañamiento temprano en foro de dudas y chat.' },
      { step: 'S3–5', title: 'Unidad 2 + Aplicación guiada', subtitle: 'Problema o proyecto contextualizado', detail: 'Consolidar la Experiencia Significativa: definir el antes (problema) y documentar la intervención metodológica (durante).' },
      { step: 'S6–7', title: 'Unidad 3 + Retroalimentación formativa', subtitle: 'Ajustes antes del cierre', detail: 'Evidencias finales de logro del RA, rúbrica aplicada con comentarios accionables y cierre del "después" (impacto).' },
      { step: 'S8', title: 'Corte evaluativo único del momento', subtitle: 'Evaluación autocalificable + actas', detail: 'Cierre de calificación en servidor IFT-10-00 dentro de la fecha límite oficial (aplica igual en semana 16 para el segundo momento).' }
    ],
    flipCards: [
      { icon: 'fa-code-branch', frontTitle: 'Ingresos N1–N6', frontHint: 'Clic para recordar', backTitle: 'Completar grupos existentes', backText: 'N1/N4 entran 4 semanas antes; N2/N5 al abrir semestre; N3/N6 en semana 9. Los ingresos intermedios llenan grupos ya ofertados, no abren nuevos.' },
      { icon: 'fa-sliders-h', frontTitle: 'Ajuste Razonable (PIAR)', frontHint: 'Clic para recordar', backTitle: 'Inclusión en el diseño', backText: 'No baja la exigencia académica: ofrece rutas, formatos y tiempos accesibles para que cada estudiante alcance el mismo Resultado de Aprendizaje.' },
      { icon: 'fa-tools', frontTitle: 'Uso de herramientas (Lección 04)', frontHint: 'Clic para recordar', backTitle: 'Agente conectado a herramientas', backText: 'Permite que un asistente consulte una calculadora de créditos, una rúbrica oficial o un banco de lecturas en lugar de estimar cifras "a ojo".' },
      { icon: 'fa-memory', frontTitle: 'Memoria del agente (Lección 13)', frontHint: 'Clic para recordar', backTitle: 'Seguimiento personalizado', backText: 'Guarda qué temas le costaron más a un estudiante durante la Unidad 1 para ajustar las preguntas de repaso en la Unidad 2.' }
    ],
    imageGallery: [
      { src: 'assets/infografia_curricular.png', caption: 'Infografía institucional de alineación curricular y Resultados de Aprendizaje.', credit: 'Documentos TO · Inducción docentes' },
      { src: 'assets/infografia_experiencias.png', caption: 'Infografía institucional de Experiencias Significativas.', credit: 'Documentos TO · Inducción docentes' },
      { src: 'assets/ejemplo_experiencia.png', caption: 'Ejemplo visual de sistematización de experiencia significativa en aula.', credit: 'Documentos TO · Inducción docentes' }
    ],
    interactiveDiagram: {
      title: 'Diagrama interactivo: Bloques de 8 Semanas, Créditos y Tutoría IA',
      instructions: 'Explora los cuatro nodos en las esquinas del diagrama y resuelve los dos contrastes MBE.',
      svgKey: 'diag-m3',
      hotspots: [
        { id: 'm3-hs1', x: 46, y: 24, label: 'Presencial (1 : 2)', text: 'Por cada hora de acompañamiento directo se planean dos horas de trabajo independiente. Al cursarse en 8 semanas, la intensidad semanal se duplica.' },
        {
          id: 'm3-hs2', x: 94, y: 24, label: 'Virtual (1 : 3) e ingresos N1–N6', text: 'Relación 1 hora directa por 3 autónomas, encuentro sincrónico semanal de 1 hora y 3 unidades en el LMS. Los ingresos intermedios completan grupos existentes.',
          check: {
            context: 'Un docente planea una asignatura virtual de 3 créditos (144 h) en un bloque de 8 semanas asignando 48 horas de acompañamiento directo y 96 horas de trabajo autónomo.',
            question: 'Según el documento de Organización Académica, ¿qué desajuste técnico presenta esa distribución?',
            options: [
              'Aplica la relación presencial 1:2 en lugar de la virtual 1:3 (que corresponde a 36 h directas y 108 h autónomas).',
              'Asigna demasiadas horas autónomas, pues en modalidad virtual se exige equilibrio exacto 1:1 (72 h y 72 h).',
              'Supera el límite legal de horas por crédito, ya que 3 créditos equivalen a 96 horas totales en bloques cortos.',
              'No presenta desajuste, dado que 48 h directas garantizan seis encuentros sincrónicos semanales obligatorios.'
            ],
            correct: 0,
            feedbackOk: 'Cálculo exacto: 3 créditos = 144 h. En virtual (1:3) se divide en 4 partes: 36 h directas y 108 h de trabajo independiente.',
            feedbackRetry: 'Verifica la proporción de Organización Académica: presencial es 1:2 (48/96) y virtual es 1:3 (36/108).'
          }
        },
        { id: 'm3-hs3', x: 63, y: 62, label: 'Experiencia Significativa (antes, durante, después)', text: 'Parte de un problema real del entorno, se vincula a una línea de investigación y documenta evidencias tangibles para apropiación social.' },
        {
          id: 'm3-hs4', x: 94, y: 62, label: 'Agente tutor con herramientas y memoria', text: 'Delega cálculos exactos a herramientas (Lección 04) y recuerda los tropiezos previos del estudiante (Lección 13) para dar pistas sin entregar la tarea hecha.',
          check: {
            context: 'Un equipo docente diseña un tutor con IA para reforzar la Unidad 2 de un curso virtual de 8 semanas, buscando evitar errores de cálculo y que los estudiantes dependan de soluciones copiadas.',
            question: '¿Qué combinación pedagógica y técnica preserva la autorregulación y la precisión del aprendizaje?',
            options: [
              'Entregar soluciones modelo completas desde el primer intento para que el estudiante memorice el procedimiento.',
              'Conectar herramientas exactas para cálculos y memoria de sesión para dar pistas progresivas según errores previos.',
              'Desactivar la memoria entre sesiones para obligar al estudiante a repetir la explicación inicial cada semana.',
              'Evaluar únicamente el número de mensajes enviados al tutor como nota definitiva del segundo corte.'
            ],
            correct: 1,
            feedbackOk: 'Exacto: herramientas deterministas + memoria formativa + enfoque socrático potencian la metacognición del aprendiz.',
            feedbackRetry: 'Piensa en qué evita tanto los errores aritméticos del modelo como la dependencia pasiva del estudiante.'
          }
        }
      ]
    },
    video: {
      title: 'Cápsula SCORM: Planeación en 8 semanas, RA y agentes tutores en clase',
      duration: '1 min 45 s · Locución neuronal Colombia',
      description: 'Escucha la cápsula completa en español de Colombia. Deberás superar los dos casos MBE integrados para desbloquear el avance.',
      scriptScenes: [
        { time: '00:00', title: 'El ritmo de los bloques de ocho semanas', narration: 'Nuestros semestres de dieciséis semanas se organizan en dos momentos intensivos de ocho. Planear el alistamiento, el cronograma y las tres unidades desde el día uno evita correr al cierre.', visualNote: 'Calendario de dos momentos (S1–S8 y S9–S16) con ingresos N1–N6.', image: 'assets/illustrations/m3_curricular.jpg', audio: 'assets/audio/m3_s0.mp3' },
        { time: '00:26', title: 'Resultados de Aprendizaje observables', narration: 'Un Resultado de Aprendizaje no describe lo que el profesor explica en diapositivas. Describe lo que el estudiante analiza, evalúa o diseña con evidencia concreta y rúbrica.', visualNote: 'Verbo observable + objeto conceptual + contexto real.', image: 'assets/infografia_curricular.png', audio: 'assets/audio/m3_s1.mp3' },
        { time: '00:52', title: 'Sistematizar la Experiencia Significativa', narration: 'Cuando tus estudiantes resuelven un problema real y documentas el antes, el durante y el después, esa clase trasciende la anécdota y suma a la investigación formativa.', visualNote: 'Ruta antes → durante → después con evidencias.', image: 'assets/infografia_experiencias.png', audio: 'assets/audio/m3_s2.mp3' },
        { time: '01:18', title: 'Herramientas, planificación y memoria con IA', narration: 'Un tutor digital útil usa herramientas exactas para no inventar cálculos, desglosa el proyecto en pasos semanales y guarda memoria de las dudas de cada estudiante.', visualNote: 'Agente tutor en español respetando la mediación docente.', image: 'assets/illustrations/m7_agentes_ia.jpg', audio: 'assets/audio/m3_s3.mp3' }
      ],
      checkpoints: [
        {
          id: 'm3-cp1',
          afterScene: 1,
          context: 'Caso microcurricular: Al revisar un syllabus nuevo, encuentras cuatro enunciados candidatos para el Resultado de Aprendizaje principal de la Unidad 2.',
          question: '¿Cuál enunciado articula verbo observable, objeto disciplinar y condición verificable según el modelo de Resultados de Aprendizaje?',
          options: [
            'Comprende los principios generales de la gestión de riesgos mediante la asistencia a tres encuentros sincrónicos.',
            'El docente demostrará el diligenciamiento de matrices de riesgo laboral utilizando normativa actualizada en clase.',
            'Evalúa riesgos operativos de una pyme santandereana aplicando matrices vigentes y sustentando controles priorizados.',
            'Desarrolla interés ético y actitud proactiva frente a los desafíos contemporáneos de la administración moderna.'
          ],
          correct: 2,
          feedbackOk: 'Muy bien: "Evalúa" es observable y de nivel superior, define el objeto (riesgos operativos) y exige una evidencia concreta (controles priorizados).',
          feedbackRetry: 'Descarta verbos vagos ("comprende", "desarrolla interés") y enunciados centrados en lo que hace el profesor.'
        },
        {
          id: 'm3-cp2',
          afterScene: 3,
          context: 'Caso de tutoría con IA: En un curso de costos, un chat convencional explica bien la teoría pero comete errores al sumar márgenes y repite siempre la misma explicación básica.',
          question: '¿Qué par de patrones de Agentes de IA corrige ambas limitaciones sin reemplazar tu mediación docente?',
          options: [
            'Ingeniería de contexto para cambiar el tono del saludo y agentes de navegador para abrir páginas externas.',
            'Uso de herramientas (cálculo en función exacta) y memoria de agente (seguimiento de errores previos del aprendiz).',
            'Despliegue escalable en la nube para soportar más usuarios y recibos criptográficos para firmar tareas.',
            'Búsqueda abierta en internet sin filtros y aumento de aleatoriedad para generar respuestas más variadas.'
          ],
          correct: 1,
          feedbackOk: 'Exacto: Uso de herramientas resuelve la precisión aritmética y Memoria adapta las pistas al historial real del estudiante.',
          feedbackRetry: 'Asocia cada síntoma (error de cálculo + falta de seguimiento) con su patrón específico del curso de Agentes de IA.'
        }
      ]
    }
  },
  laboratorio: {
    title: 'Laboratorio curricular: créditos, RA y tutores agénticos',
    intro: 'Usa la calculadora para comprobar la dedicación semanal real de una asignatura de 8 semanas y arma un Resultado de Aprendizaje observable.',
    aiConnection: [
      { lesson: 'Lección 02 · Marcos de trabajo agénticos', concept: 'Selección de herramientas', teacherUse: 'Comparar opciones sencillas frente a flujos estructurados antes de elegir una herramienta de clase.' },
      { lesson: 'Lección 03 · Principios de diseño de agentes', concept: 'Patrones de diseño', teacherUse: 'Separar instrucciones pedagógicas, criterios de rúbrica y ejemplos reales en una guía docente reutilizable.' },
      { lesson: 'Lección 04 · Uso de herramientas', concept: 'Llamada a funciones exactas', teacherUse: 'Conectar un asistente a calculadoras, listas de verificación de RA o glosarios oficiales de la materia.' },
      { lesson: 'Lección 07 · Diseño de planificación', concept: 'Descomposición de metas', teacherUse: 'Guiar al estudiante para dividir un proyecto de 8 semanas en entregables verificables semana a semana.' },
      { lesson: 'Lección 13 · Memoria para agentes', concept: 'Memoria de corto y largo plazo', teacherUse: 'Rastrear conceptos pendientes por estudiante para personalizar refuerzos formativos.' }
    ],
    simulatorId: 'sim-m3'
  },
  evaluacion: {
    passingScorePct: 80,
    intro: 'Seis casos situacionales sobre bloques de 8 semanas, créditos, Resultados de Aprendizaje, Experiencias Significativas y agentes de IA educativos. Aprobación mínima: 80% (5/6).',
    questions: [
      {
        id: 'm3-q1',
        competencia: 'Gestión de créditos y carga académica',
        afirmacion: 'Calcula e interpreta la relación crediticia institucional en bloques de ocho semanas.',
        evidencia: 'Organización Académica.docx · PEI 3.4.6',
        contexto: 'Una docente diseñará una asignatura virtual de 3 créditos (144 horas totales) que se cursa en un solo momento de 8 semanas. Para evitar que el estudiante trabaje mucho solo, programa 12 horas semanales de videollamada obligatoria y deja apenas 6 horas semanales para trabajo independiente.',
        pregunta: 'Frente a la estructura crediticia virtual de la Tecnológica del Oriente (1:3), ¿qué ajuste requiere esa planeación?',
        opciones: [
          'Ajustar a la proporción presencial 1:2 (48 h directas y 96 h autónomas) manteniendo las 12 horas semanales de encuentro sincrónico obligatorio en plataforma.',
          'Sustituir los dos momentos de 8 semanas por un curso anual continuo de 32 semanas con menor intensidad semanal y evaluaciones en las semanas 16 y 32.',
          'Conservar las 12 horas sincrónicas semanales, dado que la virtualidad institucional exige triplicar el tiempo frente a cámara para compensar la distancia física.',
          'Reorganizar la carga hacia 1:3 (36 h directas y 108 h autónomas en el bloque), respetando la hora sincrónica semanal y guiando el trabajo independiente en LMS.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'Según Organización Académica.docx, en modalidad virtual la relación es 1:3 (1 hora de acompañamiento por 3 de trabajo independiente) con un encuentro sincrónico semanal de 1 hora y actividades guiadas en el LMS. En 3 créditos (144 h) equivalen a 36 h directas y 108 h independientes.',
        retroalimentacion_distractores: 'La A aplica la relación presencial (1:2) en un curso virtual; la B altera el calendario institucional de 16 semanas; la C invierte la relación 1:3.'
      },
      {
        id: 'm3-q2',
        competencia: 'Comprensión del calendario institucional',
        afirmacion: 'Reconoce el propósito y ubicación temporal de los ingresos N1 a N6.',
        evidencia: 'Organización Académica.docx (Calendario Académico)',
        contexto: 'En la semana 9 del semestre llega un estudiante del ingreso N3 a un curso virtual que ya inició con cohorte N2. Un tutor sugiere abrir un curso paralelo completamente separado con otro docente para solo tres estudiantes nuevos.',
        pregunta: '¿Qué dispone la Organización Académica institucional sobre los ingresos intermedios?',
        opciones: [
          'Exigen abrir siempre un nuevo grupo independiente en cada ingreso (N1 a N6) para no mezclar cohortes en el mismo aula del campus virtual.',
          'Buscan completar los grupos ya existentes y no abrir grupos nuevos distintos a los ya ofertados dentro de la programación del semestre.',
          'Aplican exclusivamente a estudiantes antiguos de séptimo semestre y no permiten vincular aspirantes nuevos en el segundo momento de 8 semanas.',
          'Se programan únicamente al finalizar la semana 16, una vez cerradas todas las actas evaluativas de los ingresos regulares N1 y N4.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'La nota oficial de Organización Académica.docx aclara que los ingresos intermedios tienen como objetivo completar los grupos ya existentes y no abrir grupos diferentes a los ya ofertados.',
        retroalimentacion_distractores: 'La A contradice directamente la nota oficial; la C impide la entrada de nuevos estudiantes en N3/N6; la D ubica mal el calendario (N3/N6 ingresan en semana 9).'
      },
      {
        id: 'm3-q3',
        competencia: 'Redacción y alineación de Resultados de Aprendizaje',
        afirmacion: 'Distingue un Resultado de Aprendizaje medible de una intención vaga o centrada en el docente.',
        evidencia: 'OVA_RA_Certificado.html · Decreto 1330 de 2019',
        contexto: 'Un docente redacta para su syllabus: "El profesor explicará las normas de auditoría financiera durante tres clases magistrales y los estudiantes entenderán todo". En la revisión del Comité Curricular le piden reescribirlo como un Resultado de Aprendizaje.',
        pregunta: '¿Cuál de las siguientes redacciones cumple con la estructura técnica de un Resultado de Aprendizaje observable?',
        opciones: [
          'Reconocer de forma general la importancia histórica de la auditoría financiera mediante la lectura de diapositivas expuestas por el docente en clase.',
          'El profesor socializará cuatro talleres prácticos de contabilidad básica con el fin de mejorar el desempeño estudiantil en el corte evaluativo final.',
          'Evalúa el cumplimiento normativo de estados financieros de una pyme local aplicando normas vigentes y sustentando hallazgos en un informe auditable.',
          'Mostrar interés constante y dedicación autónoma durante el bloque de ocho semanas para consolidar hábitos de estudio en el área financiera.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'Un Resultado de Aprendizaje se centra en el estudiante, inicia con un verbo observable (Evalúa), precisa el objeto conceptual (cumplimiento normativo de estados financieros) y delimita el contexto o evidencia (pyme local e informe auditable).',
        retroalimentacion_distractores: 'La A describe una actividad pasiva con verbo ambiguo; la B se centra en la acción del profesor y no en el estudiante; la D expresa una actitud vaga no verificable.'
      },
      {
        id: 'm3-q4',
        competencia: 'Diseño de Experiencias Significativas',
        afirmacion: 'Identifica el criterio que transforma una actividad aislada en una Experiencia Significativa sistematizable.',
        evidencia: 'Doc. Institucional Experiencias Significativas AJUSTADA (2).pdf (pp. 2–3)',
        contexto: 'Una profesora organiza un juego rápido de preguntas al final de una clase para subir el ánimo del grupo, pero no lo vincula a ninguna problemática del entorno, ni a una línea de investigación, ni documenta el antes, el durante y el después.',
        pregunta: 'Según el documento institucional de Experiencias Significativas, ¿por qué esa dinámica aún no alcanza a ser una experiencia sistematizada como investigación formativa?',
        opciones: [
          'Porque no se articula a un problema real ni a una línea de investigación, ni sistematiza el antes, durante y después con evidencias verificables.',
          'Porque las dinámicas de gamificación contradicen las metodologías activas contempladas en el modelo Formación en Contextos de Aplicación.',
          'Porque las experiencias significativas solo aplican a programas presenciales de ingeniería con prácticas en laboratorio físico acreditado.',
          'Porque toda experiencia significativa exige publicación previa en revista indexada antes de poder ejecutarse con estudiantes de pregrado.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'La sección 4.7 del documento explica que una experiencia significativa trasciende la anécdota de aula cuando aborda un problema real, se alinea a una línea y se sistematiza documentando el antes, el durante y el después con evidencias verificables.',
        retroalimentacion_distractores: 'La B niega metodologías activas admitidas por el modelo; la C limita el programa a ingeniería presencial; la D exige un paso previo inexistente.'
      },
      {
        id: 'm3-q5',
        competencia: 'Inclusión curricular (PIAR)',
        afirmacion: 'Aplica correctamente los Ajustes Razonables sin reducir el rigor del Resultado de Aprendizaje.',
        evidencia: 'PEI (Política de inclusión 3.4.5, p. 39)',
        contexto: 'Un estudiante con discapacidad visual cursa una asignatura virtual que incluye un video sin subtítulos ni transcripción y un taller en imagen escaneada no legible por lectores de pantalla. El docente duda si simplemente eximirlo de la tarea para no complicarse.',
        pregunta: 'De acuerdo con la política de inclusión (3.4.5) del PEI, ¿cuál es la actuación correcta?',
        opciones: [
          'Eximirlo de la actividad evaluativa y redistribuir el porcentaje hacia el examen final, manteniendo el video y el escaneo sin ajustes de accesibilidad.',
          'Conservar los materiales en formato de imagen para preservar igualdad idéntica de condiciones entre todos los integrantes de la misma cohorte virtual.',
          'Sugerirle aplazar la asignatura mientras adquiere por su cuenta software especializado capaz de traducir videos sin transcripción ni subtítulos.',
          'Aplicar Ajustes Razonables (PIAR) entregando transcripción accesible y documento compatible con lector de pantalla para evaluar el mismo aprendizaje.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'La política 3.4.5 del PEI promueve la inclusión mediante Ajustes Razonables (PIAR) para garantizar acceso, permanencia y promoción sin discriminación, adaptando medios sin renunciar al desarrollo de las competencias.',
        retroalimentacion_distractores: 'La A evade el logro del RA; la B confunde igualdad formal con equidad accesible; la C traslada indebidamente la barrera al estudiante.'
      },
      {
        id: 'm3-q6',
        competencia: 'Diseño de tutores agénticos en el aula',
        afirmacion: 'Aplica los patrones Tool Use y Memoria (Lecciones 04 y 13) con sentido pedagógico.',
        evidencia: 'microsoft/ai-agents-for-beginners (Lecciones 04 y 13)',
        contexto: 'Un docente quiere que sus estudiantes cuenten con un agente tutor para practicar ejercicios de presupuestación. Quiere evitar dos fallos comunes: que el agente haga mal las sumas inventando números y que repita siempre las mismas explicaciones sin recordar en qué punto falló el estudiante.',
        pregunta: '¿Qué combinación de patrones de microsoft/ai-agents-for-beginners resuelve ambos problemas?',
        opciones: [
          'Aplicar únicamente Agentic RAG (Lección 05) sobre el syllabus del curso, dejando que el modelo de lenguaje realice las sumas en prosa dentro del chat.',
          'Combinar Tool Use (Lección 04, delegando cálculos a una función exacta) con Agent Memory (Lección 13, registrando errores previos para personalizar pistas).',
          'Configurar un patrón multiagente de tres asistentes sin herramientas externas que debatan entre sí cuál sería el resultado aproximado del presupuesto.',
          'Activar exclusivamente Planning Design (Lección 07) para listar pasos generales de presupuestación sin conservar el historial de intentos por estudiante.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'Los modelos de lenguaje no deben calcular cifras "de memoria": Tool Use delega la operación a código/herramientas precisas. Y Agent Memory permite recordar el progreso del estudiante para dar pistas adaptadas en lugar de repetir explicaciones genéricas.',
        retroalimentacion_distractores: 'La A mejora fuentes pero no resuelve el cálculo exacto ni la memoria; la C hace que varios modelos estimen sin calculadora; la D planifica pero olvida el avance individual.'
      }
    ]
  }
});
