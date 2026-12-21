window.TO_OVA_MODULES = window.TO_OVA_MODULES || [];
window.TO_OVA_MODULES.push({
  id: 'm1-institucional',
  order: 1,
  code: 'Módulo 1',
  title: 'Identidad, Gobierno y Estatuto Docente',
  shortTitle: 'Institucional',
  badgeId: 'medalla-institucional',
  duration: '45 min',
  icon: 'fa-landmark',
  accentColor: '#F39200',
  coverImage: 'assets/illustrations/m1_institucional.jpg',
  heroSubtitle: 'Conoce la historia, la misión, el gobierno colegiado, el Estatuto Docente y el uso cotidiano del sistema académico IFT-10-00.',
  sources: [
    'Proyecto Educativo Institucional (PEI)',
    'Estatuto Docente (Actualización 2023)',
    'Mecanismos de Selección y Evaluación',
    'Lineamientos de Contratación Docente (Dic. 2025)',
    'Rúbrica de Evaluación Docente',
    'Instructivos IFT-09-00 e IFT-10-00'
  ],
  aiLessonsLinked: ['01-intro-to-ai-agents', '06-building-trustworthy-agents'],
  apertura: {
    storyTitle: 'Lunes 7:45 a. m. — Tu primer encuadre pedagógico',
    storyText: 'Abres el aula. Veintiocho estudiantes esperan el syllabus, las fechas de corte y saber qué ocurre si alguno falta a una evaluación. Un colega te dice al pasar: "Mira, eso del PEI y el Estatuto es puro papel para las visitas del Ministerio". Pero en diez minutos te toca responder una pregunta real sobre derechos estudiantiles, propiedad intelectual de una guía que escribiste y cuándo se cierra el sistema de notas IFT-10-00. Ahí es cuando el reglamento deja de ser PDF y se vuelve respaldo para tu criterio.',
    reflectionPrompt: 'Cuando un estudiante o un coordinador cuestiona una decisión tuya en el curso, ¿a qué documento interno acudes primero para sostenerla con calma y justicia?',
    objectives: [
      'Reconocer la identidad de la Tecnológica del Oriente: misión, visión 2027, lema Aprender a convertirse, valores de Adela Cortina y significado de sus símbolos.',
      'Diferenciar los órganos colegiados de gobierno y el rol que juegan los docentes en comités curriculares, de autoevaluación, permanencia e investigación.',
      'Aplicar el Estatuto Docente (derechos, deberes, evaluación 360° y escalafón) y la rúbrica oficial de vinculación docente.',
      'Manejar con seguridad los instructivos del sistema académico (IFT-10-00) y los límites éticos al apoyar la gestión académica con agentes de IA.'
    ],
    keyTakeaway: 'Conocer las reglas de casa no te encierra en trámites: protege tu libertad de cátedra, tu propiedad intelectual y tu relación con los estudiantes.'
  },
  marco: {
    intro: 'Los siguientes referentes provienen directamente del PEI, el Estatuto Docente (actualización 2023), los lineamientos de vinculación docente (diciembre de 2025) y el instructivo operativo IFT-10-00.',
    cards: [
      {
        icon: 'fa-compass',
        title: 'Misión y Modelo Pedagógico',
        tag: 'PEI · 1.6.2',
        text: 'Formar integralmente en las dimensiones cognitiva, emocional y praxeológica mediante el modelo "Formación en Contextos de Aplicación", conectando el conocimiento con problemas reales bajo principios humanísticos y de responsabilidad social y ambiental.',
        sourceRef: 'Proyecto Educativo Institucional, p. 20'
      },
      {
        icon: 'fa-eye',
        title: 'Visión 2027 y Lema',
        tag: 'PEI · 1.6.3–1.6.4',
        text: 'La institución proyecta ser reconocida a nivel nacional hacia 2027 por contar con programas acreditados. Su lema colectivo, adoptado en el Plan Estratégico 2021–2025, es "Aprender a convertirse".',
        sourceRef: 'Proyecto Educativo Institucional, pp. 20–21'
      },
      {
        icon: 'fa-heart',
        title: 'Valores (Adela Cortina)',
        tag: 'PEI · 1.5',
        text: 'Tres valores sostienen la cultura académica: Responsabilidad (frente al conocimiento y al desarrollo sostenible), Igualdad (acceso equitativo y justo) y Respeto Activo (comprender al otro y ayudarle a avanzar en su proyecto de vida).',
        sourceRef: 'Proyecto Educativo Institucional, p. 17'
      },
      {
        icon: 'fa-gem',
        title: 'El Anillo, la Esmeralda y la U',
        tag: 'PEI · 1.6.1',
        text: 'Adoptado en 2008, el logo une una U naranja (alegría, creatividad, universidad) y un anillo negro con esmeralda verde que recuerda el origen institucional junto al sector joyero de Santander. La bandera (2012) añade el blanco por la paz.',
        sourceRef: 'Proyecto Educativo Institucional, pp. 18–19'
      },
      {
        icon: 'fa-balance-scale',
        title: 'Evaluación Docente 360°',
        tag: 'Estatuto · Art. 15',
        text: 'Combina tres miradas: Autoevaluación del propio profesor, Coevaluación del líder de área (visita al aula, seguimiento y encuesta) y Heteroevaluación realizada por los estudiantes dentro de cada asignatura.',
        sourceRef: 'Estatuto Docente 2023, p. 12'
      },
      {
        icon: 'fa-laptop',
        title: 'Sistema Académico IFT-10-00',
        tag: 'Operación',
        text: 'El portal docente (acceso por "Servidor de Notas") integra Inicio, Grupos, Notas y Actividades. Si pasa la fecha límite del corte, los campos se bloquean; si el estudiante no presenta habilitación se registra la letra "N".',
        sourceRef: 'IFT-10-00, pp. 2–4'
      }
    ],
    accordions: [
      {
        title: 'Órganos colegiados de gobierno y participación docente',
        badge: 'PEI Cap. 2 · Estatuto Cap. III',
        body: '<p>La Asamblea General de Corporados es la máxima instancia de vigilancia y control (estatutos ratificados mediante Resolución 4838 del 22 de diciembre de 2004). El Consejo Superior traza las políticas generales y el Código de Buen Gobierno orienta la rendición de cuentas.</p><p style="margin-top:8px;">Los profesores tienen voz en el Consejo Superior y el Consejo Académico, además de liderar comités curriculares, de autoevaluación, de permanencia, de investigaciones y de relación con el sector externo (Art. 6 a 10 del Estatuto). Para postularse al Consejo Académico se exige evaluación docente igual o superior a "alto grado" y no registrar sanciones disciplinarias.</p>',
        sourceRef: 'PEI pp. 22–26; Estatuto Docente pp. 7–8'
      },
      {
        title: 'Derechos, deberes y contratación (Art. 1, 2, 3 y 14)',
        badge: 'Estatuto Docente',
        body: '<p><strong>Derechos clave (Art. 1):</strong> condiciones laborales respetuosas de la ley colombiana, acceso a capacitación dentro de la Política de Cualificación Docente y respeto por la propiedad intelectual, cultural o industrial de sus obras.</p><p style="margin-top:8px;"><strong>Deberes esenciales (Art. 2):</strong> apropiar el PEI y el PEP, socializar el syllabus dejando evidencia del encuadre pedagógico, cumplir horas sincrónicas y asincrónicas, asistir a comités y entregar calificaciones e informes dentro del calendario.</p><p style="margin-top:8px;"><strong>Modalidades de vínculo (Art. 14):</strong> contrato a término indefinido, término fijo (inferior a un año) y ocasional o temporal; según dedicación existen docentes permanentes (Tiempo Completo 40 h / Medio Tiempo 20 h) y ocasionales (hora cátedra y servicio profesional).</p>',
        sourceRef: 'Estatuto Docente 2023, pp. 5–7, 11'
      },
      {
        title: 'Escalafón docente y categorías (Art. 21 a 25)',
        badge: 'SIAC / SNACES',
        body: '<p>El escalafón valora formación académica, experiencia profesional y docente, producción en investigación/innovación/creación, formación continuada, resultados de evaluación y permanencia. Entre las categorías reguladas:</p><ul style="margin-left:18px;margin-top:6px;"><li><strong>Docente con requisitos iniciales:</strong> al menos 1 año de experiencia docente en educación superior, 20 horas de actualización pedagógica y producción académica.</li><li><strong>Profesor Asistente (Art. 24):</strong> pregrado, especialización, 2 años laborales en sector productivo, 2 años docentes, producción académica, lengua extranjera mínimo A2 y valoración promedio "alto grado" si ya está vinculado.</li><li><strong>Profesor Asociado (Art. 25):</strong> pregrado, maestría o doctorado, 3 años en sector productivo y 4 años de docencia en educación superior.</li></ul>',
        sourceRef: 'Estatuto Docente 2023, pp. 14–15'
      },
      {
        title: 'Rúbrica oficial de selección y vinculación docente',
        badge: 'Dic. 2025 · 100 %',
        body: '<p>Para evitar decisiones subjetivas, el Comité de Selección evalúa cinco criterios ponderados:</p><ul style="margin-left:18px;margin-top:6px;"><li>Formación académica: <strong>25 %</strong> (verificación de títulos).</li><li>Experiencia profesional y/o docente: <strong>25 %</strong> (hoja de vida y certificados).</li><li>Competencias pedagógicas: <strong>20 %</strong> (clase demostrativa y entrevista).</li><li>Competencias tecnológicas: <strong>15 %</strong> (uso de LMS y recursos digitales).</li><li>Competencias investigativas: <strong>15 %</strong> (producción y proyectos).</li></ul>',
        sourceRef: '2. Criterios y Rúbrica de Evaluación Docente.pdf, p. 1'
      }
    ]
  },
  multimedia: {
    timelineTitle: 'Hitos institucionales y recorrido del docente',
    timeline: [
      { step: '1998', title: 'Resolución 2680 (5 de agosto)', subtitle: 'Origen reconocido por Mineducación', detail: 'La institución queda registrada bajo inspección y vigilancia del Ministerio de Educación Nacional, respondiendo inicialmente a la cualificación del talento santandereano.' },
      { step: '2004', title: 'Ratificación de estatutos', subtitle: 'Resolución 4838 de diciembre de 2004', detail: 'Mineducación ratifica los estatutos que consagran la Asamblea General de Corporados como máxima autoridad de vigilancia y control.' },
      { step: '2008', title: 'Primer PEI y emblema del anillo', subtitle: 'Identidad gráfica institucional', detail: 'Se adopta el símbolo de la U naranja con el anillo y la esmeralda verde como homenaje al sector joyero de Santander. En 2012 se adopta la bandera tricolor (naranja, blanco, verde).' },
      { step: '2023', title: 'Actualización del Estatuto Docente', subtitle: 'Carrera, 360° y escalafón', detail: 'Se consolidan derechos, deberes, participación en comités, evaluación 360° y categorías del escalafón alineadas al SIAC.' },
      { step: '2027', title: 'Horizonte de Visión', subtitle: 'Programas acreditados', detail: 'Consolidación nacional con programas acreditados en alta calidad bajo el lema "Aprender a convertirse".' }
    ],
    flipCards: [
      { icon: 'fa-palette', frontTitle: 'Franja Naranja', frontHint: 'Toca para ver su sentido en la bandera', backTitle: 'Trabajo en equipo', backText: 'Representa la colaboración mutua y el reconocimiento de las potencialidades de cada persona para construir y transferir conocimiento (PEI, p. 19).' },
      { icon: 'fa-dove', frontTitle: 'Franja Blanca', frontHint: 'Toca para ver su sentido en la bandera', backTitle: 'Paz y humanidad', backText: 'Rinde homenaje a la paz y al encuentro humano por encima de las diferencias en el proceso educativo (PEI, p. 19).' },
      { icon: 'fa-leaf', frontTitle: 'Franja Verde', frontHint: 'Toca para ver su sentido en la bandera', backTitle: 'Esmeralda y sostenibilidad', backText: 'Evoca la piedra esmeralda en manos del artesano y el compromiso institucional con el desarrollo sostenible (PEI, p. 19).' },
      { icon: 'fa-user-check', frontTitle: 'Principio de Mérito', frontHint: 'Toca para revisar vinculación docente', backTitle: 'Igualdad sin discriminación', backText: 'La contratación docente prohíbe discriminaciones por género, edad, etnia, ideología o discapacidad y se decide por capacidad académica y ética.' }
    ],
    imageGallery: [
      { src: 'assets/logo_oficial.png', caption: 'Emblema oficial de la Tecnológica del Oriente: la U naranja (educación superior y calidez) y el anillo con esmeralda verde.', credit: 'Archivo oficial local · PEI 1.6.1.1' },
      { src: 'assets/header_institucional.png', caption: 'Membrete oficial con el sello Vigilada Mineducación y la Resolución 2680 del 5 de Agosto de 1998.', credit: 'Identidad institucional TO' }
    ],
    interactiveDiagram: {
      title: 'Mapa interactivo: Gobierno Colegiado, Estatuto e IFT-10-00',
      instructions: 'Explora los cuatro nodos numerados en las esquinas del diagrama y supera los dos contrastes MBE para avanzar.',
      svgKey: 'diag-m1',
      hotspots: [
        { id: 'm1-hs1', x: 66, y: 24, label: 'Asamblea General y Consejo Superior', text: 'La Asamblea General de Corporados es la máxima instancia de vigilancia y control (Resolución 4838 de 2004). El Consejo Superior traza las políticas generales y el Código de Buen Gobierno orienta la rendición de cuentas.' },
        {
          id: 'm1-hs2', x: 31, y: 52, label: 'Consejo Académico y comités', text: 'Los profesores tienen representación activa en el Consejo Académico y en comités curriculares, de autoevaluación, permanencia e investigación.',
          check: {
            context: 'Una docente con maestría y un año de vinculación obtuvo valoración "satisfactoria" (inferior a alto grado) y nunca ha sido sancionada. Desea postularse como representante docente al Consejo Académico.',
            question: 'Con base en el Estatuto Docente (Parágrafo 1), ¿qué condición determina su elegibilidad?',
            options: [
              'Puede inscribirse como suplente mientras completa dos años de antigüedad en comités curriculares.',
              'Debe alcanzar primero una evaluación docente igual o superior a "alto grado", además de mantener cero sanciones.',
              'Queda habilitada automáticamente por contar con título de posgrado y ausencia de faltas disciplinarias.',
              'Solo puede postularse si renuncia a su participación en el comité de autoevaluación del programa.'
            ],
            correct: 1,
            feedbackOk: 'Análisis preciso: el Parágrafo 1 exige simultáneamente valoración igual o superior a "alto grado" y no registrar sanciones disciplinarias.',
            feedbackRetry: 'Revisa los dos requisitos acumulativos del Parágrafo 1: ausencia de sanciones y evaluación mínima en "alto grado" (no basta "satisfactoria").'
          }
        },
        { id: 'm1-hs3', x: 62, y: 52, label: 'Evaluación 360° y Escalafón', text: 'La evaluación combina autoevaluación, coevaluación del líder de área y heteroevaluación estudiantil. En vinculación, la rúbrica pondera 25 % formación, 25 % experiencia, 20 % pedagogía, 15 % tecnología y 15 % investigación.' },
        {
          id: 'm1-hs4', x: 93, y: 52, label: 'Sistema IFT-10-00 y supervisión humana', text: 'El encuadre pedagógico y las notas oportunas son deberes expresos. Si un estudiante no presenta habilitación se marca "N", siempre bajo criterio humano.',
          check: {
            context: 'Un estudiante habilita una materia pero no asiste al examen programado. Dos días después vence el plazo del corte en IFT-10-00 y el docente no registró ninguna novedad.',
            question: '¿Qué combinación refleja el procedimiento correcto según el manual IFT-10-00?',
            options: [
              'Dejar el campo en blanco para que el sistema asigne 0.0 automáticamente al finalizar el semestre.',
              'Ingresar al módulo de Actividades para reabrir el corte y escribir "0.0" en la casilla de habilitación.',
              'Solicitar trámite institucional de apertura porque el corte se bloqueó al vencer, y registrar la letra "N" para no presentado.',
              'Reportar la inasistencia por correo a Bienestar para que reemplace el acta en el servidor de notas.'
            ],
            correct: 2,
            feedbackOk: 'Exacto: IFT-10-00 bloquea el corte al vencer el plazo y establece la letra "N" (no un vacío ni 0.0 manual) cuando el estudiante no se presenta a habilitar.',
            feedbackRetry: 'Contrasta dos reglas de IFT-10-00: al vencer el plazo los campos se bloquean y la no presentación a habilitación se registra con la letra "N".'
          }
        }
      ]
    },
    video: {
      title: 'Cápsula SCORM: Identidad institucional, Estatuto Docente y límites de la IA',
      duration: '1 min 45 s · Locución neuronal Colombia',
      description: 'Escucha la cápsula completa con voz neuronal colombiana. El reproductor bloqueará el avance en dos pausas de análisis MBE hasta que sustentes la respuesta correcta.',
      scriptScenes: [
        { time: '00:00', title: 'Del reglamento al salón de clase', narration: 'El PEI y el Estatuto Docente no están guardados para las visitas externas. Te respaldan cuando haces el encuadre pedagógico, proteges tu propiedad intelectual y registras notas en IFT-10-00.', visualNote: 'Encuadre pedagógico y syllabus socializado desde la primera sesión.', image: 'assets/illustrations/m1_institucional.jpg', audio: 'assets/audio/m1_s0.mp3' },
        { time: '00:26', title: 'Valores de Adela Cortina en acción', narration: 'Responsabilidad, Igualdad y Respeto Activo cobran vida cuando escuchas una excusa verificable de un estudiante que trabaja turnos nocturnos, sin perder rigor académico.', visualNote: 'Equidad real y acompañamiento humano en la Tecnológica del Oriente.', image: 'assets/illustrations/hero_docente_to.jpg', audio: 'assets/audio/m1_s1.mp3' },
        { time: '00:52', title: '¿Qué puede apoyar un agente de IA?', narration: 'Un agente de inteligencia artificial puede resolver dudas frecuentes sobre horarios de tutoría, fechas de corte y lectura del syllabus. Así te libera tiempo para lo humano.', visualNote: 'Asistente de apoyo logístico bajo reglas claras del curso.', image: 'assets/illustrations/m7_agentes_ia.jpg', audio: 'assets/audio/m1_s2.mp3' },
        { time: '01:18', title: 'Supervisión humana obligatoria', narration: 'Ningún asistente digital puede registrar una calificación definitiva ni marcar N en habilitaciones por su cuenta. La decisión académica y ética siempre es del docente.', visualNote: 'Control humano obligatorio en decisiones que afectan derechos.', image: 'assets/illustrations/m1_institucional.jpg', audio: 'assets/audio/m1_s3.mp3' }
      ],
      checkpoints: [
        {
          id: 'm1-cp1',
          afterScene: 1,
          context: 'Caso de aula: Al finalizar el primer corte, un grupo reclama que desconocía el peso del proyecto integrador. El docente afirma que explicó las fechas en la videollamada inicial, pero no publicó el syllabus ni dejó acta de encuadre pedagógico en el aula.',
          question: 'Desde la articulación entre el Estatuto Docente (Art. 2 lit. f) y el valor de Respeto Activo, ¿qué debilidad de fondo revela este incidente?',
          options: [
            'La falta de una segunda videollamada obligatoria en semana 4 para repetir verbalmente los porcentajes del curso.',
            'La omisión de la evidencia trazable del encuadre pedagógico, requisito estatutario que garantiza claridad y debido proceso.',
            'La ausencia de un aval previo del Consejo Superior sobre los porcentajes internos de cada unidad del syllabus.',
            'El incumplimiento de la evaluación 360°, la cual exige que los estudiantes redacten conjuntamente el syllabus inicial.'
          ],
          correct: 1,
          feedbackOk: 'Razonamiento sólido: explicar verbalmente no sustituye la evidencia formal del encuadre pedagógico (Art. 2 lit. f), que protege la transparencia y el debido proceso.',
          feedbackRetry: 'Reflexiona sobre qué convierte un acuerdo de clase en respaldo normativo verificable según el Art. 2 literal f del Estatuto.'
        },
        {
          id: 'm1-cp2',
          afterScene: 3,
          context: 'Caso de gobernanza IA: Un coordinador propone configurar un agente que, además de responder dudas de horarios, cargue automáticamente "N" en IFT-10-00 si el estudiante no envía su soporte médico antes de medianoche.',
          question: 'Al contrastar el diseño de agentes confiables (Lección 06) con el Estatuto Docente, ¿por qué conviene separar ambas funciones?',
          options: [
            'Porque las consultas de horarios requieren mayor poder de cómputo que el registro de novedades académicas en plataforma.',
            'Porque responder logística es un apoyo de bajo riesgo, mientras registrar una nota o inasistencia afecta derechos y exige juicio humano.',
            'Porque los agentes de IA no pueden leer fechas en correos electrónicos sin autorización escrita del Ministerio de Educación.',
            'Porque el Estatuto prohíbe usar cualquier herramienta digital en la comunicación asincrónica con estudiantes virtuales.'
          ],
          correct: 1,
          feedbackOk: 'Exacto: la frontera ética está en el impacto sobre derechos estudiantiles. Lo logístico se puede asistir; lo vinculante exige supervisión humana.',
          feedbackRetry: 'Distingue entre tareas de información general (bajo riesgo) y actos académicos vinculantes que impactan la trayectoria del estudiante.'
        }
      ]
    }
  },
  laboratorio: {
    title: 'Laboratorio práctico y gobernanza responsable de agentes de IA',
    intro: 'Antes de llevar IA a la gestión académica, conviene ubicarla dentro del Estatuto Docente y la rúbrica de vinculación. Experimenta con la calculadora oficial abajo.',
    aiConnection: [
      { lesson: 'Lección 01 · Introducción a agentes de IA', concept: 'Agente vs. automatización simple', teacherUse: 'Responder preguntas frecuentes sobre calendario, cortes del servidor IFT-10-00 y encuadre pedagógico sin inventar fechas.' },
      { lesson: 'Lección 06 · Agentes de IA confiables', concept: 'Supervisión humana directa', teacherUse: 'Mantener bajo revisión docente cualquier decisión disciplinaria, de habilitación ("N") o de evaluación 360°.' }
    ],
    simulatorId: 'sim-m1'
  },
  evaluacion: {
    passingScorePct: 80,
    intro: 'Resuelve estos seis casos reales inspirados en el día a día docente de la Tecnológica del Oriente. Necesitas al menos 5 de 6 aciertos (80%) para ganar la medalla Arquitecto Institucional.',
    questions: [
      {
        id: 'm1-q1',
        competencia: 'Interpretación normativa institucional',
        afirmacion: 'Aplica los deberes del Estatuto Docente y el instructivo IFT-10-00 ante incidencias reales del curso.',
        evidencia: 'Estatuto Docente 2023 (Art. 2 lit. f y v) e IFT-10-00 (sección 8.2.1)',
        contexto: 'Durante la semana 10 de un curso virtual, dos estudiantes escriben que nunca conocieron las fechas del primer corte ni el peso de la evaluación integradora. Al revisar el aula, el docente no subió el acta de encuadre pedagógico ni socializó el syllabus en la primera sesión; además, olvidó registrar las notas antes del cierre del corte en IFT-10-00.',
        pregunta: 'Frente a la situación descrita, ¿qué conclusión se ajusta a la normativa interna de la Tecnológica del Oriente?',
        opciones: [
          'El profesor cumplió sus deberes porque en cursos virtuales el estudiante debe consultar las ponderaciones por su cuenta y el encuadre solo aplica a asignaturas presenciales.',
          'El docente puede ingresar al módulo de Actividades de IFT-10-00 para reabrir el corte vencido, dado que el sistema permite modificar notas extemporáneas hasta la semana 16.',
          'Se incumplieron dos deberes expresos: socializar el syllabus con evidencia del encuadre pedagógico y entregar calificaciones a tiempo; un corte bloqueado exige trámite formal.',
          'La Coordinación de Escuela debe rescindir de inmediato el contrato docente, ya que el Estatuto prohíbe aplicar planes de seguimiento o descargos frente a retrasos en actas.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'El artículo 2 del Estatuto Docente exige presentar el syllabus al inicio del curso dejando evidencia del encuadre pedagógico (literal f) y entregar calificaciones dentro del calendario (literal v). Además, IFT-10-00 advierte que tras vencer la fecha límite los campos del corte se bloquean.',
        retroalimentacion_distractores: 'La A limita erróneamente el encuadre a presencialidad; la B confunde el módulo Actividades con la reapertura de un corte cerrado; la D omite el debido proceso y el acompañamiento institucional.'
      },
      {
        id: 'm1-q2',
        competencia: 'Apropiación de la identidad institucional',
        afirmacion: 'Relaciona los valores institucionales (Adela Cortina) y el modelo pedagógico con decisiones reales de aula.',
        evidencia: 'PEI pp. 17 y 20 (Valores y Misión)',
        contexto: 'Un estudiante de tercer semestre trabaja turnos nocturnos en una planta de alimentos y entrega una actividad con un retraso justificado de cuatro horas por una contingencia médica de su madre. El docente decide poner 0.0 sin escuchar el soporte porque "las reglas son iguales para todos y no es problema de la universidad".',
        pregunta: 'A la luz de los valores institucionales de la Tecnológica del Oriente, la postura del docente se distancia principalmente de:',
        opciones: [
          'Los valores de Igualdad equitativa y Respeto Activo, que orientan un servicio justo capaz de comprender contextos reales para apoyar los proyectos de vida.',
          'El principio de Corporatividad, entendido como la obligación de mantener fechas inamovibles sin recibir soportes externos cuando vence un plazo en plataforma.',
          'La libertad de cátedra reconocida en el Estatuto Docente, según la cual cada profesor fija sus propios criterios evaluativos sin considerar el contexto estudiantil.',
          'El valor de Responsabilidad, aplicado exclusivamente al cumplimiento estricto de los horarios administrativos y no al acompañamiento formativo del estudiante.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'En el PEI (p. 17), Igualdad significa adaptar el servicio de manera justa y equitativa, y Respeto Activo implica comprender al otro para apoyar su proyecto de vida. Escuchar una excusa verificable no rompe la justicia; la humaniza.',
        retroalimentacion_distractores: 'La B distorsiona el principio de Corporatividad (que busca el bienestar común); la C usa la libertad de cátedra para negar la equidad; la D reduce la responsabilidad a una rigidez horaria.'
      },
      {
        id: 'm1-q3',
        competencia: 'Gestión de talento y gobernanza',
        afirmacion: 'Analiza los requisitos de representación docente en órganos de gobierno colegiados.',
        evidencia: 'Estatuto Docente 2023 (Art. 5 Parágrafo 1) y PEI (Capítulo 2)',
        contexto: 'Una profesora de tiempo completo quiere postularse como representante docente ante el Consejo Académico. Tiene maestría, dos años en la institución, un promedio de "alto grado" en su evaluación 360° y cero sanciones disciplinarias. Un compañero le afirma que no puede participar porque solo los directivos administrativos votan y ocupan sillas allí.',
        pregunta: 'De acuerdo con el Estatuto Docente, ¿cómo debe orientarse a la profesora?',
        opciones: [
          'Confirmarle que el Consejo Académico está reservado a rectoría, vicerrectorías y coordinadores de escuela, mientras los docentes participan solo en comités curriculares.',
          'Explicarle que sí puede postularse, pero únicamente si pertenece a la categoría de hora cátedra y cuenta con un aval previo del Comité de Admisiones.',
          'Indicarle que requiere una antigüedad mínima de cinco años continuos en la institución y título de doctorado para ser elegida como titular en el Consejo.',
          'Confirmarle que cumple las condiciones para postularse, pues el Estatuto habilita la representación profesoral con evaluación de alto grado y sin sanciones disciplinarias.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'El Capítulo III y el Parágrafo 1 del Estatuto Docente permiten a los profesores participar como representantes ante el Consejo Superior y el Consejo Académico, exigiendo evaluación igual o superior a "alto grado" y ausencia de sanciones disciplinarias.',
        retroalimentacion_distractores: 'La A restringe erróneamente la voz docente; la B mezcla condiciones de hora cátedra y Admisiones; la C agrega requisitos (5 años y doctorado) que el Estatuto no exige.'
      },
      {
        id: 'm1-q4',
        competencia: 'Evaluación objetiva de talento docente',
        afirmacion: 'Interpreta las ponderaciones de la rúbrica institucional de selección y vinculación docente.',
        evidencia: '2. Criterios y Rúbrica de Evaluación Docente.pdf (p. 1)',
        contexto: 'En el Comité de Selección Docente llegan dos hojas de vida. El aspirante X tiene maestría y amplia experiencia laboral, pero obtiene bajo puntaje en la clase demostrativa y no maneja el LMS. El aspirante Y cumple títulos y experiencia, logra excelente clase demostrativa y acredita dominio práctico de Moodle y proyectos de aula.',
        pregunta: 'Considerando los pesos reales de la rúbrica institucional (2025), ¿por qué las competencias pedagógicas, tecnológicas e investigativas son decisivas en el desempate?',
        opciones: [
          'Porque la formación académica y la experiencia profesional representan en conjunto el 30 %, de modo que la entrevista pedagógica concentra casi todo el puntaje.',
          'Porque juntas suman el 50 % de la rúbrica (20 % pedagogía, 15 % tecnología LMS y 15 % investigación), equilibrando los diplomas con la práctica real de aula.',
          'Porque el dominio de Moodle es un requisito eliminatorio automático que reemplaza la verificación de títulos y certificaciones laborales en el comité.',
          'Porque las competencias investigativas por sí solas equivalen al 40 % del puntaje total al priorizar publicaciones sobre la experiencia docente certificada.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'La rúbrica asigna 25 % a formación, 25 % a experiencia, 20 % a pedagogía, 15 % a tecnología (LMS) y 15 % a investigación. Exactamente la mitad mide si la persona enseña bien, domina el campus y produce conocimiento.',
        retroalimentacion_distractores: 'La A subestima formación y experiencia (en realidad suman 50 %); la C convierte el LMS en eliminatorio absoluto; la D infla el peso de investigación (es 15 %, no 40 %).'
      },
      {
        id: 'm1-q5',
        competencia: 'Desarrollo de carrera y escalafón',
        afirmacion: 'Contrasta los requisitos de las categorías del escalafón docente institucional.',
        evidencia: 'Estatuto Docente 2023 (Art. 24 y 25)',
        contexto: 'Un profesor vinculado actualmente en la institución desea ascender a la categoría de Profesor Asistente. Presenta su diploma de pregrado y especialización, tres años en el sector productivo, dos años y medio de docencia universitaria, producción académica verificada y calificación "alto grado". Sin embargo, todavía no certifica nivel mínimo de lengua extranjera.',
        pregunta: 'Según el artículo 24 del Estatuto Docente, ¿qué requisito pendiente debe subsanar antes de ser promovido a Profesor Asistente?',
        opciones: [
          'Acreditar nivel mínimo A2 en lengua extranjera y soportar su participación activa en el plan de cualificación docente institucional.',
          'Acreditar nivel B2 en lengua extranjera y completar al menos cuatro años continuos de docencia universitaria en educación superior.',
          'Presentar título de maestría o doctorado en el área disciplinar, ya que la especialización solo habilita para la categoría inicial.',
          'Acreditar tres años adicionales en el sector productivo y obtener una carta de aval del Consejo Superior para omitir la evaluación.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'El artículo 24 exige explícitamente nivel mínimo A2 en lengua extranjera, además de especialización, 2 años laborales en sector productivo, 2 años docentes, producción académica, valoración "alto grado" y participación en el plan de cualificación docente.',
        retroalimentacion_distractores: 'La B mezcla requisitos más altos (4 años aplican a Profesor Asociado); la C exige maestría/doctorado que corresponden al Art. 25 (Asociado); la D añade años y un aval que el Estatuto no contempla.'
      },
      {
        id: 'm1-q6',
        competencia: 'Uso responsable de agentes de IA',
        afirmacion: 'Integra principios de agentes confiables (Lección 06) con la ética docente y los derechos estudiantiles.',
        evidencia: 'microsoft/ai-agents-for-beginners (Lección 06) + Estatuto Docente (Art. 1 y 2)',
        contexto: 'Un docente configura un agente de IA para responder correos sobre horarios de tutoría y también piensa darle permiso automático para registrar "N" (no presentado) en el acta de habilitación en IFT-10-00 si el correo del estudiante llega después de las 5:00 p. m.',
        pregunta: '¿Por qué esa automatización de notas vulnera tanto el diseño de agentes confiables como el rol ético del docente?',
        opciones: [
          'Porque los instructivos del sistema académico prohíben utilizar asistentes digitales incluso para difundir horarios de tutoría o resolver dudas frecuentes.',
          'Porque la letra "N" en IFT-10-00 se reserva únicamente a estudiantes con promedio superior a 3.0 y no aplica en actas de habilitación del curso.',
          'Porque un agente confiable no puede leer la hora de llegada de un correo electrónico sin contar primero con autorización de un servidor externo en la nube.',
          'Porque delegar registros académicos vinculantes sin supervisión humana (Human-in-the-Loop) impide valorar excusas reales y traslada un deber indelegable del docente.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'La Lección 06 de microsoft/ai-agents-for-beginners insiste en mantener supervisión humana en decisiones de alto impacto. Registrar una inasistencia o nota definitiva en IFT-10-00 afecta derechos estudiantiles y exige criterio humano verificado.',
        retroalimentacion_distractores: 'La A bloquea usos seguros y permitidos (como horarios); la B confunde el significado real de "N" (no presentado a habilitación); la C plantea una limitación técnica falsa.'
      }
    ]
  }
});
