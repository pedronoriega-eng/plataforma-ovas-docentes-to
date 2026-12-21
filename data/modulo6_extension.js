window.TO_OVA_MODULES = window.TO_OVA_MODULES || [];
window.TO_OVA_MODULES.push({
  id: 'm6-extension',
  order: 6,
  code: 'Módulo 6',
  title: 'Extensión, Proyección Social y Transferencia Tecnológica Regional',
  shortTitle: 'Extensión Social',
  badgeId: 'medalla-extension',
  duration: '45 min',
  icon: 'fa-globe-americas',
  accentColor: '#F39200',
  coverImage: 'assets/illustrations/m6_extension.jpg',
  heroSubtitle: 'Conecta el aula con Bucaramanga y el oriente colombiano mediante los 5 ejes de relacionamiento, graduados, educación continua y agentes en producción local o escalable.',
  sources: [
    'Proyecto Educativo Institucional (PEI pp. 15, 40, 46–47)',
    'Investigación_proyección Social institucional.html',
    'Gantt_Proyecto_Macro_Integrador.pdf',
    'PPT PROYECTO.pdf',
    'Acuerdo 01 de 2025 CESU'
  ],
  aiLessonsLinked: ['10-ai-agents-production', '14-microsoft-agent-framework', '15-browser-use', '16-deploying-scalable-agents', '17-creating-local-ai-agents'],
  apertura: {
    storyTitle: 'Cuando el examen final sí le sirve a alguien afuera del campus',
    storyText: 'En el barrio cercano a la Sede A (Calle 41 # 10-30, Bucaramanga), un pequeño taller lleva meses perdiendo pedidos por no ordenar sus inventarios ni su seguridad laboral. Cuando un curso transforma ese caso real en una consultoría acompañada, un taller abierto de educación continua o un prototipo tecnológico local, la universidad cumple su razón de ser. La extensión no es "hacer favores por fuera": es la prueba viva de que nuestro conocimiento mejora la vida en Santander.',
    reflectionPrompt: '¿Qué alianza con una empresa, escuela, junta comunal o egresado podría convertirse este semestre en un escenario real de aprendizaje para tus estudiantes?',
    objectives: [
      'Comprender el modelo de interacción entre eje interno y eje externo junto con los 5 ejes institucionales de Extensión y Proyección Social (PEI p. 40).',
      'Reconocer la función estratégica del programa de Graduados y la educación continua en la pertinencia laboral y el retorno curricular.',
      'Visualizar el cronograma de 24 semanas del Proyecto Macro Integrador para consolidar productos de Apropiación Social del Conocimiento (ASC).',
      'Elegir entre agentes locales (privacidad/bajo costo) y agentes escalables en producción (observabilidad/telemetría) según las lecciones 10, 14, 15, 16 y 17.'
    ],
    keyTakeaway: 'El impacto regional se mide cuando la comunidad usa, entiende y sostiene lo que construimos juntos.'
  },
  marco: {
    intro: 'Información extraída del PEI (Capítulos 3 y 4), el Gantt del Proyecto Macro Integrador y las lecciones finales de despliegue de microsoft/ai-agents-for-beginners.',
    cards: [
      {
        icon: 'fa-handshake',
        title: 'Doble Eje de Interacción',
        tag: 'PEI · p. 40',
        text: 'Articula un eje interno (docentes, egresados, estudiantes y colaboradores) con un eje externo (sectores de la economía y comunidades) mediante acciones académicas, culturales, científicas y de extensión.',
        sourceRef: 'Proyecto Educativo Institucional, p. 40'
      },
      {
        icon: 'fa-location-dot',
        title: 'Área de Influencia Regional',
        tag: 'PEI · 1.3',
        text: 'Con más de 23 años operando en la región, su influencia principal abarca el oriente colombiano y Bucaramanga, aportando en lo educativo, social, empresarial e investigativo.',
        sourceRef: 'Proyecto Educativo Institucional, p. 15'
      },
      {
        icon: 'fa-user-graduate',
        title: 'Graduados y Transición Laboral',
        tag: 'PEI · 4.4',
        text: 'Seguimiento real de desempeño laboral, tiempo de vinculación y relación trabajo-profesión. Antes de graduarse se ofrecen talleres de orientación laboral y trámites de licencias profesionales, además de participación en órganos de gobierno.',
        sourceRef: 'Proyecto Educativo Institucional, pp. 46–47'
      },
      {
        icon: 'fa-chalkboard',
        title: 'Educación Continua',
        tag: 'Eje Calidad de Vida',
        text: 'Diplomas, cursos cortos y actualizaciones para egresados y talento externo que mantienen vigentes las competencias frente a los cambios del sector productivo.',
        sourceRef: 'Proyecto Educativo Institucional, p. 40'
      },
      {
        icon: 'fa-calendar-check',
        title: 'Meta ASC por Programa',
        tag: 'Gantt Macro · 24 sem.',
        text: 'El cronograma institucional contempla socializaciones documentadas (≥3 jornadas con actas) y la meta de consolidar al menos 6 productos de Apropiación Social del Conocimiento (experiencias significativas) por programa.',
        sourceRef: 'Gantt_Proyecto_Macro_Integrador.pdf, p. 1'
      },
      {
        icon: 'fa-server',
        title: 'Agentes Locales vs. Nube',
        tag: 'Lecciones 16 y 17',
        text: 'Si una comunidad maneja datos sensibles o no tiene presupuesto continuo de nube, los agentes locales (Lección 17) resuelven la necesidad con privacidad. Para servicios públicos amplios se requieren agentes escalables con observabilidad (Lecciones 10 y 16).',
        sourceRef: 'microsoft/ai-agents-for-beginners (10, 16, 17)'
      }
    ],
    accordions: [
      {
        title: 'Los 5 ejes institucionales de Extensión y Proyección Social (PEI p. 40)',
        badge: 'Eje interno ↔ externo',
        body: '<ol style="margin-left:18px;line-height:1.7;"><li><strong>Solución de problemas:</strong> proyectos sociales, investigación aplicada y escenarios de práctica.</li><li><strong>Interacción con diferentes sectores:</strong> redes académicas y científicas, movilidad, internacionalización curricular y bilingüismo.</li><li><strong>Procesos para mejorar la calidad de vida:</strong> educación continua y oferta pertinente de pregrado y posgrado.</li><li><strong>Transformación de productos:</strong> proyectos de cooperación, innovación, consultorías y asesorías técnicas.</li><li><strong>Patrimonio cultural:</strong> investigación formativa, alianzas estratégicas y proyectos culturales.</li></ol>',
        sourceRef: 'Proyecto Educativo Institucional, p. 40'
      },
      {
        title: 'Articulación de áreas internas para que la extensión no quede sola',
        badge: 'PEI p. 40 · Gobierno',
        body: '<p>El modelo conecta a Vicerrectoría Académica y Administrativa, Coordinación de I+D+i, Bienestar Institucional, Coordinación de Graduados, Relacionamiento con el Sector Externo (nacional e internacional), Infraestructura Física y Tecnológica y Comunicaciones.</p>',
        sourceRef: 'Proyecto Educativo Institucional, pp. 7 y 40'
      }
    ]
  },
  multimedia: {
    timelineTitle: 'Ruta de 24 semanas del Proyecto Macro Integrador (ASC)',
    timeline: [
      { step: '01', title: 'Articulación de líneas', subtitle: 'Aprobación en Comité de Investigaciones', detail: 'Cruzar líneas de programa con las 3 líneas institucionales y emitir acta validada.' },
      { step: '02', title: 'Formalización CvLAC / GrupLAC', subtitle: 'Condición habilitante', detail: 'Registrar el proyecto macro y vincularlo al grupo COLLEGIUM.' },
      { step: '03', title: 'Mecanismos de trazabilidad', subtitle: 'Fichas, checklist SNCTI y evidencias', detail: 'Asegurar formatos claros de seguimiento en coordinación con Calidad.' },
      { step: '04', title: 'Socialización institucional', subtitle: '≥3 jornadas documentadas', detail: 'Encuentros con coordinadores, programas y semilleros con acta, lista y presentación.' },
      { step: '05', title: 'Experiencias Significativas como ASC', subtitle: '≥6 productos por programa', detail: 'Convocatoria anual y entrega de productos verificables que impacten el entorno regional.' }
    ],
    flipCards: [
      { icon: 'fa-eye', frontTitle: 'Observabilidad (Lección 10)', frontHint: 'Clic para revisar', backTitle: 'Agentes en producción', backText: 'Cuando un asistente sale hacia estudiantes o empresas, mide latencia, errores, costo y calidad de respuestas en vivo.' },
      { icon: 'fa-cubes', frontTitle: 'Marco de Agentes (Lección 14)', frontHint: 'Clic para revisar', backTitle: 'Arquitectura mantenible', backText: 'Estandariza herramientas, flujos y estado para que un prototipo de aula pueda escalar a un proyecto de extensión sin reescribirlo todo.' },
      { icon: 'fa-window-maximize', frontTitle: 'Agentes de navegador (Lección 15)', frontHint: 'Clic para revisar', backTitle: 'Automatización web con cautela', backText: 'Apoyan tareas repetitivas en portales web, pero exigen permisos limitados y aprobación humana antes de acciones irreversibles.' },
      { icon: 'fa-microchip', frontTitle: 'Agentes Locales (Lección 17)', frontHint: 'Clic para revisar', backTitle: 'Soberanía y costo cero', backText: 'Corren modelos ligeros en el equipo local: gran opción para pymes, colegios rurales o datos protegidos por Habeas Data.' }
    ],
    imageGallery: [],
    interactiveDiagram: {
      title: 'Diagrama interactivo: Los 5 Ejes de Extensión y Despliegue Territorial',
      instructions: 'Explora los 4 nodos numerados y resuelve los dos casos MBE de proyección social y despliegue agéntico.',
      svgKey: 'diag-m6',
      hotspots: [
        { id: 'm6-hs1', x: 5, y: 25, label: 'Eje 1: Solución de problemas', text: 'Articula proyectos sociales, investigación aplicada y prácticas profesionales para atender necesidades concretas del oriente colombiano.' },
        { id: 'm6-hs2', x: 43, y: 25, label: 'Eje 3: Calidad de vida y Graduados', text: 'Impulsa educación continua, talleres de inserción laboral y trámites de licencias en últimos semestres, además de participación de graduados en órganos de gobierno.' },
        {
          id: 'm6-hs3', x: 62, y: 25, label: 'Eje 4: Transformación de productos',
          text: 'Acompaña a empresas y pymes mediante consultorías, asesorías técnicas y proyectos de cooperación e innovación.',
          check: {
            context: 'Docentes y estudiantes de últimos semestres suscriben una alianza con doce panaderías de Bucaramanga para rediseñar su control de mermas y ofrecer asesoría técnica en costos de producción.',
            question: 'Al clasificar esta alianza en el modelo de Extensión y Proyección Social del PEI (p. 40), ¿en cuál eje encaja con mayor precisión?',
            options: [
              'Procesos para mejorar la calidad de vida, porque capacita indirectamente a los trabajadores del barrio.',
              'Transformación de productos, que agrupa proyectos de cooperación, innovación, consultorías y asesorías técnicas.',
              'Interacción con diferentes sectores, enfocado en movilidad académica, bilingüismo y redes científicas.',
              'Patrimonio cultural, dado que rescata oficios tradicionales de panadería propios de Santander.'
            ],
            correct: 1,
            feedbackOk: 'Exacto: la página 40 del PEI agrupa consultorías, asesorías técnicas e innovación productiva bajo Transformación de productos.',
            feedbackRetry: 'Aunque los otros ejes también existen en el PEI (p. 40), las consultorías y asesorías técnicas para pymes pertenecen a Transformación de productos.'
          }
        },
        {
          id: 'm6-hs4', x: 5, y: 66, label: 'Agente local vs. agente en nube',
          text: 'Cuando una fundación rural tiene baja conectividad o maneja datos sensibles, un agente local (Lección 17) protege la privacidad y opera sin costo mensual de API.',
          check: {
            context: 'Una asociación campesina de una vereda santandereana solicita apoyo para organizar historias de beneficiarios y fichas de cultivo. Solo tiene señal móvil intermitente, cero presupuesto para APIs y maneja datos personales bajo Ley 1581.',
            question: 'Desde la perspectiva de transferencia tecnológica responsable (Lecciones 16 y 17), ¿qué arquitectura debe proponerse?',
            options: [
              'Un agente escalable en nube pública con telemetría en tiempo real para garantizar respaldo automático.',
              'Un agente de navegador (CUA) conectado a formularios externos en la web para sincronizar datos cada hora.',
              'Un agente local ejecutado en el equipo de la asociación, operando sin conexión continua, sin costos de API y resguardando datos.',
              'Un asistente multiagente en la nube con acceso abierto, reduciendo el número de preguntas diarias para bajar costos.'
            ],
            correct: 2,
            feedbackOk: 'Muy bien: adaptar la arquitectura a la conectividad real, el presupuesto y la Ley 1581 hace sostenible la proyección social.',
            feedbackRetry: 'Las opciones en nube o de navegador fallan sin internet estable y exponen datos sensibles o generan costos que la comunidad no puede asumir.'
          }
        }
      ]
    },
    video: {
      title: 'Cápsula SCORM: Proyección social en Santander y transferencia tecnológica',
      duration: '3 min interactivos · Voz neural es-CO',
      description: 'Cápsula audiovisual en español de Colombia sobre los 5 ejes de extensión, graduados, metas ASC y despliegue seguro de agentes, con dos pausas MBE.',
      scriptScenes: [
        { time: '00:00', title: 'Del salón de clase a la realidad santandereana', narration: 'Con más de veintitrés años en Bucaramanga y el oriente colombiano, nuestra extensión conecta el eje interno con el sector productivo y las comunidades a través de cinco ejes claros.', visualNote: 'Cinco ejes del PEI (p. 40) conectados con Santander.', image: 'assets/illustrations/m6_extension.jpg', audio: 'assets/audio/m6_s0.mp3' },
        { time: '00:45', title: 'Graduados como puente vivo', narration: 'El vínculo con los graduados no termina en la entrega del título. Incluye talleres previos de inserción laboral, educación continua y su voz activa en comités para mantener vigente el currículo.', visualNote: 'Sección 4.4 del PEI: seguimiento laboral y retorno curricular.', image: 'assets/illustrations/hero_docente_to.jpg', audio: 'assets/audio/m6_s1.mp3' },
        { time: '01:30', title: 'Medir antes de entregar a la comunidad', narration: 'Un prototipo que funcionó dos veces en clase todavía no está listo para el público. Antes de transferirlo, aplica observabilidad: mide fallos, costos y deja siempre un canal de atención humana.', visualNote: 'Observabilidad y evaluación en producción (Lección 10).', image: 'assets/illustrations/m7_agentes_ia.jpg', audio: 'assets/audio/m6_s2.mp3' },
        { time: '02:15', title: 'Tecnología local para territorio real', narration: 'Cuando trabajas con veredas, pymes o datos protegidos por la Ley 1581, los agentes locales te permiten transferir soluciones útiles sin depender de pagos mensuales en la nube.', visualNote: 'Agentes locales (Lección 17) al servicio de la región.', image: 'assets/illustrations/m6_extension.jpg', audio: 'assets/audio/m6_s3.mp3' }
      ],
      checkpoints: [
        {
          id: 'm6-cp1',
          afterScene: 1,
          context: 'Al cierre del semestre, un programa reporta haber cumplido su meta de Apropiación Social del Conocimiento (ASC) presentando fotos de una charla con egresados, sin actas de socialización, sin listas de asistencia y con solo dos experiencias sistematizadas.',
          question: 'Al contrastar ese reporte con el Gantt del Proyecto Macro Integrador, ¿qué exigencia verificable está incumpliendo el programa?',
          options: [
            'La exigencia de documentar al menos 3 socializaciones (acta, asistencia y presentación) y consolidar mínimo 6 productos ASC por programa.',
            'El requisito de publicar los resultados de la charla en una revista indexada internacional antes de reportarla en extensión.',
            'La obligación de separar el seguimiento de graduados de los comités curriculares para evitar conflictos de interés.',
            'La condición de reemplazar las experiencias significativas por diplomas de educación continua certificados con entidades externas.'
          ],
          correct: 0,
          feedbackOk: 'Exacto: el Gantt exige trazabilidad completa —mínimo 3 socializaciones documentadas y 6 productos ASC (experiencias significativas) por programa.',
          feedbackRetry: 'Revisa los hitos concretos del Gantt Macro Integrador: se requieren actas de ≥3 socializaciones y ≥6 productos de ASC por programa.'
        },
        {
          id: 'm6-cp2',
          afterScene: 3,
          context: 'Un semillero crea un asistente web de orientación tributaria para tenderos de Bucaramanga. Tras responder bien dos pruebas en clase, proponen abrir el enlace al público esa misma tarde sin tablero de errores, sin tope de costos y sin correo de derivación a un docente contador.',
          question: 'Según la Lección 10 (Agentes en producción), ¿qué salvaguarda crítica debe implementarse antes del lanzamiento público?',
          options: [
            'Cambiar el modelo por uno de mayor creatividad para que responda incluso consultas legales fuera del alcance tributario.',
            'Limitar el asistente a horario nocturno para reducir el tráfico concurrente sin necesidad de métricas de calidad.',
            'Incorporar observabilidad (registro de errores y costos), evaluación continua y un canal claro de escalamiento humano.',
            'Eliminar el historial de consultas de los tenderos para evitar que la institución asuma responsabilidad por las respuestas.'
          ],
          correct: 2,
          feedbackOk: 'Muy bien: en producción con comunidad siempre se monitorea calidad, costo y derivación oportuna a una persona real.',
          feedbackRetry: 'Abrir un asistente al público sin observabilidad, control de costos ni escalamiento humano expone a la comunidad a orientaciones erróneas.'
        }
      ]
    }
  },
  laboratorio: {
    title: 'Laboratorio de proyección social y transferencia tecnológica',
    intro: 'Elige un eje institucional del PEI y el nivel de sensibilidad de datos para definir la mejor ruta de impacto regional y despliegue de agente.',
    aiConnection: [
      { lesson: 'Lección 10 · Agentes en producción', concept: 'Observabilidad y evaluación', teacherUse: 'Monitorear calidad, errores y costos antes de entregar un agente de asesoría a una pyme o comunidad.' },
      { lesson: 'Lección 14 · Marco de trabajo de agentes', concept: 'Componentes modulares', teacherUse: 'Convertir proyectos destacados de clase en soluciones reutilizables de educación continua o consultoría.' },
      { lesson: 'Lección 15 · Agentes de navegador', concept: 'Interacción web controlada', teacherUse: 'Apoyar pruebas controladas de accesibilidad y verificación de portales web institucionales.' },
      { lesson: 'Lección 16 · Agentes escalables', concept: 'Despliegue en nube', teacherUse: 'Atender picos de demanda en ferias de egresados, convocatorias o cursos masivos abiertos.' },
      { lesson: 'Lección 17 · Agentes de IA locales', concept: 'Modelos locales', teacherUse: 'Llevar soluciones de IA sin costo de API y con máxima privacidad a organizaciones santandereanas.' }
    ],
    simulatorId: 'sim-m6'
  },
  evaluacion: {
    passingScorePct: 80,
    intro: 'Seis casos sobre los 5 ejes de extensión, el programa de graduados, el Gantt Macro Integrador y el despliegue responsable de agentes. Aprueba con 80% (5/6) para ganar Conector Social.',
    questions: [
      {
        id: 'm6-q1',
        competencia: 'Alineación a ejes de proyección social',
        afirmacion: 'Clasifica correctamente una iniciativa externa dentro de los cinco ejes institucionales del PEI.',
        evidencia: 'PEI (p. 40, cinco ejes de relacionamiento)',
        contexto: 'La Tecnológica del Oriente firma un convenio con una asociación de panaderías de Bucaramanga para ofrecer asesoría técnica, rediseño de procesos y un prototipo de control de costos que mejore sus productos.',
        pregunta: '¿Con cuál de los cinco ejes institucionales definidos en el PEI se corresponde principalmente esta iniciativa?',
        opciones: [
          'Transformación de productos, que agrupa proyectos de cooperación, innovación, consultorías y asesorías técnicas con el sector productivo.',
          'Patrimonio cultural, orientado principalmente a investigación formativa en arte, creación cultural y preservación de memorias comunitarias.',
          'Procesos para mejorar la calidad de vida, enfocado en cursos de educación continua y oferta de pregrado o posgrado pertinente.',
          'Interacción con diferentes sectores, dedicado a movilidad académica, bilingüismo e internacionalización curricular en redes.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'La página 40 del PEI define expresamente el eje "Transformación de productos" para proyectos de cooperación, innovación, consultorías y asesorías técnicas con el sector externo.',
        retroalimentacion_distractores: 'Las opciones B, C y D sí son ejes reales del PEI (p. 40), pero atienden respectivamente cultura/memoria, educación continua y movilidad/redes.'
      },
      {
        id: 'm6-q2',
        competencia: 'Gestión estratégica de graduados',
        afirmacion: 'Reconoce el doble propósito del programa de graduados (acompañamiento laboral y mejora curricular).',
        evidencia: 'PEI (sección 4.4, pp. 46–47)',
        contexto: 'Un programa solo llama a sus egresados para enviarles publicidad de posgrados, pero no rastrea cuánto tardan en emplearse, no realiza talleres para estudiantes de último semestre ni escucha sus aportes en comités.',
        pregunta: 'A la luz de la sección 4.4 del PEI, ¿qué dimensiones clave está desaprovechando el programa?',
        opciones: [
          'Únicamente la actualización comercial de bases de datos para aumentar la matrícula en cursos cortos y diplomados de educación continua.',
          'El diseño de sanciones administrativas para quienes no respondan encuestas semestrales del Observatorio Laboral para la Educación.',
          'El seguimiento laboral, los talleres previos de inserción y licencias en últimos semestres, y su participación en órganos de gobierno para mejorar el currículo.',
          'La sustitución de las prácticas profesionales de pregrado por jornadas informativas exclusivas con directores administrativos.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'La sección 4.4 del PEI define el seguimiento al desempeño laboral, los talleres de inmersión y licencias profesionales en últimos semestres y la participación de graduados en órganos institucionales.',
        retroalimentacion_distractores: 'La A reduce el programa a mercadeo; la B inventa sanciones inexistentes; la D confunde orientación laboral con reemplazo de prácticas.'
      },
      {
        id: 'm6-q3',
        competencia: 'Planeación de apropiación social (ASC)',
        afirmacion: 'Interpreta los hitos verificables del Gantt del Proyecto Macro Integrador.',
        evidencia: 'Gantt_Proyecto_Macro_Integrador.pdf (p. 1)',
        contexto: 'Un equipo docente afirma que ya cumplió la meta anual de Apropiación Social del Conocimiento (ASC) porque realizó una charla informal sin acta, sin lista de asistencia y sin sistematizar experiencias significativas.',
        pregunta: 'Según los criterios verificables del Gantt Macro Integrador, ¿qué le falta para validar la meta?',
        opciones: [
          'Realizar una segunda charla similar en modalidad virtual sin levantar acta, sumando dos eventos informales como soporte de apropiación social.',
          'Reemplazar las experiencias significativas del programa por reportes financieros entregados únicamente al Comité de Planeación Financiera.',
          'Desvincular el proyecto del grupo COLLEGIUM en GrupLAC para permitir que cada charla se reporte como un proyecto independiente.',
          'Documentar al menos 3 socializaciones (acta, asistencia y presentación) y consolidar mínimo 6 productos de ASC (experiencias significativas) por programa.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'El Gantt exige soportes verificables: actas y asistencias en ≥3 socializaciones institucionales y ≥6 productos de ASC (experiencias significativas) por programa definidos en cada vigencia.',
        retroalimentacion_distractores: 'La A mantiene la falta de trazabilidad; la B cambia el objeto evaluado; la C contradice el requisito habilitante de vincularlo a COLLEGIUM.'
      },
      {
        id: 'm6-q4',
        competencia: 'Despliegue local vs. nube en territorio',
        afirmacion: 'Aplica la Lección 17 de microsoft/ai-agents-for-beginners para resolver restricciones de conectividad y privacidad.',
        evidencia: 'microsoft/ai-agents-for-beginners (Lección 17) + Ley 1581',
        contexto: 'Un proyecto de extensión apoya a una fundación comunitaria rural con acceso intermitente a internet, presupuesto cero para APIs mensuales y datos sensibles de beneficiarios.',
        pregunta: '¿Qué estrategia de despliegue agéntico resulta más pertinente y ética?',
        opciones: [
          'Desplegar un agente escalable en nube pública (Lección 16) de pago por consulta, asumiendo que la fundación podrá costear conectividad permanente.',
          'Diseñar un agente local (Lección 17) con un modelo ligero ejecutado en el equipo de la fundación para operar offline, a bajo costo y con resguardo de datos.',
          'Implementar un agente de navegador (Lección 15) que dependa de portales externos en línea para procesar las historias de los beneficiarios.',
          'Limitar el proyecto a un tablero de observabilidad (Lección 10) en la nube antes de contar con un agente funcional o conectividad estable en la zona.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'La Lección 17 aborda justamente los agentes locales para escenarios donde importan la privacidad, la autonomía offline y el control de costos en territorio.',
        retroalimentacion_distractores: 'La A y la C dependen de conectividad continua y exponen datos/costos; la D antepone telemetría en nube a una necesidad local sin conexión.'
      },
      {
        id: 'm6-q5',
        competencia: 'Calidad y observabilidad en producción',
        afirmacion: 'Aplica la Lección 10 antes de entregar soluciones agénticas a usuarios externos.',
        evidencia: 'microsoft/ai-agents-for-beginners (Lección 10)',
        contexto: 'Un semillero crea un asistente de orientación tributaria para emprendedores. Funcionó bien en dos preguntas de prueba durante la sustentación y quieren publicarlo de inmediato en la página web abierta sin métricas, registros de error ni vía de contacto humano.',
        pregunta: 'Según la Lección 10 (Agentes en producción: observabilidad y evaluación), ¿qué riesgo crítico se está ignorando?',
        opciones: [
          'La ausencia de evaluación continua, registro de errores/alucinaciones, control de costos y escalamiento humano cuando una consulta supere al agente.',
          'La imposibilidad de usar Microsoft Agent Framework (Lección 14) en proyectos que hayan superado exitosamente dos preguntas de demostración.',
          'El incumplimiento de la relación crediticia 1:2 establecida para prácticas presenciales en el documento de Organización Académica institucional.',
          'La prohibición legal de publicar orientaciones educativas en portales web institucionales cuando participan estudiantes de semillero.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'Un agente en producción debe ser observable: registrar desempeño, fallos, consumo y respuestas con evaluación continua, además de ofrecer derivación clara a un profesional humano.',
        retroalimentacion_distractores: 'La B inventa una limitación de MAF; la C aplica un criterio curricular ajeno; la D plantea una prohibición inexistente.'
      },
      {
        id: 'm6-q6',
        competencia: 'Seguridad en agentes de navegador (CUA)',
        afirmacion: 'Aplica criterios prudentes al usar agentes que interactúan con interfaces web (Lección 15).',
        evidencia: 'microsoft/ai-agents-for-beginners (Lección 15) + Lección 06',
        contexto: 'En una práctica de extensión empresarial se propone usar un agente de uso de navegador (CUA) para llenar formularios de trámites externos usando la cuenta bancaria y claves del propietario del negocio sin confirmación previa.',
        pregunta: '¿Cuál es la recomendación correcta basada en las lecciones 06 y 15?',
        opciones: [
          'Permitir que el agente complete el trámite completo y autorice pagos menores sin supervisión para validar su desempeño real en producción.',
          'Delegar el almacenamiento de las credenciales bancarias en un segundo agente conectado por protocolo A2A sin controles de aprobación humana.',
          'Restringir el agente a borradores y lectura no sensible, excluyendo credenciales críticas y exigiendo aprobación humana ante envíos irreversibles.',
          'Ejecutar el navegador automatizado en modo incógnito, considerando que ocultar el historial evita los riesgos de acciones no autorizadas.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'Los agentes de navegador (CUA) son potentes para automatizar flujos de apoyo, pero deben operar con privilegios mínimos, sin exponer credenciales críticas y con confirmación humana ante acciones irreversibles.',
        retroalimentacion_distractores: 'La A y la B habilitan fraude o errores irreversibles sin control humano; la D confunde privacidad local del historial con seguridad transaccional.'
      }
    ]
  }
});
