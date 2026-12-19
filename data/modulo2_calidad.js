window.TO_OVA_MODULES = window.TO_OVA_MODULES || [];
window.TO_OVA_MODULES.push({
  id: 'm2-calidad',
  order: 2,
  code: 'Módulo 2',
  title: 'Alta Calidad, SIAC y Proyecto Educativo del Programa (PEP)',
  shortTitle: 'Alta Calidad',
  badgeId: 'medalla-calidad',
  duration: '50 min',
  icon: 'fa-award',
  accentColor: '#006837',
  coverImage: 'assets/illustrations/m2_calidad.jpg',
  heroSubtitle: 'Conecta el Sistema Interno de Aseguramiento de la Calidad (SIAC), el Decreto 1330 de 2019, el Acuerdo 01 de 2025 del CESU y la construcción colegiada del PEP.',
  sources: [
    'Decreto 1330 de 2019 (MEN)',
    'Acuerdo 01 de 2025 (CESU)',
    'Lineamientos CNA de Acreditación',
    'OVA Institucional — Construcción del PEP',
    'INVESTIGACIÓN_SIAC.HTML'
  ],
  aiLessonsLinked: ['09-metacognition', '12-context-engineering'],
  apertura: {
    storyTitle: 'Dos semanas antes de la visita de pares académicos',
    storyText: 'Te invitan a revisar la carpeta del programa. Todo luce ordenado: actas, fotos de salones, listados de computadores. Pero el par académico hace una pregunta sencilla: "Enséñenme dónde demuestran que sus estudiantes logran lo que promete el perfil de egreso y cómo ese logro cambió algo en Santander". Silencio. Ese silencio es la diferencia entre cumplir un trámite de papel y vivir un Sistema Interno de Aseguramiento de la Calidad.',
    reflectionPrompt: 'Si hoy un par te pidiera una sola evidencia de tu clase que pruebe un Resultado de Aprendizaje real, ¿cuál mostrarías sin dudar?',
    objectives: [
      'Articular la Ley 30 de 1992, la Ley 1188 de 2008, el DUR 1075 de 2015, el Decreto 1330 de 2019 y el Acuerdo 01 de 2025 del CESU sin confundir sus alcances.',
      'Reconocer el PEP como carta de navegación académica (8 insumos, 10 secciones estructurales y actores colegiados).',
      'Distinguir cuándo un informe de autoevaluación se queda en insumos físicos y cuándo demuestra capacidades, logros e impacto regional.',
      'Usar ingeniería de contexto y metacognición agéntica (Lecciones 09 y 12) para auditar la coherencia documental sin delegar el juicio académico.'
    ],
    keyTakeaway: 'Como resume la visión del PEI: calidad es decir lo que hacemos, hacer lo que decimos, comprobarlo con evidencias y mejorarlo.'
  },
  marco: {
    intro: 'Este recorrido adapta y amplía el modelo real de OVA_PEP_Certificado.html del proyecto, renovando el reconocimiento hacia medallas digitales temáticas y reforzando la trazabilidad normativa.',
    cards: [
      {
        icon: 'fa-landmark',
        title: 'Ley 30 de 1992',
        tag: 'Base legal',
        text: 'Organiza el servicio público de educación superior en Colombia y consagra la autonomía universitaria junto con la inspección y vigilancia estatal sobre la calidad (art. 6 literal c).',
        sourceRef: 'Decreto 1330 de 2019, p. 1 · OVA PEP'
      },
      {
        icon: 'fa-file-contract',
        title: 'Ley 1188 de 2008',
        tag: 'Registro calificado',
        text: 'Establece las condiciones obligatorias de calidad (de programa e institucionales) para obtener y renovar el registro calificado antes de ofertar cualquier programa en un lugar específico.',
        sourceRef: 'OVA PEP · Decreto 1330 de 2019, p. 1'
      },
      {
        icon: 'fa-book',
        title: 'Decreto 1075 de 2015 (DUR)',
        tag: 'Compilación',
        text: 'Decreto Único Reglamentario del Sector Educación. Reúne y organiza la reglamentación educativa para evitar normas aisladas sin articulación legal.',
        sourceRef: 'OVA PEP, Módulo 1'
      },
      {
        icon: 'fa-balance-scale-right',
        title: 'Decreto 1330 de 2019',
        tag: 'Resultados de Aprendizaje',
        text: 'Sustituye el Capítulo 2 del Título 3 (Parte 5, Libro 2) del DUR 1075. Moderniza el aseguramiento de la calidad poniendo los Resultados de Aprendizaje en el centro de la evaluación.',
        sourceRef: 'Decreto 1330 de 2019, p. 1'
      },
      {
        icon: 'fa-award',
        title: 'Acuerdo 01 de 2025 (CESU)',
        tag: 'Alta Calidad',
        text: 'Actualiza el modelo de acreditación voluntaria en alta calidad. Supera el conteo exclusivo de insumos físicos y exige evidenciar capacidades, resultados, logros e impactos sociales y territoriales.',
        sourceRef: 'OVA PEP · Bienestar.html (Factor 9)'
      },
      {
        icon: 'fa-sitemap',
        title: 'El PEP como documento vivo',
        tag: 'SIAC',
        text: 'Materializa el PEI en una disciplina concreta. Sirve al registro calificado, a la gestión de recursos, a la autoevaluación continua, a la guía curricular y a la ruta de acreditación.',
        sourceRef: 'OVA PEP, Módulos 1 y 5'
      }
    ],
    accordions: [
      {
        title: 'Los 8 insumos indispensables para construir o actualizar el PEP',
        badge: 'OVA PEP · Módulo 2',
        body: '<ol style="margin-left:18px;line-height:1.7;"><li><strong>PEI Institucional:</strong> misión, visión, valores y modelo pedagógico.</li><li><strong>Normativa vigente:</strong> Ley 30, Ley 1188, DUR 1075, Decreto 1330 y Acuerdo 01 de 2025.</li><li><strong>Epistemología disciplinar:</strong> cómo se construye y valida el conocimiento en la profesión.</li><li><strong>Contexto laboral:</strong> tendencias del Observatorio Laboral para la Educación (OLE) y C.N.O.</li><li><strong>Autoevaluación:</strong> brechas reales entre lo prometido y lo vivido.</li><li><strong>Reglamentos internos:</strong> estatutos, derechos, deberes y debido proceso.</li><li><strong>Contexto regional:</strong> problemas sociales, económicos y ambientales de Santander y el país.</li><li><strong>Sector productivo:</strong> demandas reales de empresas, gremios y comunidades.</li></ol>',
        sourceRef: 'OVA_PEP_Certificado.html, Módulo 2'
      },
      {
        title: 'Las 10 secciones estructurales del Proyecto Educativo del Programa',
        badge: 'OVA PEP · Módulo 3',
        body: '<p>Un PEP sólido articula: (1) <strong>Identificación</strong> (cédula legal SNIES: metodología, créditos y lugar), (2) <strong>Contexto histórico</strong> (origen e hitos), (3) <strong>Fundamentación</strong> (marco epistemológico y teórico, nunca solo anécdotas), (4) <strong>Justificación</strong> (porqué y para qué frente a la región), (5) <strong>Perfiles</strong> (ingreso, formación y egreso integral), (6) <strong>Currículo y Resultados de Aprendizaje</strong>, (7) <strong>Pedagogía</strong> (cómo se enseña y evalúa), (8) <strong>Investigación</strong>, (9) <strong>Proyección social / Extensión</strong> y (10) <strong>Gestión académica y recursos</strong>.</p>',
        sourceRef: 'OVA_PEP_Certificado.html, Módulo 3'
      },
      {
        title: 'Actores que validan la calidad (nadie diseña solo)',
        badge: 'OVA PEP · Módulo 4',
        body: '<p><strong>Comité Curricular y Consejo Académico:</strong> validan técnicamente y aprueban formalmente cualquier cambio. <strong>Cuerpo Docente:</strong> materializa la fundamentación disciplinar. <strong>Egresados:</strong> aportan la prueba empírica de cómo opera el perfil en el trabajo real. <strong>Sector Productivo:</strong> retroalimenta competencias demandadas. <strong>Director de Programa:</strong> articula autoevaluación, actualización curricular y vínculo externo (va mucho más allá de gestionar matrículas).</p>',
        sourceRef: 'OVA_PEP_Certificado.html, Módulo 4'
      }
    ]
  },
  multimedia: {
    timelineTitle: 'De la norma nacional al aprendizaje en clase',
    timeline: [
      { step: '01', title: 'Marco legal habilitante', subtitle: 'Ley 30/1992 · Ley 1188/2008 · DUR 1075/2015', detail: 'Establecen que ofrecer educación superior es un servicio público sujeto a registro calificado obligatorio por programa y lugar de desarrollo.' },
      { step: '02', title: 'Enfoque en el estudiante', subtitle: 'Decreto 1330 de 2019', detail: 'Desplaza el centro desde una lista de insumos hacia los Resultados de Aprendizaje verificables y la coherencia del sistema interno (SIAC).' },
      { step: '03', title: 'Construcción participativa del PEP', subtitle: 'Insumos + 10 secciones + cuerpos colegiados', detail: 'Traduce el PEI a una disciplina concreta con voz de docentes, estudiantes, egresados y sector productivo.' },
      { step: '04', title: 'Autoevaluación e impacto', subtitle: 'Acuerdo 01 de 2025 CESU', detail: 'Evalúa de forma voluntaria y rigurosa las capacidades, logros e impacto social del programa y la institución para optar por Alta Calidad.' }
    ],
    flipCards: [
      { icon: 'fa-file-signature', frontTitle: 'Registro Calificado vs. Acreditación', frontHint: 'Clic para distinguir', backTitle: 'Obligatorio vs. Voluntario', backText: 'El registro calificado (Dec. 1330) habilita legalmente la oferta. La acreditación (Acuerdo 01/2025) reconoce excelencia e impacto social, pero no exime de cumplir el registro.' },
      { icon: 'fa-microscope', frontTitle: 'Fundamentación vs. Historia', frontHint: 'Clic para distinguir', backTitle: 'No las confundas en el PEP', backText: 'Contexto histórico relata cómo nació el programa. Fundamentación explica bajo qué teorías científicas y postura epistemológica se valida su saber.' },
      { icon: 'fa-users-cog', frontTitle: 'Rol de los Egresados', frontHint: 'Clic para revisar', backTitle: 'Cable a tierra laboral', backText: 'Valida si el perfil de egreso funciona en el mundo real o si el currículo se quedó atrás frente al mercado.' },
      { icon: 'fa-money-check-alt', frontTitle: 'PEP y Presupuesto', frontHint: 'Clic para revisar', backTitle: 'Gestión de recursos', backText: 'Sirve para argumentar técnicamente inversiones (laboratorios, simuladores, bibliografía) indispensables para cumplir los RA prometidos.' }
    ],
    imageGallery: [
      { src: 'assets/ai-agents/context-types.png', caption: 'Ingeniería de contexto (Lección 12 de Microsoft): cómo organizar normas, actas y syllabus antes de consultar un agente.', credit: 'microsoft/ai-agents-for-beginners · 12-context-engineering' },
      { src: 'assets/ai-agents/importance-of-metacognition.png', caption: 'Metacognición en agentes (Lección 09): verificar si una respuesta normativa se apoya en evidencia o en supuestos.', credit: 'microsoft/ai-agents-for-beginners · 09-metacognition' }
    ],
    video: {
      title: 'Metacognición e ingeniería de contexto para auditoría de calidad SIAC',
      youtubeId: 'His9R6gw6Ec',
      lessonRef: 'microsoft/ai-agents-for-beginners · Lección 09',
      duration: 'Guion breve 3 min + video oficial',
      description: 'Descubre cómo aplicar la metacognición agéntica al revisar informes de autoevaluación y matrices de coherencia del PEP.',
      scriptScenes: [
        { time: '00:00', title: '¿Por qué fallan los resúmenes automáticos?', narration: 'Cuando le pegas un texto sin contexto normativo a un chat común, te devuelve frases bonitas pero inventa requisitos. En calidad educativa eso cuesta observaciones en sala.', visualNote: 'Comparativa entre informe genérico e informe con citas exactas.' },
        { time: '01:00', title: 'Contexto curado primero', narration: 'La Lección 12 enseña a separar reglas fijas (Decreto 1330, PEI), memoria del programa (actas previas) y datos del periodo. Eso evita mezclar normativas derogadas.', visualNote: 'Diagrama context-types.png.' },
        { time: '02:00', title: 'Paso de autochequeo', narration: 'Antes de aprobar un capítulo del PEP, aplica metacognición: pide revisar si cada afirmación tiene un soporte real en el repositorio y valida tú el hallazgo.', visualNote: 'Diagrama importance-of-metacognition.png.' }
      ]
    }
  },
  laboratorio: {
    title: 'Laboratorio práctico: coherencia PEP e ingeniería de contexto',
    intro: 'Pon a prueba distintos escenarios frente a visitas de pares y revisa cómo las lecciones 09 y 12 de Microsoft ayudan a auditar documentos SIAC con rigor.',
    aiConnection: [
      { lesson: '09-metacognition', concept: 'Autoevaluación y reflexión en bucle', teacherUse: 'Detectar afirmaciones sin evidencia probatoria dentro de borradores de autoevaluación antes de enviarlos al Comité de Calidad.' },
      { lesson: '12-context-engineering', concept: 'Estructuración limpia de contexto', teacherUse: 'Separar Decreto 1330, Acuerdo 01 de 2025, PEI y actas vigentes para evitar respuestas ambiguas o desactualizadas.' }
    ],
    simulatorId: 'sim-m2'
  },
  evaluacion: {
    passingScorePct: 80,
    intro: 'Seis casos tipo ICFES/PISA basados en el Decreto 1330, DUR 1075, Ley 1188, Acuerdo 01 de 2025 y el modelo real de OVA_PEP. Aprueba con mínimo 80% (5/6) para ganar Guardián de la Alta Calidad.',
    questions: [
      {
        id: 'm2-q1',
        competencia: 'Concurrencia normativa en calidad',
        afirmacion: 'Distingue la vigencia obligatoria del registro calificado (Decreto 1330) frente a la acreditación de alta calidad (Acuerdo 01 de 2025).',
        evidencia: 'Decreto 1330 de 2019 · Acuerdo 01 de 2025 CESU · OVA PEP M1',
        contexto: 'Un programa acreditado en alta calidad prepara la renovación de su registro calificado. En el documento maestro, su líder afirma que, por tener acreditación vigente bajo el Acuerdo 01 de 2025, no necesita demostrar coherencia entre Resultados de Aprendizaje y perfil de egreso, y basta con mostrar proyectos de impacto regional.',
        pregunta: 'Frente a la articulación normativa vigente en Colombia, esa postura es:',
        opciones: [
          'Acertada, porque la acreditación del Acuerdo 01 de 2025 sustituye en todos los casos la renovación de condiciones de calidad del Decreto 1330 de 2019.',
          'Incoherente, porque el Decreto 1330 exige demostrar Resultados de Aprendizaje y coherencia curricular sin importar si el programa ya está acreditado.',
          'Válida bajo el DUR 1075 de 2015, ya que este decreto compila únicamente normas de infraestructura y deja opcional el seguimiento a resultados formativos.',
          'Suficiente siempre que los proyectos de impacto regional se radiquen con aval del sector productivo y sin incluir evidencia académica de los estudiantes.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'La acreditación en alta calidad (Acuerdo 01 de 2025) es un reconocimiento adicional de impacto y autorregulación, pero no exonera al programa de demostrar las condiciones habilitantes del registro calificado (Decreto 1330 de 2019), cuyo eje son los Resultados de Aprendizaje.',
        retroalimentacion_distractores: 'La A confunde habilitación con excelencia; la C tergiversa la función compiladora del DUR 1075; la D separa erróneamente impacto externo y aprendizaje.'
      },
      {
        id: 'm2-q2',
        competencia: 'Evaluación del impacto en alta calidad',
        afirmacion: 'Diferencia un reporte centrado en insumos de un informe alineado al Acuerdo 01 de 2025.',
        evidencia: 'Acuerdo 01 de 2025 CESU · OVA PEP M1',
        contexto: 'Un informe de autoevaluación con fines de acreditación dedica cuarenta páginas a listar cuántos televisores, licencias y escritorios se compraron en cinco años. No incluye datos sobre mejora de competencias, retención, inserción laboral ni transformaciones en el territorio.',
        pregunta: 'Según el enfoque del Acuerdo 01 de 2025 del CESU, el informe resulta:',
        opciones: [
          'Suficiente, pues la acreditación en alta calidad se concentra en verificar la dotación física y tecnológica acumulada por la institución en los últimos años.',
          'Adecuado para programas de pregrado, dado que la medición de impacto social y territorial solo se solicita en procesos de acreditación de doctorados.',
          'Conforme con la Ley 1188 de 2008, ya que el registro calificado y la acreditación evalúan exclusivamente el monto presupuestal ejecutado en infraestructura.',
          'Insuficiente, porque el modelo 2025 supera la sola lista de insumos y pide probar capacidades, logros, resultados e impactos reales en la sociedad y la región.'
        ],
        correcta: 3,
        retroalimentacion_correcta: 'El modelo 2025 sigue valorando los insumos, pero el centro de juicio está en los procesos, capacidades, resultados, logros e impactos verificables en el entorno académico y social.',
        retroalimentacion_distractores: 'La A reduce la calidad a compras físicas; la B restringe indebidamente el impacto a doctorados; la C confunde inversión presupuestal con aseguramiento de resultados.'
      },
      {
        id: 'm2-q3',
        competencia: 'Análisis estructural del PEP',
        afirmacion: 'Identifica errores categoriales entre las diez secciones del PEP.',
        evidencia: 'OVA_PEP_Certificado.html (Módulo 3)',
        contexto: 'En la revisión de un PEP de una nueva especialización, la sección llamada "Fundamentación" contiene únicamente una crónica de cómo los fundadores viajaron en 1998 a conocer experiencias académicas y firmaron el acta de creación del programa. No hay marcos teóricos ni científicos de la disciplina.',
        pregunta: '¿Qué error cometió el equipo redactor en la estructura del PEP?',
        opciones: [
          'Ubicar la Justificación socioeconómica dentro del apartado de Identificación legal ante el SNIES, omitiendo la duración en créditos del plan de estudios.',
          'Presentar el perfil de egreso dentro del capítulo de investigación formativa, desplazando los requisitos de admisión hacia el reglamento de bienestar.',
          'Confundir el Contexto Histórico (relato fundacional e hitos) con la Fundamentación epistemológica y teórica que sustenta el objeto de estudio disciplinar.',
          'Omitir los anexos financieros de la gestión de recursos, que según la Ley 1188 de 2008 deben redactarse obligatoriamente antes que los hitos históricos.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'El Contexto Histórico cuenta cómo nació y maduró el programa; la Fundamentación responde bajo qué teorías y criterios científicos se construye el conocimiento en esa disciplina.',
        retroalimentacion_distractores: 'La A, la B y la D describen desajustes entre otras secciones del PEP (Justificación, Perfiles y Gestión de recursos) que no corresponden al error observado en Fundamentación.'
      },
      {
        id: 'm2-q4',
        competencia: 'Coherencia epistemológica',
        afirmacion: 'Detecta contradicciones entre el enfoque declarado y la evaluación aplicada en el aula.',
        evidencia: 'OVA PEP M2 · PEI (Formación en Contextos de Aplicación)',
        contexto: 'Un programa declara en su PEP un enfoque constructivista crítico y de formación en contextos de aplicación. Al revisar las guías de aula, el 90 % de la nota final proviene de exámenes de memoria literal sin estudios de caso, proyectos ni reflexión práctica.',
        pregunta: 'A la luz de la coherencia del PEP y del modelo institucional, este hallazgo evidencia:',
        opciones: [
          'Una fractura epistemológica y pedagógica, pues el método evaluativo contradice la forma en que el programa declara que se construye el conocimiento.',
          'Una alineación adecuada con el Decreto 1330 de 2019, ya que las pruebas memorísticas estandarizadas son la única evidencia válida para medir competencias.',
          'Una debilidad exclusivamente en la sección de Identificación del programa, pues el lugar de desarrollo y los créditos determinan el tipo de evaluación.',
          'Un cumplimiento del enfoque constructivista, dado que la memorización rigurosa garantiza por sí sola la transferencia a problemas reales del entorno.'
        ],
        correcta: 0,
        retroalimentacion_correcta: 'Cuando se declara aprendizaje activo o en contextos de aplicación, la evaluación también debe exigir análisis, transferencia y decisión. Evaluar solo memoria literal rompe la coherencia entre teoría declarada y práctica real.',
        retroalimentacion_distractores: 'La B y la D contradicen tanto el constructivismo como el Decreto 1330; la C atribuye el problema a metadatos administrativos (SNIES) ajenos a la evaluación.'
      },
      {
        id: 'm2-q5',
        competencia: 'Gobernanza participativa en calidad',
        afirmacion: 'Reconoce el papel irremplazable de los egresados y cuerpos colegiados en el rediseño curricular.',
        evidencia: 'OVA_PEP_Certificado.html (Módulo 4) y PEI (pp. 26 y 47)',
        contexto: 'Tras detectar una caída en la inserción laboral, el coordinador ajusta la malla curricular con dos profesores cercanos sin convocar al Comité Curricular, ni escuchar a los egresados, ni pasar el cambio por el Consejo Académico.',
        pregunta: 'Desde el ecosistema de calidad institucional, ¿qué fallo crítico invalida ese ajuste?',
        opciones: [
          'Haber consultado a docentes internos antes de solicitar al sector productivo externo la aprobación definitiva y vinculante de la nueva malla curricular.',
          'Omitir la validación técnica colegiada (Comité Curricular), la aprobación del Consejo Académico y la lectura empírica de egresados y sector productivo.',
          'Basar la revisión en datos de empleabilidad del Observatorio Laboral en lugar de conservar intacto el plan aprobado en el primer registro calificado.',
          'No haber enviado la propuesta de ajuste curricular directamente a la Asamblea General de Corporados antes de realizar el diagnóstico disciplinar.'
        ],
        correcta: 1,
        retroalimentacion_correcta: 'El diseño y actualización curricular es colegiado: requiere validación técnica del Comité Curricular, aprobación del Consejo Académico y retroalimentación de egresados y sector productivo.',
        retroalimentacion_distractores: 'La A traslada erróneamente la aprobación al sector externo; la C frena la mejora continua; la D escala a una instancia societaria que no aprueba microcurrículos.'
      },
      {
        id: 'm2-q6',
        competencia: 'Ingeniería de contexto y rigor documental',
        afirmacion: 'Aplica conceptos de microsoft/ai-agents-for-beginners (Lecciones 09 y 12) para evitar alucinaciones normativas.',
        evidencia: 'microsoft/ai-agents-for-beginners (Lecciones 09 y 12)',
        contexto: 'Un equipo de autoevaluación quiere usar un agente de IA para revisar que su informe del PEP no tenga vacíos frente al Decreto 1330 de 2019 y al Acuerdo 01 de 2025. En la primera prueba no cargan ningún documento oficial y el modelo cita artículos inexistentes con tono muy convincente.',
        pregunta: '¿Qué ajuste técnico basado en las lecciones 09 y 12 corrige de raíz ese riesgo?',
        opciones: [
          'Incrementar la creatividad del modelo y redactar instrucciones más largas para que complete de memoria los artículos que falten en el borrador.',
          'Usar únicamente un agente de estilo ortográfico al final del proceso, asumiendo que las citas normativas ya fueron validadas por la coherencia del texto.',
          'Aplicar ingeniería de contexto cargando fuentes oficiales vigentes y sumar un paso de metacognición que contraste cada cita con el texto real antes de aceptarla.',
          'Dividir el informe en correos cortos sin anexar los decretos base para evitar que el modelo confunda los capítulos del Acuerdo 01 de 2025.'
        ],
        correcta: 2,
        retroalimentacion_correcta: 'La ingeniería de contexto (Lección 12) delimita las fuentes vigentes para que el agente no adivine de memoria. La metacognición (Lección 09) obliga a contrastar cada afirmación con la evidencia real antes de pasarla a humanos.',
        retroalimentacion_distractores: 'La A multiplica las alucinaciones; la B confunde redacción fluida con veracidad legal; la D deja al agente sin fuente primaria verificable.'
      }
    ]
  }
});
