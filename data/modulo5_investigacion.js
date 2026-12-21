window.TO_OVA_MODULES = window.TO_OVA_MODULES || [];
window.TO_OVA_MODULES.push({
  id: 'm5-investigacion',
  order: 5,
  code: 'Módulo 5',
  title: 'Investigación, Innovación (I+D+i) y Rigor con RAG Agéntico',
  shortTitle: 'Investigación',
  badgeId: 'medalla-investigacion',
  duration: '50 min',
  icon: 'fa-flask',
  accentColor: '#1A1A1B',
  coverImage: 'assets/illustrations/m5_investigacion.jpg',
  heroSubtitle: 'Conecta tus clases y semilleros con el grupo COLLEGIUM, las 3 líneas institucionales, el Portal CTO y los patrones de Agentic RAG, multiagentes y seguridad criptográfica.',
  sources: [
    'Proyecto Integrador Institucional I+D+i (2026)',
    'MATRIZ_RELACION_LINEAS_INSTITUCIONALES (1).xlsx',
    'Guía Orientadora de Innovaciones (.pdf)',
    'PROJECT_MEMORY.md (Portal Investigaciones CTO)',
    'Documento Técnico Portal CTO (.docx)'
  ],
  aiLessonsLinked: ['05-agentic-rag', '06-building-trustworthy-agents', '08-multi-agent', '11-agentic-protocols', '18-securing-ai-agents'],
  apertura: {
    storyTitle: 'El proyecto brillante que murió en una carpeta de Google Drive',
    storyText: 'Cada semestre tus estudiantes construyen prototipos, diagnósticos para empresas locales y guías didácticas que resuelven problemas reales. Se califican, se felicitan y… desaparecen en una carpeta comprimida. Como diagnostica el Proyecto Integrador I+D+i 2026 de la Tecnológica del Oriente, esa fragmentación nos hace perder masa crítica y productos puntuables ante Minciencias. Articular el aula con las tres líneas institucionales, el grupo COLLEGIUM y un flujo riguroso de búsqueda verificada con RAG agéntico cambia esa historia.',
    reflectionPrompt: '¿Qué trabajo destacado de tus estudiantes en los últimos dos semestres podría sistematizarse hoy como experiencia significativa o innovación en el Portal CTO?',
    objectives: [
      'Ubicar proyectos de aula, semilleros y prácticas dentro de las 3 líneas institucionales y el grupo de investigación COLLEGIUM.',
      'Diferenciar una innovación real (producto, proceso, organizativa o comercial según Manual de Oslo y DANE/Minciencias) de cambios estéticos o actualizaciones rutinarias.',
      'Conocer la estructura del Portal de Investigaciones CTO (nomenclatura EXP-/INN-, borradores, aprobación final inalterable, extensión Minciencias y APA 7.ª).',
      'Aplicar Agentic RAG, patrones multiagente, protocolos MCP/A2A y recibos de seguridad (Lecciones 05, 08, 11 y 18) sin comprometer la integridad científica.'
    ],
    keyTakeaway: 'Investigar en una institución tecnológica no es encerrarse en un laboratorio lejano: es documentar con método lo que ya transforma el entorno.'
  },
  marco: {
    intro: 'Basado estrictamente en el Proyecto Integrador I+D+i (enero de 2026), la Matriz de Líneas Institucionales, la Guía de Innovaciones y la memoria técnica del Portal CTO.',
    cards: [
      {
        icon: 'fa-users-viewfinder',
        title: 'Grupo COLLEGIUM y Proyecto I+D+i',
        tag: 'Enero 2026',
        text: 'El proyecto integrador busca superar la fragmentación entre semilleros, prácticas, experiencias significativas y extensión para consolidar el grupo COLLEGIUM y productos reconocidos ante el SNCTI / Minciencias en 2027.',
        sourceRef: 'PROYECTO INTEGRADOR I+D+i, pp. 1–2'
      },
      {
        icon: 'fa-diagram-project',
        title: '3 Líneas Institucionales',
        tag: 'Matriz Oficial',
        text: '(1) Gestión Social, Participación y Desarrollo Sostenible; (2) Productividad, Innovación y Sostenibilidad; (3) Educación, Inclusión Social y Desarrollo Humano. Las líneas de cada programa cruzan con ellas.',
        sourceRef: 'MATRIZ_RELACION_LINEAS_INSTITUCIONALES (1).xlsx'
      },
      {
        icon: 'fa-lightbulb',
        title: 'Qué Sí Es Innovación',
        tag: 'Oslo / DANE / Minciencias',
        text: 'Un producto/servicio, proceso, método organizativo o técnica comercial nueva o significativamente mejorada con características verificables diferentes a lo que la organización ofrecía antes.',
        sourceRef: 'Guia_documentacion_innovaciones.pdf, pp. 1–2'
      },
      {
        icon: 'fa-ban',
        title: 'Qué NO Cuenta Como Innovación',
        tag: 'Regla de filtro',
        text: 'Cambios puramente estéticos, dejar de usar un proceso, reposición idéntica de equipos, ajustes cíclicos o actualizar versiones de documentos de sistemas de gestión.',
        sourceRef: 'Guia_documentacion_innovaciones.pdf, p. 2'
      },
      {
        icon: 'fa-barcode',
        title: 'Portal CTO (EXP- / INN-)',
        tag: 'Trazabilidad SIAC',
        text: 'Genera radicados como EXP-ADM-20261-001 o INN-SOF-20261-002. Incluye autoguardado de borradores cada 15 s, filtro de calidad ≥80 %, control de extensión Minciencias, evidencias máx. 5 MB, APA 7.ª y bloqueo tras aprobación.',
        sourceRef: 'PROJECT_MEMORY.md (Portal CTO)'
      },
      {
        icon: 'fa-scale-balanced',
        title: 'Ética, Comité Editorial y RLS',
        tag: 'PEI + Seguridad',
        text: 'El Comité de Ética y Editorial avala la integridad de las producciones. En el Portal CTO, las políticas Row Level Security impiden borrados públicos maliciosos para proteger la trazabilidad.',
        sourceRef: 'PEI p. 26 · PROJECT_MEMORY.md sec. 5'
      }
    ],
    accordions: [
      {
        title: 'Articulación de programas con las 3 líneas institucionales (ejemplos verificados)',
        badge: 'Matriz XLSX',
        body: '<ul style="margin-left:18px;line-height:1.7;"><li><strong>SST (pregrado y esp.):</strong> Productividad, Innovación (IA en riesgos laborales) y Sostenibilidad (ODS).</li><li><strong>Lic. Educación Infantil:</strong> Educación, Desarrollo Humano e Inclusión Social.</li><li><strong>Administración de Empresas:</strong> Gestión Estratégica/Competitividad y Transformación Digital.</li><li><strong>Esp. Inteligencia de Negocios y Analítica:</strong> Gestión/Visualización de Datos y Proyectos de BI con IA.</li><li><strong>Esp. Gerencia de Proyectos:</strong> Competitividad/Sostenibilidad, Innovación Organizacional y Evaluación de Impacto.</li><li><strong>Esp. Diseño Didáctico e Innovación / Entornos Virtuales:</strong> Currículo y Pedagogía, IA generativa en enseñanza, AR/VR, Metodologías Activas e Inclusión Digital.</li></ul>',
        sourceRef: 'MATRIZ_RELACION_LINEAS_INSTITUCIONALES (1).xlsx'
      },
      {
        title: 'Tipología de códigos de programa en el Portal de Investigaciones CTO',
        badge: 'Nomenclatura oficial',
        body: '<p><code>ADM</code> Administración · <code>DER</code> Derecho Virtual · <code>SOF</code> Ing. Desarrollo de Software · <code>IND</code> Ing. Industrial · <code>EDU</code> Lic. Educación Infantil · <code>SST</code> Seguridad y Salud en el Trabajo · <code>PRO</code> Esp. Gerencia de Proyectos · <code>DAT</code> Esp. Inteligencia de Negocios · <code>PED</code> Esp. Pedagogía y Didácticas · <code>INV/CTO</code> Coordinación de Investigaciones.</p>',
        sourceRef: 'PROJECT_MEMORY.md, sec. 6'
      },
      {
        title: 'De borrador a Repositorio Final inalterable',
        badge: 'Control de calidad',
        body: '<p>El docente puede redactar en estado <code>borrador</code> (con autoguardado cada 15 s). Al superar el 80 % de cumplimiento en el panel de calidad y los rangos de extensión Minciencias, radica la ficha. Cuando el Coordinador de Investigaciones aprueba el registro, pasa a <code>aprobado</code> y se bloquea la edición pública para preservar integridad auditable ante pares.</p>',
        sourceRef: 'PROJECT_MEMORY.md, sec. 3, 4 y 10'
      }
    ]
  },
  multimedia: {
    timelineTitle: 'De una pregunta de clase a un producto científico auditable',
    timeline: [
      { step: '01', title: 'Alineación a línea institucional', subtitle: 'Matriz programa ↔ 3 líneas', detail: 'Conecta el reto del curso o semillero con una de las tres líneas institucionales y regístralo en la ruta de COLLEGIUM.' },
      { step: '02', title: 'Revisión bibliográfica verificada', subtitle: 'Agentic RAG (Lección 05)', detail: 'Consulta fuentes reales y verificables (DOI, bases indexadas, guías oficiales) con citas APA 7.ª comprobadas por el investigador.' },
      { step: '03', title: 'Sistematización con rigor', subtitle: 'Portal CTO (borrador → filtro ≥80 %)', detail: 'Documenta problema, metodología, resultados, anexos (máx. 5 MB) y referencias respetando los contadores Minciencias.' },
      { step: '04', title: 'Evaluación ética y Repositorio Final', subtitle: 'Comité de Ética y Editorial + Bloqueo', detail: 'Una vez aprobado por Coordinación, el registro queda inalterable para respaldar procesos de calidad y medición ante Minciencias.' }
    ],
    flipCards: [
      { icon: 'fa-book-atlas', frontTitle: 'Búsqueda verificada (RAG agéntico · L05)', frontHint: 'Clic para revisar', backTitle: 'Citar solo lo que existe', backText: 'El agente busca, recupera fragmentos reales, verifica si alcanzan para responder y vuelve a consultar antes de redactar. Reduce alucinaciones bibliográficas.' },
      { icon: 'fa-network-wired', frontTitle: 'MCP y A2A (Lección 11)', frontHint: 'Clic para revisar', backTitle: 'Protocolos abiertos', backText: 'MCP conecta agentes con herramientas/repositorios de forma estándar; A2A permite que un agente bibliográfico colabore con otro verificador de formato.' },
      { icon: 'fa-people-group', frontTitle: 'Patrón Multiagente (Lección 08)', frontHint: 'Clic para revisar', backTitle: 'Dividir para auditar mejor', backText: 'Un agente resume fuentes, otro verifica que cada afirmación tenga soporte y otro revisa APA 7.ª; el investigador siempre conserva la autoría y decisión final.' },
      { icon: 'fa-fingerprint', frontTitle: 'Seguridad y recibos (Lección 18)', frontHint: 'Clic para revisar', backTitle: 'Trazabilidad criptográfica', backText: 'Dejar recibos verificables de qué hizo un agente y qué fuentes leyó fortalece la transparencia en investigación y evita manipulaciones.' }
    ],
    imageGallery: [],
    interactiveDiagram: {
      title: 'Diagrama interactivo: COLLEGIUM, Portal CTO y RAG Agéntico en Español',
      instructions: 'Explora los 4 nodos del diagrama y supera los dos casos de contraste MBE para avanzar hacia la evaluación.',
      svgKey: 'diag-m5',
      hotspots: [
        { id: 'm5-hs1', x: 6, y: 26, label: '1. Tres líneas institucionales', text: 'Todo proyecto de aula, semillero o experiencia significativa se cruza con: Gestión Social y Sostenibilidad; Productividad e Innovación; o Educación e Inclusión Social.' },
        {
          id: 'm5-hs2', x: 38, y: 26, label: '2. Bucle de RAG agéntico (Lección 05)',
          text: 'Recupera fragmentos de PDFs y DOIs verificables, evalúa si la evidencia alcanza y evita inventar citas antes de formatear en APA 7.ª edición.',
          check: {
            context: 'Un semillero le pide a un asistente redactar el estado del arte sobre seguridad laboral con IA. El borrador tiene fluidez académica y cita tres artículos de autores reconocidos, pero los DOI devuelven error 404.',
            question: '¿Qué paso del flujo de RAG agéntico faltó antes de entregar el borrador al Comité de Ética?',
            options: [
              'Aumentar el tamaño de la ventana de contexto para incluir más páginas del borrador en la misma consulta.',
              'Recuperar fragmentos reales desde fuentes indexadas y verificar si la evidencia alcanza antes de redactar cada cita.',
              'Solicitar al mismo modelo que reescriba los títulos de los artículos en formato APA 7.ª sin consultar bases externas.',
              'Ejecutar el asistente en modo local para impedir que los enlaces rotos aparezcan en el documento final.'
            ],
            correct: 1,
            feedbackOk: 'Exacto: el RAG agéntico verifica suficiencia documental sobre fuentes recuperadas reales, evitando alucinaciones plausibles.',
            feedbackRetry: 'Ni mayor contexto, ni formato APA cosmético ni ejecución local garantizan que la fuente exista; la clave es el bucle de recuperación y verificación documental.'
          }
        },
        { id: 'm5-hs3', x: 70, y: 26, label: '3. Portal CTO e integridad (RLS)', text: 'Radicados EXP- e INN-, autoguardado cada 15 segundos en borrador, filtro mínimo 80 %, anexos hasta 5 MB y bloqueo inalterable al pasar a "aprobado".' },
        {
          id: 'm5-hs4', x: 6, y: 64, label: '4. Filtro de innovación (Oslo / Minciencias)',
          text: 'Solo clasifica como innovación una mejora sustancial verificable. Cambios estéticos o actualizar versiones de formatos quedan excluidos.',
          check: {
            context: 'Una dependencia rediseña la plantilla de asistencia de laboratorios con nueva paleta corporativa, código de versión 5.0 y firma digital en PDF, y solicita radicarla como "Innovación de proceso" en el Portal CTO.',
            question: 'Con base en el Manual de Oslo y la Guía Orientadora de Innovaciones de la TO, ¿qué decisión corresponde?',
            options: [
              'Aprobarla como innovación de proceso porque incorpora firma digital y mejora la presentación visual del registro.',
              'Aceptarla como innovación organizativa siempre que supere el 80 % en el panel de calidad y respete el límite de 5 MB.',
              'Descartarla como innovación, pues cambios estéticos y actualizaciones de versiones de formatos de gestión están excluidos.',
              'Radicarla como innovación comercial para evidenciar modernización documental ante pares de acreditación.'
            ],
            correct: 2,
            feedbackOk: 'Correcto: la Guía Orientadora excluye expresamente cambios estéticos y versiones rutinarias de formatos del sistema de gestión.',
            feedbackRetry: 'Cumplir requisitos técnicos del portal o renovar el diseño visual no constituye una mejora sustancial de proceso según Oslo y Minciencias.'
          }
        }
      ]
    },
    video: {
      title: 'Cápsula SCORM: Del proyecto de aula a producto científico en COLLEGIUM',
      duration: '3 min interactivos · Voz neural es-CO',
      description: 'Cápsula narrada en español de Colombia sobre líneas de investigación, criterio de innovación, Portal CTO y búsqueda verificada con IA, con dos pausas MBE.',
      scriptScenes: [
        { time: '00:00', title: 'Evitar que el talento se quede en una carpeta', narration: 'Cada semestre nacen grandes trabajos en clase que se pierden al terminar el bloque. El Proyecto Integrador I+D+i los conecta con las tres líneas institucionales y el grupo COLLEGIUM.', visualNote: 'Puente entre aula, semilleros y grupo COLLEGIUM.', image: 'assets/illustrations/m5_investigacion.jpg', audio: 'assets/audio/m5_s0.mp3' },
        { time: '00:45', title: '¿Qué sí cuenta como innovación?', narration: 'La Guía Orientadora basada en el Manual de Oslo y Minciencias exige novedad verificable en producto, proceso, organización o comercialización. Un simple cambio estético o de versión no clasifica.', visualNote: 'Filtro de innovación con criterios claros en español.', image: 'assets/illustrations/m2_calidad.jpg', audio: 'assets/audio/m5_s1.mp3' },
        { time: '01:30', title: 'Búsqueda verificada sin inventar citas', narration: 'En investigación, una sola referencia falsa destruye la credibilidad. El RAG agéntico consulta bases y PDFs reales, comprueba si alcanzan para responder y exige tu revisión final en APA séptima edición.', visualNote: 'Bucle de búsqueda y verificación bibliográfica.', image: 'assets/illustrations/m7_agentes_ia.jpg', audio: 'assets/audio/m5_s2.mp3' },
        { time: '02:15', title: 'Portal CTO y seguridad auditable', narration: 'En el Portal CTO trabajas en borrador con autoguardado; cuando Coordinación aprueba el radicado EXP o INN, el registro queda inalterable para auditoría de pares y Minciencias.', visualNote: 'Trazabilidad segura y Comité de Ética y Editorial.', image: 'assets/illustrations/m5_investigacion.jpg', audio: 'assets/audio/m5_s3.mp3' }
      ],
      checkpoints: [
        {
          id: 'm5-cp1',
          afterScene: 1,
          context: 'Tres programas presentan postulaciones al Portal CTO: (1) reemplazo de diez computadores antiguos por modelos iguales, (2) actualización de versión del formato de tutorías y (3) un protocolo de inspección asistida que reduce en 40 % los errores de inventario en pymes locales.',
          question: 'Según la Guía Orientadora de Innovaciones (Oslo / DANE / Minciencias), ¿cuál postulación cumple el criterio real de innovación?',
          options: [
            'La reposición de los diez computadores, porque renueva la infraestructura tecnológica necesaria para investigar.',
            'El protocolo de inspección asistida, porque introduce una mejora sustancial y verificable en un proceso productivo.',
            'La actualización del formato de tutorías, siempre que se acompañe de actas de socialización y anexos en PDF.',
            'Las tres iniciativas, dado que cualquier mejora operativa interna fortalece la trazabilidad del grupo COLLEGIUM.'
          ],
          correct: 1,
          feedbackOk: 'Exacto: solo el protocolo de inspección aporta novedad verificable frente a lo existente; reposiciones idénticas y versiones de formatos están excluidas.',
          feedbackRetry: 'Revisa los criterios de exclusión de la Guía Orientadora: reponer equipos equivalentes o actualizar versiones documentales no califica como innovación.'
        },
        {
          id: 'm5-cp2',
          afterScene: 3,
          context: 'Una ficha radicada con código INN-SOF-20261-002 ya pasó la revisión de Coordinación de Investigaciones y figura en estado "aprobado" dentro del Repositorio Final del Portal CTO. Un mes después, el autor detecta una errata menor en el resumen e intenta borrar la ficha para subir una nueva.',
          question: '¿Cómo responde la arquitectura de seguridad (RLS) del Portal CTO y cuál es su justificación institucional?',
          options: [
            'Permite eliminar la ficha durante los primeros treinta días hábiles y reasigna el mismo consecutivo al nuevo borrador.',
            'Desbloquea automáticamente el borrador guardado cada 15 segundos para sobrescribir la versión aprobada sin nueva revisión.',
            'Bloquea la edición pública y niega el borrado (DELETE) para preservar la integridad auditable ante pares y Minciencias.',
            'Transfiere la ficha al Comité Curricular del programa para que cualquier docente del área corrija el resumen en línea.'
          ],
          correct: 2,
          feedbackOk: 'Muy bien: una vez aprobada en Repositorio Final, las políticas RLS bloquean la edición pública y el borrado para garantizar trazabilidad auditable.',
          feedbackRetry: 'El autoguardado aplica únicamente en estado "borrador"; tras pasar a "aprobado", la ficha queda inalterable para resguardar la evidencia.'
        }
      ]
    }
  },
  laboratorio: {
    title: 'Laboratorio I+D+i: filtro de innovación y radicado CTO',
    intro: 'Comprueba si una iniciativa califica como innovación según el Manual de Oslo y DANE/Minciencias, y genera su nomenclatura oficial de radicado en el Portal CTO.',
    aiConnection: [
      { lesson: 'Lección 05 · Búsqueda verificada (RAG agéntico)', concept: 'Consulta en bucle reflexivo', teacherUse: 'Fundamentar estados del arte sobre PDFs y artículos verificados sin inventar DOIs ni autores.' },
      { lesson: 'Lección 08 · Patrones multiagente', concept: 'Roles especializados', teacherUse: 'Separar un agente buscador, un verificador metodológico y un revisor de APA 7.ª edición.' },
      { lesson: 'Lección 11 · Protocolos abiertos (MCP y A2A)', concept: 'Conexión estandarizada', teacherUse: 'Conectar de manera ordenada los agentes de investigación con bibliotecas digitales y catálogos.' },
      { lesson: 'Lección 18 · Seguridad con recibos verificables', concept: 'Auditoría criptográfica', teacherUse: 'Registrar qué fuentes consultó y qué cambios propuso el agente para respaldo del Comité de Ética.' }
    ],
    simulatorId: 'sim-m5'
  },
  evaluacion: {
    passingScorePct: 80,
    intro: 'Seis casos reales sobre COLLEGIUM, líneas institucionales, criterio de innovación, Portal CTO e investigación agéntica. Aprobación mínima: 80% (5/6) para ganar Explorador Científico.',
    questions: [
      {
        id: 'm5-q1',
        competencia: 'Criterio de innovación (Oslo / Minciencias)',
        afirmacion: 'Diferencia una innovación verdadera de cambios estéticos o actualizaciones documentales rutinarias.',
        evidencia: 'Guia_documentacion_innovaciones.pdf (pp. 1–2)',
        contexto: 'Un área administrativa actualiza la versión de su formato de control de asistencia (cambia el encabezado a versión 4 y ajusta colores) y solicita registrarlo en el Portal CTO como "Innovación de proceso" para indicadores de investigación.',
        pregunta: 'Con base en la Guía Orientadora de Innovaciones (DANE EDITS / Minciencias / Manual de Oslo), esa solicitud debe:',
        opciones: [
          'Aprobarse como innovación de producto o servicio, porque cualquier ajuste visual en un formato institucional mejora la experiencia de los usuarios internos.',
          'Rechazarse como innovación, pues los cambios estéticos y la actualización de versiones de documentos de sistemas de gestión están expresamente excluidos.',
          'Aprobarse como innovación organizativa si los archivos anexos cumplen con el límite máximo de 5 MB y citan referencias en normas APA 7.ª edición.',
          'Registrarse como innovación comercial al considerarse un nuevo método de presentación para la acreditación de programas ante el consejo académico.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'La Guía Orientadora excluye de manera explícita los cambios estéticos y la actualización de versiones de documentos dentro de los sistemas de gestión, porque no introducen una característica significativamente nueva o mejorada en el proceso o servicio.',
        retroalimentacion_distractores: 'La A confunde diseño gráfico con innovación de producto; la C confunde requisitos técnicos del portal con novedad científica; la D aplica mal el concepto de innovación comercial.'
      },
      {
        id: 'm5-q2',
        competencia: 'Integración de funciones investigativas',
        afirmacion: 'Comprende el diagnóstico y propósito del Proyecto Integrador Institucional I+D+i 2026.',
        evidencia: 'PROYECTO INTEGRADOR I+D+i (pp. 1–2) · Gantt Macro',
        contexto: 'Un programa ejecuta proyectos de aula, un semillero y jornadas de extensión de manera aislada, sin vincularlos a las tres líneas institucionales ni registrarlos en CvLAC/GrupLAC. Al llegar la medición de Minciencias, no logra demostrar masa crítica ni continuidad.',
        pregunta: '¿Qué problema estructural señalado por el Proyecto Integrador I+D+i 2026 refleja exactamente este caso?',
        opciones: [
          'La sobreproducción de artículos en revistas indexadas internacionales sin articulación suficiente con los cursos electivos de los primeros semestres.',
          'La ausencia de un comité de ética y editorial en la institución, lo que impide evaluar la calidad de los productos desarrollados en clase.',
          'La exigencia normativa de registrar cada proyecto estudiantil de forma independiente en lugar de vincularlos a un proyecto macro institucional.',
          'La fragmentación operativa que impide trazar los procesos como investigación en sentido amplio y debilita los productos puntuables para COLLEGIUM.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'El Proyecto Integrador I+D+i diagnostica justamente esa fragmentación histórica y plantea articular prácticas, semilleros, experiencias significativas y extensión bajo las tres líneas institucionales para fortalecer al grupo COLLEGIUM.',
        retroalimentacion_distractores: 'La A describe el problema inverso; la B ignora la existencia real del Comité de Ética y Editorial (PEI p. 26); la C contradice el propósito del proyecto macro.'
      },
      {
        id: 'm5-q3',
        competencia: 'Trazabilidad y seguridad en el Portal CTO',
        afirmacion: 'Aplica las reglas de borrador, aprobación y Row Level Security del Portal de Investigaciones CTO.',
        evidencia: 'PROJECT_MEMORY.md (Portal CTO, sec. 3, 5 y 6)',
        contexto: 'Una docente registró una experiencia significativa de Ingeniería en Desarrollo de Software, pero una vez que Coordinación de Investigaciones la aprobó en el Repositorio Final, la docente intenta editarla públicamente o eliminarla para corregir un dato antiguo.',
        pregunta: '¿Cómo responde la arquitectura del Portal CTO y con qué propósito?',
        opciones: [
          'Bloquea la edición pública y niega el borrado (DELETE) mediante políticas RLS al pasar a "aprobado", garantizando trazabilidad e inalterabilidad auditable.',
          'Mantiene editable el registro de forma abierta durante seis meses después de aprobado, permitiendo actualizar radicados sin intervención de Coordinación.',
          'Permite eliminar la ficha anterior con un botón público de reinicio y genera un consecutivo diferente reemplazando la trazabilidad histórica en Supabase.',
          'Restaura automáticamente una versión anterior desde el autoguardado local cada 15 segundos, sobrescribiendo el dictamen del Coordinador de Investigaciones.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'Mientras está en "borrador" se permite editar (con autoguardado cada 15 s). Al pasar a "aprobado" en el Repositorio Final se bloquea la edición pública y RLS impide DELETE público para proteger la integridad del repositorio.',
        retroalimentacion_distractores: 'La B y la C rompen la inalterabilidad y la política RLS; la D confunde el autoguardado temporal de borradores con el registro aprobado.'
      },
      {
        id: 'm5-q4',
        competencia: 'Alineación a líneas institucionales',
        afirmacion: 'Ubica proyectos interdisciplinares en las tres líneas institucionales vigentes.',
        evidencia: 'MATRIZ_RELACION_LINEAS_INSTITUCIONALES (1).xlsx',
        contexto: 'Un equipo de la Especialización en Innovación Educativa en Entornos Virtuales diseña materiales accesibles para reducir la brecha digital en comunidades rurales de Santander.',
        pregunta: '¿A cuál línea institucional se articula directamente esa propuesta?',
        opciones: [
          'Productividad, Innovación y Sostenibilidad, enfocada en competitividad empresarial, automatización industrial y sistemas de gestión financiera.',
          'Gestión Social, Participación y Desarrollo Sostenible, orientada exclusivamente a estudios jurídicos y ordenamiento territorial municipal.',
          'Educación, Inclusión Social y Desarrollo Humano, donde cruza la línea de Inclusión y Equidad en Entornos Virtuales de la matriz institucional.',
          'A una cuarta línea de infraestructura física y redes de telecomunicaciones aprobada de forma independiente por cada cohorte de posgrado.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'En la Matriz oficial XLSX, la línea "Inclusión y Equidad en Entornos Virtuales" cruza directamente con la línea institucional 3: "Educación, Inclusión Social y Desarrollo Humano".',
        retroalimentacion_distractores: 'La A corresponde al eje productivo/tecnológico; la B reduce indebidamente el alcance social; la D inventa una cuarta línea inexistente (la institución define tres).'
      },
      {
        id: 'm5-q5',
        competencia: 'Rigor bibliográfico con Agentic RAG',
        afirmacion: 'Aplica Agentic RAG (Lección 05) para prevenir alucinaciones en investigación académica.',
        evidencia: 'microsoft/ai-agents-for-beginners (Lección 05) + Comité de Ética y Editorial',
        contexto: 'Un semillero entrega un estado del arte redactado con un chatbot genérico. El tutor revisa tres citas y descubre que los autores existen, pero el título y el DOI no corresponden a ningún artículo publicado.',
        pregunta: '¿Qué práctica de Agentic RAG y ética investigativa deben adoptar para corregir el flujo?',
        opciones: [
          'Conservar los nombres de los autores reconocidos y sustituir los enlaces DOI por búsquedas generales en Wikipedia para sostener la lectura del documento.',
          'Aplicar Agentic RAG sobre fuentes indexadas reales (PDFs y DOIs verificables), evaluar suficiencia de evidencia y auditar cada cita en APA 7.ª antes del Comité.',
          'Usar un RAG estático de una sola consulta sin validar si los fragmentos recuperados respaldan realmente las afirmaciones del marco teórico.',
          'Pedir a un segundo modelo generativo sin acceso a bases de datos que verifique de memoria cuáles títulos parecen más cercanos a los publicados.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'Agentic RAG fundamenta cada afirmación en documentos recuperados de fuentes confiables y evalúa si la evidencia basta antes de redactar. La verificación humana final protege la integridad científica.',
        retroalimentacion_distractores: 'La A sustituye literatura científica por fuentes no arbitradas; la C omite el ciclo de verificación; la D pide a un modelo sin acceso que valide por memoria.'
      },
      {
        id: 'm5-q6',
        competencia: 'Interoperabilidad y seguridad agéntica',
        afirmacion: 'Distingue el aporte de MCP/A2A (Lección 11) y recibos criptográficos (Lección 18) en I+D+i.',
        evidencia: 'microsoft/ai-agents-for-beginners (Lecciones 11 y 18)',
        contexto: 'Un laboratorio universitario integra varios agentes que consultan repositorios académicos, extraen tablas de datos y preparan resúmenes para revisión de pares. El Comité de Ética exige demostrar qué agente tocó cada archivo y cómo se evitó alterar datos originales.',
        pregunta: '¿Qué combinación de lecciones de microsoft/ai-agents-for-beginners responde técnicamente a esa exigencia?',
        opciones: [
          'Aplicar únicamente Agent Memory (Lección 13) para guardar las conversaciones en caché local y omitir protocolos de integración entre herramientas externas.',
          'Usar agentes de navegador (Lección 15) con permisos totales de escritura para modificar directamente los archivos originales dentro del repositorio institucional.',
          'Implementar modelos locales (Lección 17) sin registro de auditoría, asumiendo que ejecutar un agente fuera de la nube elimina todo riesgo de alteración.',
          'Usar protocolos estándar MCP/A2A (Lección 11) para conectar agentes de forma controlada y recibos criptográficos (Lección 18) que auditen cada acción.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'MCP/A2A estandarizan la comunicación entre herramientas y agentes sin acoplamientos frágiles, mientras la Lección 18 aporta recibos verificables que sostienen auditoría e integridad.',
        retroalimentacion_distractores: 'La A no estandariza conexiones ni auditoría; la B expone archivos originales a modificación; la C confunde privacidad local con trazabilidad.'
      }
    ]
  }
});
