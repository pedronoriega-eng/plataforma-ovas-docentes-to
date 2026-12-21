window.TO_OVA_MODULES = window.TO_OVA_MODULES || [];
window.TO_OVA_MODULES.push({
  id: 'm7-agentes-ia',
  order: 7,
  code: 'Eje Transversal IA',
  title: 'Laboratorio de Agentes de IA para Docentes Universitarios',
  shortTitle: 'Agentes de IA',
  badgeId: 'medalla-agentes-ia',
  duration: '60 min',
  icon: 'fa-robot',
  accentColor: '#006837',
  coverImage: 'assets/illustrations/m7_agentes_ia.jpg',
  heroSubtitle: 'Mapa completo en español de Colombia de las 18 lecciones de Agentes de IA para Principiantes (Microsoft), traducidas a casos concretos de clase, bienestar, investigación y extensión.',
  sources: [
    'Curso abierto Agentes de IA para Principiantes (Microsoft, versión en español)',
    'Casos aplicados en la Tecnológica del Oriente: SAT-V 2026 y Portal CTO'
  ],
  aiLessonsLinked: [
    '01-intro-to-ai-agents', '02-explore-agentic-frameworks', '03-agentic-design-patterns',
    '04-tool-use', '05-agentic-rag', '06-building-trustworthy-agents', '07-planning-design',
    '08-multi-agent', '09-metacognition', '10-ai-agents-production', '11-agentic-protocols',
    '12-context-engineering', '13-agent-memory', '14-microsoft-agent-framework', '15-browser-use',
    '16-deploying-scalable-agents', '17-creating-local-ai-agents', '18-securing-ai-agents'
  ],
  apertura: {
    storyTitle: 'Del chat improvisado al diseño consciente de un agente',
    storyText: 'Muchos docentes ya probaron un chat de IA y terminaron frustrados: inventó una referencia, cambió los criterios de la rúbrica o entregó el taller hecho al estudiante. El problema casi nunca es la idea de usar IA, sino pedirle todo a un prompt suelto sin herramientas, sin contexto curado y sin supervisión humana. El curso abierto AI Agents for Beginners de Microsoft ordena dieciocho piezas claras para que tú decidas qué automatizar, qué auditar y qué nunca delegar.',
    reflectionPrompt: 'Si tuvieras hoy un asistente confiable trabajando a tu lado, ¿qué tarea repetitiva le cederías para dedicar ese tiempo a conversar con tus estudiantes?',
    objectives: [
      'Recorrer en 4 estaciones pedagógicas las 18 lecciones reales de microsoft/ai-agents-for-beginners.',
      'Diferenciar cuándo basta un prompt simple, cuándo sirve un agente con herramientas/RAG y cuándo conviene un diseño multiagente.',
      'Construir la ficha de arquitectura de un agente docente supervisado por humanos (Human-in-the-Loop).',
      'Evaluar casos de riesgo ético, memoria, protocolos MCP/A2A y seguridad antes de llevar IA al aula.'
    ],
    keyTakeaway: 'Un buen agente docente no reemplaza tu voz en el aula: absorbe fricción técnica para devolverte tiempo humano.'
  },
  marco: {
    intro: 'Las 18 lecciones del repositorio oficial clonado en .vendor/ai-agents-for-beginners se organizan aquí en cuatro estaciones prácticas.',
    cards: [
      {
        icon: 'fa-seedling',
        title: 'Estación 1 · Fundamentos (L00–L04)',
        tag: 'Bases y herramientas',
        text: 'L00 Configuración, L01 Introducción a agentes y casos de uso, L02 Marcos agénticos, L03 Principios de diseño y L04 Uso de herramientas (function calling) para delegar cálculos y consultas reales.',
        sourceRef: 'README / translations/es (00–04)'
      },
      {
        icon: 'fa-book-open-reader',
        title: 'Estación 2 · Conocimiento (L05, L09, L12, L13)',
        tag: 'RAG, contexto y memoria',
        text: 'L05 Agentic RAG para buscar con verificación, L09 Metacognición para autochequeo, L12 Ingeniería de contexto para ordenar fuentes y L13 Memoria para seguimiento continuo del estudiante.',
        sourceRef: 'README / translations/es (05, 09, 12, 13)'
      },
      {
        icon: 'fa-network-wired',
        title: 'Estación 3 · Coordinación (L06–L08, L11, L14)',
        tag: 'Confianza y protocolos',
        text: 'L06 Agentes confiables (Human-in-the-Loop), L07 Diseño de planificación, L08 Patrones multiagente, L11 Protocolos abiertos (MCP, A2A, NLWeb) y L14 Microsoft Agent Framework.',
        sourceRef: 'README / translations/es (06–08, 11, 14)'
      },
      {
        icon: 'fa-rocket',
        title: 'Estación 4 · Producción y Seguridad (L10, L15–L18)',
        tag: 'Despliegue real',
        text: 'L10 Observabilidad y evaluación en producción, L15 Agentes de uso de navegador (CUA), L16 Agentes escalables, L17 Agentes locales con privacidad y L18 Seguridad con recibos criptográficos.',
        sourceRef: 'README / translations/es (10, 15–18)'
      }
    ],
    accordions: [
      {
        title: 'Índice completo en español de Colombia de las 18 lecciones de Agentes de IA',
        badge: '01 a 18 traducidas',
        body: '<ol style="margin-left:18px;line-height:1.7;font-size:0.88rem;"><li><strong>Lección 01 · Introducción a los agentes de IA:</strong> qué son, cómo operan y cuándo conviene usarlos frente a software tradicional.</li><li><strong>Lección 02 · Marcos de trabajo agénticos:</strong> criterios para elegir entornos de construcción según el problema.</li><li><strong>Lección 03 · Principios de diseño de agentes:</strong> instrucciones claras, límites explícitos y manejo de errores.</li><li><strong>Lección 04 · Uso de herramientas:</strong> llamadas exactas a calculadoras, tablas o servicios externos.</li><li><strong>Lección 05 · Búsqueda verificada (RAG agéntico):</strong> recuperar, validar suficiencia y citar documentos reales.</li><li><strong>Lección 06 · Agentes confiables:</strong> supervisión humana directa, transparencia y reducción de sesgos.</li><li><strong>Lección 07 · Diseño de planificación:</strong> descomponer metas grandes en subtareas revisables.</li><li><strong>Lección 08 · Patrones multiagente:</strong> separar roles especializados (como en SAT-V 2026).</li><li><strong>Lección 09 · Metacognición:</strong> capacidad del agente para autoevaluar si su respuesta tiene soporte real.</li><li><strong>Lección 10 · Agentes en producción:</strong> observabilidad, evaluación continua y control de costos.</li><li><strong>Lección 11 · Protocolos abiertos (MCP, A2A y NLWeb):</strong> interoperabilidad estándar entre herramientas y agentes.</li><li><strong>Lección 12 · Ingeniería de contexto:</strong> organizar normas, historial y evidencias sin ruido.</li><li><strong>Lección 13 · Memoria para agentes:</strong> recordar acuerdos y avances entre sesiones.</li><li><strong>Lección 14 · Marco de Agentes de Microsoft:</strong> componentes reutilizables para escalar proyectos.</li><li><strong>Lección 15 · Agentes de navegador:</strong> automatización web con privilegios mínimos y confirmación humana.</li><li><strong>Lección 16 · Despliegue escalable:</strong> atención de alta demanda con telemetría y respaldo.</li><li><strong>Lección 17 · Agentes de IA locales:</strong> modelos ligeros ejecutados en el equipo local con máxima privacidad.</li><li><strong>Lección 18 · Seguridad con recibos verificables:</strong> auditoría criptográfica de acciones ejecutadas.</li></ol>',
        sourceRef: 'Adaptación en español de Colombia del curso de Microsoft'
      },
      {
        title: '¿Cuándo NO usar un agente de IA? (Lección 01)',
        badge: 'Criterio práctico',
        body: '<p>Si una regla se resuelve de forma exacta con una fórmula de Excel, una consulta de base de datos o un formulario sencillo, no agregues complejidad ni costo con un agente. Los agentes brillan cuando hay pasos encadenados, consulta de fuentes dinámicas y necesidad de apoyo flexible bajo supervisión humana.</p>',
        sourceRef: 'Lección 01 · Introducción a los agentes de IA'
      }
    ]
  },
  multimedia: {
    timelineTitle: 'Ruta sugerida para un docente que inicia desde cero',
    timeline: [
      { step: '01', title: 'Entender el límite', subtitle: 'Lecciones 01 y 06', detail: 'Distinguir qué resuelve un agente y en qué momentos se exige Human-in-the-Loop.' },
      { step: '02', title: 'Conectar fuentes reales', subtitle: 'Lecciones 04, 05 y 12', detail: 'Evitar inventos usando herramientas exactas, contexto curado y RAG en bucle.' },
      { step: '03', title: 'Planificar y coordinar', subtitle: 'Lecciones 07, 08, 09, 11 y 13', detail: 'Dividir tareas, recordar progreso y separar roles entre agentes auditables.' },
      { step: '04', title: 'Desplegar con cuidado', subtitle: 'Lecciones 10, 14–18', detail: 'Medir calidad, priorizar operación local cuando haya datos sensibles y guardar recibos de auditoría.' }
    ],
    flipCards: [
      { icon: 'fa-robot', frontTitle: 'Modelo vs. Agente', frontHint: 'Clic para distinguir', backTitle: 'Acción guiada', backText: 'Un modelo responde texto. Un agente combina modelo + instrucciones + memoria + herramientas para completar pasos hacia una meta supervisada.' },
      { icon: 'fa-wrench', frontTitle: 'Llamada a herramientas', frontHint: 'Clic para distinguir', backTitle: 'Manos precisas', backText: 'Permite llamar código exacto (por ejemplo, la calculadora de créditos 1:3 o el cruce izquierdo de Moodle) sin improvisar aritmética.' },
      { icon: 'fa-arrows-split-up-and-left', frontTitle: 'Patrón Multiagente', frontHint: 'Clic para distinguir', backTitle: 'Separación de deberes', backText: 'Igual que en SAT-V (Harvester, Evaluator, Notifier, Coordinator), dividir tareas reduce errores y facilita revisar cada etapa.' },
      { icon: 'fa-check-double', frontTitle: 'Recibo criptográfico', frontHint: 'Clic para distinguir', backTitle: 'Auditar sin fe ciega', backText: 'Verifica qué herramienta corrió, con qué entrada y quién autorizó la salida final.' }
    ],
    imageGallery: [],
    interactiveDiagram: {
      title: 'Diagrama interactivo: Anatomía de un Agente de IA Docente (100 % en Español)',
      instructions: 'Explora los 4 cuadrantes alrededor del docente y resuelve los dos casos MBE de diseño agéntico.',
      svgKey: 'diag-ia',
      hotspots: [
        {
          id: 'ia-hs1', x: 6, y: 26, label: '1. Fundamentos y herramientas (L01–L04)',
          text: 'Define primero si realmente necesitas un agente y delega los cálculos o consultas exactas a funciones reales en lugar de estimarlos en texto.',
          check: {
            context: 'Una coordinación académica quiere automatizar el cálculo semanal de horas de monitoría en una hoja de cálculo de columnas fijas. Un proveedor sugiere contratar una arquitectura de cuatro agentes en nube con memoria persistente.',
            question: 'Aplicando el criterio de pertinencia de la Lección 01, ¿qué decisión resulta más rigurosa?',
            options: [
              'Adoptar los cuatro agentes para que justifiquen en prosa cada suma y aprendan patrones de meses anteriores.',
              'Usar una fórmula o script determinista simple, reservando los agentes para flujos con ambigüedad y herramientas dinámicas.',
              'Implementar un solo agente con RAG agéntico que consulte tutoriales de Excel cada viernes antes de calcular.',
              'Sustituir los agentes en nube por un agente de navegador que haga clic en cada celda de la hoja de cálculo.'
            ],
            correct: 1,
            feedbackOk: 'Exacto: la Lección 01 advierte no añadir complejidad ni costo agéntico cuando una regla fija se resuelve mejor con software determinista.',
            feedbackRetry: 'Para una suma fija sobre columnas idénticas, cualquier arquitectura agéntica sobra y añade riesgo innecesario.'
          }
        },
        { id: 'ia-hs2', x: 67, y: 26, label: '2. Contexto, RAG y memoria (L05, L09, L12, L13)', text: 'Ordena las fuentes oficiales vigentes, recupera fragmentos con cita verificable, hace autochequeo metacognitivo y recuerda avances previos del estudiante.' },
        { id: 'ia-hs3', x: 6, y: 66, label: '3. Planificación y multiagentes (L06–L08, L11, L14)', text: 'Divide una meta grande en pasos semanales, reparte funciones entre agentes acotados (como SAT-V) y conecta sistemas con protocolos abiertos MCP y A2A.' },
        {
          id: 'ia-hs4', x: 67, y: 66, label: '4. Producción local y seguridad (L10, L15–L18)',
          text: 'Mide desempeño y costos, prioriza agentes locales para datos sensibles y guarda recibos criptográficos auditables.',
          check: {
            context: 'Un equipo diseña un flujo multiagente que prepara borradores de retroalimentación y detecta alertas de desempeño en un curso virtual. Quieren configurar el envío directo de notas definitivas sin revisión del profesor para ahorrar tiempo.',
            question: '¿Qué principio transversal de agentes confiables (Lección 06) y del Estatuto Docente se vulneraría con esa configuración?',
            options: [
              'La interoperabilidad abierta de protocolos MCP y A2A entre el aula virtual y el sistema académico.',
              'La capacidad de memoria persistente para recordar las notas obtenidas en cortes anteriores.',
              'La supervisión humana directa (Human-in-the-Loop), pues la decisión ética, afectiva y evaluativa final pertenece al docente.',
              'El límite técnico de ejecución de agentes locales cuando el curso supera cincuenta estudiantes matriculados.'
            ],
            correct: 2,
            feedbackOk: 'Correcto: en educación superior el docente permanece en el centro de toda decisión evaluativa y de acompañamiento.',
            feedbackRetry: 'El problema central no es técnico ni de memoria, sino ético y normativo: nunca se delega la calificación definitiva sin supervisión humana.'
          }
        }
      ]
    },
    video: {
      title: 'Cápsula SCORM: Cómo diseñar agentes de IA útiles, seguros y humanos',
      duration: '3 min interactivos · Voz neural es-CO',
      description: 'Recorrido audiovisual completo en español de Colombia por las cuatro estaciones del curso de Agentes de IA, con dos pausas MBE obligatorias.',
      scriptScenes: [
        { time: '00:00', title: 'Más allá de un chat improvisado', narration: 'Un modelo de lenguaje solo responde texto. Un agente combina instrucciones claras, herramientas exactas, memoria y supervisión humana para ayudarte a resolver pasos concretos de tu labor docente.', visualNote: 'Diferencia entre chat suelto y agente estructurado.', image: 'assets/illustrations/m7_agentes_ia.jpg', audio: 'assets/audio/m7_s0.mp3' },
        { time: '00:45', title: 'Contexto limpio y búsqueda verificada', narration: 'Cuando ordenas el contexto del curso y aplicas RAG agéntico, el asistente consulta únicamente las lecturas y decretos aprobados, evitando referencias inventadas.', visualNote: 'Ingeniería de contexto + búsqueda verificada en español.', image: 'assets/illustrations/m5_investigacion.jpg', audio: 'assets/audio/m7_s1.mp3' },
        { time: '01:30', title: 'Dividir roles como en SAT-V', narration: 'En vez de pedirle todo a un solo asistente, separas responsabilidades: uno extrae datos limpios, otro verifica reglas y otro redacta el borrador. Si algo falla, sabes exactamente dónde ajustar.', visualNote: 'Flujo multiagente auditable.', image: 'assets/illustrations/m4_bienestar.jpg', audio: 'assets/audio/m7_s2.mp3' },
        { time: '02:15', title: 'El docente siempre en el centro', narration: 'Ya sea con agentes locales para cuidar datos o con protocolos abiertos MCP y A2A, la regla de oro no cambia: la última palabra evaluativa y el acompañamiento humano siempre son nuestros.', visualNote: 'Supervisión humana directa y recibos verificables.', image: 'assets/illustrations/hero_docente_to.jpg', audio: 'assets/audio/m7_s3.mp3' }
      ],
      checkpoints: [
        {
          id: 'ia-cp1',
          afterScene: 1,
          context: 'Un docente construye un tutor de apoyo para preparar un parcial sobre el Decreto 1330 de 2019. Al probarlo, nota que el chat mezcla normas de otros países con artículos inexistentes cuando el estudiante pregunta por condiciones de calidad.',
          question: '¿Qué combinación de patrones del curso de Microsoft corrige de raíz esa fuga de rigor?',
          options: [
            'Aumentar la creatividad del modelo y pedirle en el prompt inicial que use un tono más formal y académico.',
            'Combinar Ingeniería de Contexto (delimitando el alcance oficial) con RAG agéntico (recuperando y verificando fragmentos reales).',
            'Añadir memoria de largo plazo (Lección 13) para que el chat recuerde las respuestas incorrectas dadas en sesiones previas.',
            'Migrar el mismo prompt sin fuentes a un agente de navegador para que copie respuestas desde foros abiertos en internet.'
          ],
          correct: 1,
          feedbackOk: 'Muy bien: delimitar el contexto oficial y exigir recuperación verificada frena la mezcla de normas ajenas y las alucinaciones.',
          feedbackRetry: 'El tono formal, la memoria sin verificación o los foros abiertos no garantizan rigor normativo; se requiere contexto curado + RAG agéntico.'
        },
        {
          id: 'ia-cp2',
          afterScene: 3,
          context: 'Una universidad conecta agentes con su biblioteca digital, su sistema de proyectos y su calendario. La auditoría de TI exige evitar integraciones artesanales frágiles y poder comprobar exactamente qué herramienta consultó cada agente y con qué autorización.',
          question: '¿Qué pareja de prácticas del curso de Microsoft responde directamente a ambos requerimientos?',
          options: [
            'Agentes locales (Lección 17) sin registro de actividad y automatización visual por pantalla (Lección 15).',
            'Diseño de planificación semanal (Lección 07) combinado con resúmenes metacognitivos en texto libre (Lección 09).',
            'Protocolos abiertos MCP y A2A (Lección 11) para interoperabilidad estándar, más recibos criptográficos (Lección 18) para auditoría.',
            'Escalado automático en la nube (Lección 16) acompañado de memoria compartida sin control de privilegios.'
          ],
          correct: 2,
          feedbackOk: 'Exacto: MCP y A2A estandarizan la conexión entre sistemas y los recibos verificables sostienen la auditoría transparente.',
          feedbackRetry: 'Para interoperabilidad estándar y trazabilidad auditable la respuesta está en los protocolos MCP/A2A (L11) y los recibos criptográficos (L18).'
        }
      ]
    }
  },
  laboratorio: {
    title: 'Laboratorio transversal: diseña tu propio agente docente responsable',
    intro: 'Usa el constructor interactivo para combinar rol, lecciones de Microsoft y salvaguardas humanas antes de probar cualquier agente en tu curso.',
    aiConnection: [
      { lesson: '01–04', concept: 'Base operativa', teacherUse: 'Responder preguntas de logística del curso y ejecutar cálculos exactos con herramientas.' },
      { lesson: '05, 09, 12, 13', concept: 'Evidencia y memoria', teacherUse: 'Asistentes de lectura con citas verificables y seguimiento personalizado del avance estudiantil.' },
      { lesson: '06, 08, 11, 18', concept: 'Confianza y protocolo', teacherUse: 'Flujos multiagente supervisados, integrables vía MCP/A2A y auditables con recibos.' }
    ],
    simulatorId: 'sim-ia'
  },
  evaluacion: {
    passingScorePct: 80,
    intro: 'Seis casos transversales de microsoft/ai-agents-for-beginners aterrizados a la docencia universitaria. Aprueba con 80% (5/6) para ganar la medalla Pionero en Agentes de IA.',
    questions: [
      {
        id: 'ia-q1',
        competencia: 'Criterio de pertinencia agéntica',
        afirmacion: 'Determina cuándo conviene construir un agente frente a usar una solución determinista simple.',
        evidencia: '01-intro-to-ai-agents (when-to-use-ai-agents.png)',
        contexto: 'Un asistente administrativo solo necesita sumar una columna fija de horas de monitoría cada viernes en un archivo Excel de formato idéntico. Alguien propone contratar cuatro agentes autónomos en la nube para hacer esa suma.',
        pregunta: 'Con base en la Lección 01 (¿Cuándo usar agentes de IA?), ¿cuál es la recomendación sensata?',
        opciones: [
          'Desplegar un agente multi-paso con memoria persistente (Lección 13) para que recuerde la suma del mes anterior y justifique el resultado en prosa.',
          'Integrar un flujo Agentic RAG (Lección 05) que busque en la web fórmulas de Excel cada viernes antes de calcular la suma de las columnas.',
          'Configurar un agente de navegador (Lección 15) que abra la hoja de cálculo y haga clic manualmente celda por celda para auditar el total.',
          'Resolverlo con una fórmula o script determinista simple; los agentes se reservan para flujos con herramientas dinámicas o ambigüedad controlada.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'La Lección 01 advierte no complicar con agentes aquello que una fórmula o script exacto resuelve de forma más barata, rápida y confiable.',
        retroalimentacion_distractores: 'Las opciones A, B y C introducen patrones agénticos innecesarios (memoria, RAG y CUA) para una operación aritmética fija.'
      },
      {
        id: 'ia-q2',
        competencia: 'Diferencia entre modelo y agente con herramientas',
        afirmacion: 'Explica el valor del patrón Tool Use / Function Calling (Lección 04).',
        evidencia: '04-tool-use (functioncalling-diagram.png)',
        contexto: 'Un profesor quiere que su asistente consulte en vivo la disponibilidad real de tutorías y verifique el cálculo de dedicación crediticia 1:3 de una asignatura, pero su chat actual solo inventa horarios plausibles.',
        pregunta: '¿Qué componente de microsoft/ai-agents-for-beginners habilita esa consulta exacta?',
        opciones: [
          'El patrón Tool Use / Function Calling (Lección 04), que invoca funciones o APIs reales en lugar de estimar horarios y cálculos mediante texto.',
          'La técnica de Ingeniería de Contexto (Lección 12) únicamente, dejando al modelo calcular las horas crediticias y horarios sin conectar APIs.',
          'Un paso de Metacognición (Lección 09) donde el mismo modelo revisa en prosa si los horarios inventados suenan coherentes con el calendario.',
          'El uso de Microsoft Agent Framework (Lección 14) sin herramientas configuradas para mantener respuestas rápidas dentro de una sola sesión.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'Function Calling conecta el modelo con herramientas deterministas y fuentes vivas, devolviendo horarios y cálculos exactos.',
        retroalimentacion_distractores: 'La B, la C y la D no enlazan al modelo con ningún dato en vivo ni calculadora determinista.'
      },
      {
        id: 'ia-q3',
        competencia: 'Arquitectura de RAG reflexivo y contexto',
        afirmacion: 'Integra Ingeniería de Contexto (L12) y Agentic RAG (L05) en tutorías.',
        evidencia: '05-agentic-rag · 12-context-engineering',
        contexto: 'Un asistente de estudio debe responder únicamente con base en las lecturas oficiales de la Unidad 2 y el Decreto 1330 de 2019, evitando mezclar blogs sin rigor ni inventar definiciones.',
        pregunta: '¿Qué diseño responde mejor a ese requisito?',
        opciones: [
          'Configurar únicamente un prompt breve de sistema con el nombre del decreto, confiando en la memoria general de entrenamiento del modelo base.',
          'Implementar una búsqueda RAG estática de un solo paso sobre internet abierto sin restringir las fuentes ni verificar la suficiencia del fragmento.',
          'Combinar Ingeniería de Contexto (delimitando el alcance del curso) con Agentic RAG (recuperando fragmentos reales y citando documento y página).',
          'Aumentar la creatividad del modelo para que reformule con analogías libres aunque la fuente oficial no mencione el concepto consultado.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'La ingeniería de contexto fija el marco exacto del curso y Agentic RAG obliga a recuperar evidencia verificable antes de responder.',
        retroalimentacion_distractores: 'La A y la D elevan el riesgo de alucinaciones; la B mezcla sitios abiertos sin filtrar fuentes oficiales.'
      },
      {
        id: 'ia-q4',
        competencia: 'Diseño de planificación y memoria',
        afirmacion: 'Aplica Planning Design (L07) y Agent Memory (L13) al aprendizaje por proyectos.',
        evidencia: '07-planning-design · 13-agent-memory',
        contexto: 'Durante un proyecto de 8 semanas, varios grupos se bloquean porque ven la meta final demasiado grande y el tutor digital olvida en la semana 4 qué acuerdos de mejora se hicieron en la semana 2.',
        pregunta: '¿Qué pareja de patrones agénticos corrige ambas falencias?',
        opciones: [
          'Tool Use (Lección 04) para validar formatos de archivo y Local AI Agents (Lección 17) para ejecutar el proyecto sin conexión a internet.',
          'Planning Design (Lección 07, desglosando la meta en entregables semanales) y Agent Memory (Lección 13, conservando acuerdos y avances previos).',
          'Browser Use (Lección 15) para navegar portales educativos y Scalable Agents (Lección 16) para soportar más estudiantes simultáneos.',
          'Observabilidad en producción (Lección 10) para medir tiempos de respuesta y recibos criptográficos (Lección 18) para firmar cada entrega.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'Planning Design desglosa metas complejas en hitos manejables y Agent Memory mantiene continuidad real entre sesiones.',
        retroalimentacion_distractores: 'Las opciones A, C y D citan lecciones reales pero resuelven problemas distintos (conectividad, automatización web y auditoría de producción).'
      },
      {
        id: 'ia-q5',
        competencia: 'Supervisión y confiabilidad multiagente',
        afirmacion: 'Comprende cómo separar roles (L08) y aplicar metacognición (L09) con Human-in-the-Loop (L06).',
        evidencia: '06-building-trustworthy-agents · 08-multi-agent · 09-metacognition',
        contexto: 'Una escuela quiere automatizar el borrador de alertas de permanencia y comentarios de retroalimentación formativa, evitando que un error del modelo envíe un mensaje frío o injusto al estudiante.',
        pregunta: '¿Qué arquitectura ofrece mayor confiabilidad pedagógica?',
        opciones: [
          'Un agente único sin revisión intermedia que despache los mensajes por correo al estudiante apenas detecte un día de inactividad en Moodle.',
          'Un par de agentes en cadena que verifiquen exclusivamente ortografía y estilo corporativo antes de enviar la notificación automática definitiva.',
          'Un modelo local de respuesta instantánea que calcule promedios aproximados en prosa sin aplicar las reglas formales del programa.',
          'Un flujo multiagente acotado (extracción, reglas, redacción) con autochequeo metacognitivo y aprobación humana obligatoria antes del envío.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'Separar funciones (L08), añadir autochequeo basado en evidencia (L09) y mantener aprobación humana antes de contactar al estudiante (L06) protege la calidad y el trato digno.',
        retroalimentacion_distractores: 'La A y la B omiten la validación humana final sobre el contenido; la C reemplaza reglas exactas por texto aproximado.'
      },
      {
        id: 'ia-q6',
        competencia: 'Protocolos abiertos y seguridad auditable',
        afirmacion: 'Aplica MCP/A2A (L11) y recibos criptográficos (L18) para escalar agentes con transparencia.',
        evidencia: '11-agentic-protocols · 18-securing-ai-agents',
        contexto: 'Una universidad conecta agentes con su biblioteca digital, su sistema de proyectos y su calendario. La dirección de TI pide evitar integraciones improvisadas y exigir trazabilidad de cada consulta ejecutada.',
        pregunta: '¿Qué par de prácticas del curso de Microsoft cubre esas dos necesidades?',
        opciones: [
          'Protocolos estándar MCP/A2A (Lección 11) para interoperabilidad ordenada y seguridad con recibos criptográficos (Lección 18) para auditar acciones.',
          'Integraciones directas a medida para cada servicio interno y almacenamiento de registros temporales únicamente dentro de la memoria del navegador.',
          'Despliegue en modelos locales (Lección 17) sin capa de protocolos y control de acceso basado exclusivamente en compartir un enlace privado.',
          'Uso de agentes de navegación (Lección 15) sobre cada portal institucional para copiar datos de pantalla sin trazabilidad de API.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'MCP y A2A permiten conectar herramientas y agentes bajo estándares interoperables, mientras la Lección 18 aporta recibos verificables para auditar origen, acción y resultado.',
        retroalimentacion_distractores: 'La B genera acoplamientos frágiles sin auditoría central; la C y la D omiten interoperabilidad estándar y trazabilidad verificable.'
      }
    ]
  }
});
