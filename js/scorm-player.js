/* ============================================================================
   Motor Audiovisual e Interactivo tipo SCORM (Español de Colombia — es-CO)
   - Reproductor de cápsula audiovisual animada con voz es-CO, subtítulos y
     puntos de control obligatorios que pausan y bloquean el avance hasta
     responder correctamente.
   - Explorador visual interactivo (diagramas SVG 100 % en español + puntos
     calientes clicables con preguntas de contraste).
   - Persistencia estilo SCORM (lesson_status, puntos superados, nodos).
   ============================================================================ */

(function () {
  function getScormKey() {
    let doc = 'anon';
    try {
      const raw = sessionStorage.getItem('to_ova_session_v2');
      if (raw) {
        const s = JSON.parse(raw);
        if (s && s.teacherDoc) doc = String(s.teacherDoc).replace(/[^a-zA-Z0-9_-]/g, '');
      }
    } catch (e) { /* ignore */ }
    return `to_ova_scorm_v4_${doc}`;
  }

  function loadScorm() {
    try {
      const raw = localStorage.getItem(getScormKey());
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveScorm(data) {
    try {
      localStorage.setItem(getScormKey(), JSON.stringify(data));
    } catch (e) { /* ignore */ }
  }

  function defaultModState() {
    return {
      lessonStatus: 'incomplete',
      scenesWatched: [],
      videoPassed: [],
      hotspotsVisited: [],
      hotspotChecksPassed: [],
      secondsEngaged: 0
    };
  }

  function getModState(modId) {
    const all = loadScorm();
    if (!all[modId]) {
      all[modId] = defaultModState();
    } else {
      const def = defaultModState();
      all[modId] = Object.assign(def, all[modId]);
    }
    return all[modId];
  }

  function updateModState(modId, mutator) {
    const all = loadScorm();
    if (!all[modId]) {
      all[modId] = defaultModState();
    } else {
      all[modId] = Object.assign(defaultModState(), all[modId]);
    }
    mutator(all[modId]);
    saveScorm(all);
    return all[modId];
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function notifyToast(msg, type) {
    if (window.TO_APP && typeof window.TO_APP.showToast === 'function') {
      window.TO_APP.showToast(msg, type || 'success');
    }
  }

  /* ==================== DIAGRAMAS SVG 100 % EN ESPAÑOL DE COLOMBIA ==================== */
  function getSpanishDiagramSvg(diagramKey) {
    const diagrams = {
      'diag-m1': `
        <svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa de gobierno e identidad en español">
          <rect width="800" height="360" rx="16" fill="#FAF8F4"/>
          <rect x="0" y="0" width="800" height="54" rx="16" fill="#1A1A1B"/>
          <text x="28" y="34" fill="#FFFFFF" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="18" font-weight="800">GOBIERNO COLEGIADO Y ESTATUTO DOCENTE — TECNOLÓGICA DEL ORIENTE</text>
          <!-- Top node -->
          <rect x="260" y="74" width="280" height="52" rx="12" fill="#F39200"/>
          <text x="400" y="98" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">Asamblea General y Consejo Superior</text>
          <text x="400" y="116" text-anchor="middle" fill="#FFF5E6" font-size="11">Políticas generales y Código de Buen Gobierno</text>
          <line x1="400" y1="126" x2="400" y2="152" stroke="#1A1A1B" stroke-width="2.5"/>
          <line x1="150" y1="152" x2="650" y2="152" stroke="#1A1A1B" stroke-width="2.5"/>
          <line x1="150" y1="152" x2="150" y2="174" stroke="#1A1A1B" stroke-width="2.5"/>
          <line x1="400" y1="152" x2="400" y2="174" stroke="#1A1A1B" stroke-width="2.5"/>
          <line x1="650" y1="152" x2="650" y2="174" stroke="#1A1A1B" stroke-width="2.5"/>
          <!-- 3 columns -->
          <rect x="40" y="174" width="220" height="146" rx="12" fill="#FFFFFF" stroke="#006837" stroke-width="2.5"/>
          <text x="150" y="202" text-anchor="middle" fill="#006837" font-size="14" font-weight="800">Consejo Académico</text>
          <text x="150" y="226" text-anchor="middle" fill="#2D3238" font-size="12">Representación docente</text>
          <text x="150" y="246" text-anchor="middle" fill="#5C6470" font-size="11">Requisito: evaluación "Alto grado"</text>
          <text x="150" y="264" text-anchor="middle" fill="#5C6470" font-size="11">y cero sanciones disciplinarias</text>
          <text x="150" y="294" text-anchor="middle" fill="#F39200" font-size="11" font-weight="700">Comités curriculares y calidad</text>

          <rect x="290" y="174" width="220" height="146" rx="12" fill="#FFFFFF" stroke="#F39200" stroke-width="2.5"/>
          <text x="400" y="202" text-anchor="middle" fill="#E65100" font-size="14" font-weight="800">Evaluación 360° y Escalafón</text>
          <text x="400" y="226" text-anchor="middle" fill="#2D3238" font-size="12">Autoevaluación · Coevaluación</text>
          <text x="400" y="246" text-anchor="middle" fill="#2D3238" font-size="12">y Heteroevaluación estudiantil</text>
          <text x="400" y="270" text-anchor="middle" fill="#5C6470" font-size="11">Rúbrica 25/25/20/15/15 %</text>
          <text x="400" y="294" text-anchor="middle" fill="#006837" font-size="11" font-weight="700">Asistente (A2) · Asociado</text>

          <rect x="540" y="174" width="220" height="146" rx="12" fill="#FFFFFF" stroke="#1A1A1B" stroke-width="2.5"/>
          <text x="650" y="202" text-anchor="middle" fill="#1A1A1B" font-size="14" font-weight="800">Gestión en IFT-10-00 e IA</text>
          <text x="650" y="226" text-anchor="middle" fill="#2D3238" font-size="12">Syllabus y encuadre pedagógico</text>
          <text x="650" y="246" text-anchor="middle" fill="#5C6470" font-size="11">Cortes bloqueados al vencer</text>
          <text x="650" y="264" text-anchor="middle" fill="#5C6470" font-size="11">Habilitación no presentada: "N"</text>
          <text x="650" y="294" text-anchor="middle" fill="#E65100" font-size="11" font-weight="700">Supervisión humana en notas</text>
        </svg>`,
      'diag-m2': `
        <svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ecosistema de Aseguramiento de la Calidad en español">
          <rect width="800" height="360" rx="16" fill="#FAF8F4"/>
          <rect x="0" y="0" width="800" height="54" rx="16" fill="#006837"/>
          <text x="28" y="34" fill="#FFFFFF" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="18" font-weight="800">RUTA DE ALTA CALIDAD: REGISTRO CALIFICADO → SIAC → ACREDITACIÓN</text>
          <!-- 4 steps -->
          <rect x="30" y="96" width="165" height="205" rx="14" fill="#FFFFFF" stroke="#1A1A1B" stroke-width="2"/>
          <rect x="30" y="96" width="165" height="36" rx="12" fill="#1A1A1B"/>
          <text x="112" y="119" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">1. BASE LEGAL</text>
          <text x="112" y="156" text-anchor="middle" fill="#222" font-size="12" font-weight="700">Ley 30 de 1992</text>
          <text x="112" y="178" text-anchor="middle" fill="#222" font-size="12" font-weight="700">Ley 1188 de 2008</text>
          <text x="112" y="200" text-anchor="middle" fill="#222" font-size="12" font-weight="700">DUR 1075 de 2015</text>
          <text x="112" y="232" text-anchor="middle" fill="#5C6470" font-size="11">Servicio público con</text>
          <text x="112" y="248" text-anchor="middle" fill="#5C6470" font-size="11">licencia obligatoria</text>
          <text x="112" y="264" text-anchor="middle" fill="#5C6470" font-size="11">por sede y programa</text>

          <polygon points="203,198 217,190 217,206" fill="#F39200" transform="rotate(180 210 198)"/>

          <rect x="225" y="96" width="165" height="205" rx="14" fill="#FFFFFF" stroke="#F39200" stroke-width="2.5"/>
          <rect x="225" y="96" width="165" height="36" rx="12" fill="#F39200"/>
          <text x="307" y="119" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">2. DECRETO 1330</text>
          <text x="307" y="156" text-anchor="middle" fill="#E65100" font-size="12" font-weight="700">Resultados de</text>
          <text x="307" y="174" text-anchor="middle" fill="#E65100" font-size="12" font-weight="700">Aprendizaje (RA)</text>
          <text x="307" y="206" text-anchor="middle" fill="#5C6470" font-size="11">Eje obligatorio incluso</text>
          <text x="307" y="222" text-anchor="middle" fill="#5C6470" font-size="11">en programas ya</text>
          <text x="307" y="238" text-anchor="middle" fill="#5C6470" font-size="11">acreditados</text>
          <text x="307" y="272" text-anchor="middle" fill="#006837" font-size="11" font-weight="700">SIAC articulado</text>

          <polygon points="398,198 412,190 412,206" fill="#F39200" transform="rotate(180 405 198)"/>

          <rect x="420" y="96" width="165" height="205" rx="14" fill="#FFFFFF" stroke="#006837" stroke-width="2.5"/>
          <rect x="420" y="96" width="165" height="36" rx="12" fill="#006837"/>
          <text x="502" y="119" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">3. PEP VIVO</text>
          <text x="502" y="156" text-anchor="middle" fill="#006837" font-size="12" font-weight="700">8 insumos y</text>
          <text x="502" y="174" text-anchor="middle" fill="#006837" font-size="12" font-weight="700">10 secciones</text>
          <text x="502" y="206" text-anchor="middle" fill="#5C6470" font-size="11">Comité Curricular</text>
          <text x="502" y="222" text-anchor="middle" fill="#5C6470" font-size="11">+ Consejo Académico</text>
          <text x="502" y="238" text-anchor="middle" fill="#5C6470" font-size="11">+ Egresados y sector</text>
          <text x="502" y="272" text-anchor="middle" fill="#E65100" font-size="11" font-weight="700">Cero cambios solos</text>

          <polygon points="593,198 607,190 607,206" fill="#F39200" transform="rotate(180 600 198)"/>

          <rect x="615" y="96" width="155" height="205" rx="14" fill="#FFFFFF" stroke="#008C44" stroke-width="2.5"/>
          <rect x="615" y="96" width="155" height="36" rx="12" fill="#008C44"/>
          <text x="692" y="119" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">4. ACUERDO 01/25</text>
          <text x="692" y="156" text-anchor="middle" fill="#006837" font-size="12" font-weight="700">Impacto social</text>
          <text x="692" y="174" text-anchor="middle" fill="#006837" font-size="12" font-weight="700">y territorial</text>
          <text x="692" y="206" text-anchor="middle" fill="#5C6470" font-size="11">Supera los solos</text>
          <text x="692" y="222" text-anchor="middle" fill="#5C6470" font-size="11">insumos físicos</text>
          <text x="692" y="256" text-anchor="middle" fill="#1A1A1B" font-size="11" font-weight="700">Auditoría con IA:</text>
          <text x="692" y="272" text-anchor="middle" fill="#5C6470" font-size="10.5">contexto y chequeo</text>
        </svg>`,
      'diag-m3': `
        <svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitectura Curricular de 8 Semanas en español">
          <rect width="800" height="360" rx="16" fill="#FAF8F4"/>
          <rect x="0" y="0" width="800" height="54" rx="16" fill="#E65100"/>
          <text x="28" y="34" fill="#FFFFFF" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="18" font-weight="800">DISEÑO CURRICULAR EN BLOQUES DE 8 SEMANAS + TUTORÍA CON IA</text>
          <!-- Row 1 -->
          <rect x="35" y="76" width="350" height="115" rx="12" fill="#FFFFFF" stroke="#006837" stroke-width="2"/>
          <text x="55" y="102" fill="#006837" font-size="14" font-weight="800">Modalidad Presencial (1 : 2)</text>
          <text x="55" y="126" fill="#222" font-size="12">• 1 hora directa por 2 horas de trabajo autónomo</text>
          <text x="55" y="146" fill="#222" font-size="12">• 2 momentos de 8 semanas (corte S8 y S16)</text>
          <text x="55" y="166" fill="#5C6470" font-size="11.5">• Intensidad semanal duplicada en el bloque</text>

          <rect x="415" y="76" width="350" height="115" rx="12" fill="#FFFFFF" stroke="#F39200" stroke-width="2"/>
          <text x="435" y="102" fill="#E65100" font-size="14" font-weight="800">Modalidad Virtual (1 : 3)</text>
          <text x="435" y="126" fill="#222" font-size="12">• 1 hora de acompañamiento por 3 autónomas</text>
          <text x="435" y="146" fill="#222" font-size="12">• 1 hora sincrónica semanal + 3 unidades en LMS</text>
          <text x="435" y="166" fill="#5C6470" font-size="11.5">• Ingresos N1–N6 completan grupos existentes</text>

          <!-- Row 2 -->
          <rect x="35" y="212" width="230" height="118" rx="12" fill="#E9F5EE" stroke="#006837" stroke-width="2"/>
          <text x="150" y="240" text-anchor="middle" fill="#006837" font-size="13.5" font-weight="800">Resultado de Aprendizaje</text>
          <text x="150" y="264" text-anchor="middle" fill="#222" font-size="11.5">Verbo observable (Bloom)</text>
          <text x="150" y="282" text-anchor="middle" fill="#222" font-size="11.5">+ Objeto disciplinar</text>
          <text x="150" y="300" text-anchor="middle" fill="#222" font-size="11.5">+ Contexto real y rúbrica</text>

          <rect x="285" y="212" width="230" height="118" rx="12" fill="#FFF5E6" stroke="#F39200" stroke-width="2"/>
          <text x="400" y="240" text-anchor="middle" fill="#E65100" font-size="13.5" font-weight="800">Experiencia Significativa</text>
          <text x="400" y="264" text-anchor="middle" fill="#222" font-size="11.5">Antes: problema del entorno</text>
          <text x="400" y="282" text-anchor="middle" fill="#222" font-size="11.5">Durante: intervención guiada</text>
          <text x="400" y="300" text-anchor="middle" fill="#222" font-size="11.5">Después: evidencia e impacto</text>

          <rect x="535" y="212" width="230" height="118" rx="12" fill="#FFFFFF" stroke="#1A1A1B" stroke-width="2"/>
          <text x="650" y="240" text-anchor="middle" fill="#1A1A1B" font-size="13.5" font-weight="800">Agente Tutor en Español</text>
          <text x="650" y="264" text-anchor="middle" fill="#222" font-size="11.5">Herramientas exactas (cálculo)</text>
          <text x="650" y="282" text-anchor="middle" fill="#222" font-size="11.5">Memoria de dudas previas</text>
          <text x="650" y="300" text-anchor="middle" fill="#006837" font-size="11.5" font-weight="700">Pistas guía · nunca hace la tarea</text>
        </svg>`,
      'diag-m4': `
        <svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo Multiagente SAT-V 2026 en español">
          <rect width="800" height="360" rx="16" fill="#FAF8F4"/>
          <rect x="0" y="0" width="800" height="54" rx="16" fill="#008C44"/>
          <text x="28" y="34" fill="#FFFFFF" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="18" font-weight="800">SISTEMA AUTOMÁTICO DE ALERTAS TEMPRANAS (SAT-V 2026 — MOODLE)</text>
          <!-- 4 agents -->
          <rect x="26" y="84" width="170" height="132" rx="12" fill="#FFFFFF" stroke="#1A1A1B" stroke-width="2"/>
          <text x="111" y="110" text-anchor="middle" fill="#1A1A1B" font-size="13" font-weight="800">1. Recolector</text>
          <text x="111" y="132" text-anchor="middle" fill="#5C6470" font-size="11">Cruce izquierdo exacto</text>
          <text x="111" y="149" text-anchor="middle" fill="#5C6470" font-size="11">sobre sábana oficial</text>
          <text x="111" y="172" text-anchor="middle" fill="#006837" font-size="11" font-weight="700">Incluye 0.0 reales</text>
          <text x="111" y="190" text-anchor="middle" fill="#E65100" font-size="11" font-weight="700">Excluye "-" futuros</text>

          <rect x="218" y="84" width="170" height="132" rx="12" fill="#FFFFFF" stroke="#F39200" stroke-width="2.5"/>
          <text x="303" y="110" text-anchor="middle" fill="#E65100" font-size="13" font-weight="800">2. Evaluador SAT</text>
          <text x="303" y="132" text-anchor="middle" fill="#222" font-size="11">Pregrado ≥ 3.0</text>
          <text x="303" y="149" text-anchor="middle" fill="#222" font-size="11">Posgrado ≥ 3.5</text>
          <text x="303" y="174" text-anchor="middle" fill="#D97706" font-size="11" font-weight="700">Regla: Veto Aprobatorio</text>
          <text x="303" y="191" text-anchor="middle" fill="#5C6470" font-size="10.5">si supera días sin ingreso</text>

          <rect x="410" y="84" width="170" height="132" rx="12" fill="#FFFFFF" stroke="#006837" stroke-width="2.5"/>
          <text x="495" y="110" text-anchor="middle" fill="#006837" font-size="13" font-weight="800">3. Notificador</text>
          <text x="495" y="132" text-anchor="middle" fill="#222" font-size="11">Reportes ejecutivos</text>
          <text x="495" y="149" text-anchor="middle" fill="#222" font-size="11">y alertas por cohorte</text>
          <text x="495" y="176" text-anchor="middle" fill="#006837" font-size="11" font-weight="700">Privacidad Ley 1581</text>
          <text x="495" y="192" text-anchor="middle" fill="#5C6470" font-size="10.5">Cálculo local seguro</text>

          <rect x="602" y="84" width="172" height="132" rx="12" fill="#E9F5EE" stroke="#006837" stroke-width="2.5"/>
          <text x="688" y="110" text-anchor="middle" fill="#006837" font-size="13" font-weight="800">4. Acción Humana</text>
          <text x="688" y="134" text-anchor="middle" fill="#C53030" font-size="11.5" font-weight="800">ROJO: Consejería</text>
          <text x="688" y="156" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="800">AMARILLO: Docente</text>
          <text x="688" y="178" text-anchor="middle" fill="#006837" font-size="11.5" font-weight="800">VERDE: Refuerzo</text>
          <text x="688" y="198" text-anchor="middle" fill="#5C6470" font-size="10.5">6 dimensiones · 24 rutas</text>

          <!-- Traffic light bar -->
          <rect x="26" y="238" width="748" height="92" rx="12" fill="#FFFFFF" stroke="#E2E5EA" stroke-width="1.5"/>
          <circle cx="80" cy="284" r="22" fill="#DC2626"/>
          <text x="115" y="278" fill="#991B1B" font-size="12.5" font-weight="800">ROJO · Riesgo crítico</text>
          <text x="115" y="296" fill="#5C6470" font-size="11">0 accesos o nota &lt; umbral</text>

          <circle cx="330" cy="284" r="22" fill="#F59E0B"/>
          <text x="365" y="278" fill="#92400E" font-size="12.5" font-weight="800">AMARILLO · Preventivo</text>
          <text x="365" y="296" fill="#5C6470" font-size="11">Veto aprobatorio o sesión breve</text>

          <circle cx="585" cy="284" r="22" fill="#16A34A"/>
          <text x="620" y="278" fill="#166534" font-size="12.5" font-weight="800">VERDE · Activo</text>
          <text x="620" y="296" fill="#5C6470" font-size="11">Ingreso constante y buen logro</text>
        </svg>`,
      'diag-m5': `
        <svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bucle de Investigación Verificada RAG Agéntico en español">
          <rect width="800" height="360" rx="16" fill="#FAF8F4"/>
          <rect x="0" y="0" width="800" height="54" rx="16" fill="#1A1A1B"/>
          <text x="28" y="34" fill="#FFFFFF" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="18" font-weight="800">INVESTIGACIÓN RIGUROSA: COLLEGIUM, PORTAL CTO Y RAG AGÉNTICO</text>
          <!-- Loop -->
          <rect x="34" y="84" width="220" height="110" rx="12" fill="#FFFFFF" stroke="#006837" stroke-width="2.5"/>
          <text x="144" y="110" text-anchor="middle" fill="#006837" font-size="13.5" font-weight="800">1. Tres Líneas Oficiales</text>
          <text x="144" y="132" text-anchor="middle" fill="#222" font-size="11">• Gestión Social y Sostenibilidad</text>
          <text x="144" y="150" text-anchor="middle" fill="#222" font-size="11">• Productividad e Innovación</text>
          <text x="144" y="168" text-anchor="middle" fill="#222" font-size="11">• Educación e Inclusión Social</text>

          <rect x="290" y="84" width="220" height="110" rx="12" fill="#FFF5E6" stroke="#F39200" stroke-width="2.5"/>
          <text x="400" y="110" text-anchor="middle" fill="#E65100" font-size="13.5" font-weight="800">2. Bucle RAG Agéntico</text>
          <text x="400" y="132" text-anchor="middle" fill="#222" font-size="11">Busca solo en PDFs y DOIs reales</text>
          <text x="400" y="150" text-anchor="middle" fill="#222" font-size="11">Evalúa si la evidencia alcanza</text>
          <text x="400" y="168" text-anchor="middle" fill="#E65100" font-size="11" font-weight="700">Cero citas inventadas (APA 7.ª)</text>

          <rect x="546" y="84" width="220" height="110" rx="12" fill="#FFFFFF" stroke="#1A1A1B" stroke-width="2.5"/>
          <text x="656" y="110" text-anchor="middle" fill="#1A1A1B" font-size="13.5" font-weight="800">3. Portal CTO e Integridad</text>
          <text x="656" y="132" text-anchor="middle" fill="#222" font-size="11">Radicados EXP- e INN-</text>
          <text x="656" y="150" text-anchor="middle" fill="#222" font-size="11">Filtro ≥ 80 % · Anexos ≤ 5 MB</text>
          <text x="656" y="168" text-anchor="middle" fill="#006837" font-size="11" font-weight="700">Aprobado = inalterable (RLS)</text>

          <rect x="34" y="218" width="732" height="106" rx="12" fill="#E9F5EE" stroke="#006837" stroke-width="2"/>
          <text x="400" y="246" text-anchor="middle" fill="#006837" font-size="14" font-weight="800">FILTRO DE INNOVACIÓN (MANUAL DE OSLO / DANE / MINCIENCIAS)</text>
          <text x="210" y="276" text-anchor="middle" fill="#166534" font-size="12" font-weight="700">SÍ CLASIFICA: mejora sustancial de producto,</text>
          <text x="210" y="294" text-anchor="middle" fill="#166534" font-size="12">proceso, método organizativo o comercial.</text>
          <text x="585" y="276" text-anchor="middle" fill="#991B1B" font-size="12" font-weight="700">NO CLASIFICA: cambios estéticos, reposición</text>
          <text x="585" y="294" text-anchor="middle" fill="#991B1B" font-size="12">idéntica o actualizar versiones de formatos.</text>
        </svg>`,
      'diag-m6': `
        <svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Extensión y Transferencia Regional en Santander en español">
          <rect width="800" height="360" rx="16" fill="#FAF8F4"/>
          <rect x="0" y="0" width="800" height="54" rx="16" fill="#F39200"/>
          <text x="28" y="34" fill="#FFFFFF" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="18" font-weight="800">EXTENSIÓN, GRADUADOS Y TRANSFERENCIA EN SANTANDER (PEI p. 40)</text>
          <!-- 5 axes -->
          <rect x="30" y="78" width="140" height="125" rx="12" fill="#FFFFFF" stroke="#006837" stroke-width="2"/>
          <text x="100" y="106" text-anchor="middle" fill="#006837" font-size="12.5" font-weight="800">1. Solución de</text>
          <text x="100" y="122" text-anchor="middle" fill="#006837" font-size="12.5" font-weight="800">problemas</text>
          <text x="100" y="150" text-anchor="middle" fill="#5C6470" font-size="11">Proyectos sociales</text>
          <text x="100" y="168" text-anchor="middle" fill="#5C6470" font-size="11">y prácticas</text>

          <rect x="180" y="78" width="140" height="125" rx="12" fill="#FFFFFF" stroke="#F39200" stroke-width="2"/>
          <text x="250" y="106" text-anchor="middle" fill="#E65100" font-size="12.5" font-weight="800">2. Interacción</text>
          <text x="250" y="122" text-anchor="middle" fill="#E65100" font-size="12.5" font-weight="800">sectorial</text>
          <text x="250" y="150" text-anchor="middle" fill="#5C6470" font-size="11">Redes, movilidad</text>
          <text x="250" y="168" text-anchor="middle" fill="#5C6470" font-size="11">y bilingüismo</text>

          <rect x="330" y="78" width="140" height="125" rx="12" fill="#FFFFFF" stroke="#006837" stroke-width="2"/>
          <text x="400" y="106" text-anchor="middle" fill="#006837" font-size="12.5" font-weight="800">3. Calidad</text>
          <text x="400" y="122" text-anchor="middle" fill="#006837" font-size="12.5" font-weight="800">de vida</text>
          <text x="400" y="150" text-anchor="middle" fill="#5C6470" font-size="11">Educación continua</text>
          <text x="400" y="168" text-anchor="middle" fill="#5C6470" font-size="11">y oferta pertinente</text>

          <rect x="480" y="78" width="140" height="125" rx="12" fill="#FFFFFF" stroke="#F39200" stroke-width="2"/>
          <text x="550" y="106" text-anchor="middle" fill="#E65100" font-size="12.5" font-weight="800">4. Transformar</text>
          <text x="550" y="122" text-anchor="middle" fill="#E65100" font-size="12.5" font-weight="800">productos</text>
          <text x="550" y="150" text-anchor="middle" fill="#5C6470" font-size="11">Consultorías y</text>
          <text x="550" y="168" text-anchor="middle" fill="#5C6470" font-size="11">innovación pyme</text>

          <rect x="630" y="78" width="140" height="125" rx="12" fill="#FFFFFF" stroke="#1A1A1B" stroke-width="2"/>
          <text x="700" y="106" text-anchor="middle" fill="#1A1A1B" font-size="12.5" font-weight="800">5. Patrimonio</text>
          <text x="700" y="122" text-anchor="middle" fill="#1A1A1B" font-size="12.5" font-weight="800">cultural</text>
          <text x="700" y="150" text-anchor="middle" fill="#5C6470" font-size="11">Alianzas y</text>
          <text x="700" y="168" text-anchor="middle" fill="#5C6470" font-size="11">creación artística</text>

          <!-- Bottom bar -->
          <rect x="30" y="226" width="360" height="106" rx="12" fill="#E9F5EE" stroke="#006837" stroke-width="2"/>
          <text x="210" y="254" text-anchor="middle" fill="#006837" font-size="13.5" font-weight="800">Agente Local (sin costo de nube)</text>
          <text x="210" y="278" text-anchor="middle" fill="#222" font-size="11.5">Ideal para veredas, pymes o datos Ley 1581</text>
          <text x="210" y="298" text-anchor="middle" fill="#5C6470" font-size="11">Opera en el equipo local sin internet continuo</text>

          <rect x="410" y="226" width="360" height="106" rx="12" fill="#FFF5E6" stroke="#F39200" stroke-width="2"/>
          <text x="590" y="254" text-anchor="middle" fill="#E65100" font-size="13.5" font-weight="800">Agente Escalable con Observabilidad</text>
          <text x="590" y="278" text-anchor="middle" fill="#222" font-size="11.5">Ideal para ferias de egresados y cursos masivos</text>
          <text x="590" y="298" text-anchor="middle" fill="#5C6470" font-size="11">Mide errores, costos y deriva a humanos</text>
        </svg>`,
      'diag-ia': `
        <svg viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitectura de un Agente de IA Docente en español">
          <rect width="800" height="360" rx="16" fill="#FAF8F4"/>
          <rect x="0" y="0" width="800" height="54" rx="16" fill="#006837"/>
          <text x="28" y="34" fill="#FFFFFF" font-family="Plus Jakarta Sans, Segoe UI, sans-serif" font-size="18" font-weight="800">ANATOMÍA DE UN AGENTE DE IA DOCENTE (18 LECCIONES EN ESPAÑOL)</text>
          <!-- Center hub -->
          <circle cx="400" cy="204" r="68" fill="#1A1A1B"/>
          <circle cx="400" cy="204" r="59" fill="none" stroke="#F39200" stroke-width="3" stroke-dasharray="6 4"/>
          <text x="400" y="196" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">DOCENTE</text>
          <text x="400" y="214" text-anchor="middle" fill="#FFD089" font-size="11" font-weight="700">Supervisión humana</text>
          <text x="400" y="230" text-anchor="middle" fill="#D1FAE5" font-size="10">Decisión ética final</text>

          <!-- 4 quadrants -->
          <rect x="34" y="84" width="245" height="96" rx="12" fill="#FFFFFF" stroke="#F39200" stroke-width="2.5"/>
          <text x="156" y="110" text-anchor="middle" fill="#E65100" font-size="13" font-weight="800">1. Fundamentos y Herramientas</text>
          <text x="156" y="132" text-anchor="middle" fill="#222" font-size="11">Lecciones 01 a 04: cuándo usar agente</text>
          <text x="156" y="150" text-anchor="middle" fill="#5C6470" font-size="11">y llamadas exactas a calculadoras / APIs</text>

          <rect x="521" y="84" width="245" height="96" rx="12" fill="#FFFFFF" stroke="#006837" stroke-width="2.5"/>
          <text x="643" y="110" text-anchor="middle" fill="#006837" font-size="13" font-weight="800">2. Contexto, RAG y Memoria</text>
          <text x="643" y="132" text-anchor="middle" fill="#222" font-size="11">Lecciones 05, 09, 12 y 13: citar fuentes</text>
          <text x="643" y="150" text-anchor="middle" fill="#5C6470" font-size="11">reales, autochequeo y seguimiento</text>

          <rect x="34" y="226" width="245" height="96" rx="12" fill="#FFFFFF" stroke="#006837" stroke-width="2.5"/>
          <text x="156" y="252" text-anchor="middle" fill="#006837" font-size="13" font-weight="800">3. Planificación y Multiagentes</text>
          <text x="156" y="274" text-anchor="middle" fill="#222" font-size="11">Lecciones 06–08, 11 y 14: dividir roles</text>
          <text x="156" y="292" text-anchor="middle" fill="#5C6470" font-size="11">y conectar sistemas con MCP / A2A</text>

          <rect x="521" y="226" width="245" height="96" rx="12" fill="#FFFFFF" stroke="#1A1A1B" stroke-width="2.5"/>
          <text x="643" y="252" text-anchor="middle" fill="#1A1A1B" font-size="13" font-weight="800">4. Producción Local y Seguridad</text>
          <text x="643" y="274" text-anchor="middle" fill="#222" font-size="11">Lecciones 10 y 15–18: observabilidad,</text>
          <text x="643" y="292" text-anchor="middle" fill="#5C6470" font-size="11">modelos locales y recibos auditables</text>

          <line x1="279" y1="142" x2="342" y2="174" stroke="#F39200" stroke-width="2.5"/>
          <line x1="521" y1="142" x2="458" y2="174" stroke="#006837" stroke-width="2.5"/>
          <line x1="279" y1="264" x2="342" y2="232" stroke="#006837" stroke-width="2.5"/>
          <line x1="521" y1="264" x2="458" y2="232" stroke="#1A1A1B" stroke-width="2.5"/>
        </svg>`
    };
    return diagrams[diagramKey] || diagrams['diag-ia'];
  }

  /* ==================== REPRODUCTOR AUDIOVISUAL INTERACTIVO TIPO SCORM (HTML5 AUDIO + ANTI-SALTO) ==================== */
  function renderInteractiveVideo(mod, container) {
    const vid = mod.multimedia && mod.multimedia.video;
    if (!vid || !Array.isArray(vid.scriptScenes) || !vid.scriptScenes.length) {
      container.innerHTML = '';
      return;
    }

    const scenes = vid.scriptScenes;
    const checkpoints = Array.isArray(vid.checkpoints) ? vid.checkpoints : [];
    const totalCP = checkpoints.length;
    let currentScene = 0;
    let playing = false;
    let muted = false;
    let captionsOn = true;
    let activeCheckpoint = null;
    let audioEl = new Audio();
    audioEl.preload = 'metadata';
    let fallbackInterval = null;
    let fallbackElapsed = 0;
    let fallbackDuration = 12;
    let lastSecondStamp = 0;

    function isSceneWatched(idx) {
      return getModState(mod.id).scenesWatched.includes(idx);
    }

    function isCpPassed(cpId) {
      return getModState(mod.id).videoPassed.includes(cpId);
    }

    function maxUnlockedSceneIndex() {
      let maxIdx = 0;
      for (let i = 0; i < scenes.length - 1; i++) {
        const watched = isSceneWatched(i);
        const cp = checkpoints.find(c => c.afterScene === i);
        const cpOk = !cp || isCpPassed(cp.id);
        if (watched && cpOk) {
          maxIdx = i + 1;
        } else {
          break;
        }
      }
      return maxIdx;
    }

    function firstBlockingCpBefore(targetSceneIdx) {
      for (const cp of checkpoints) {
        if (cp.afterScene < targetSceneIdx && !isCpPassed(cp.id)) {
          return cp;
        }
      }
      return null;
    }

    function splitCaptionChunks(text) {
      const clean = String(text || '').trim();
      if (!clean) return [''];
      const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
      const chunks = [];
      for (const s of sentences) {
        if (s.length <= 92) {
          chunks.push(s);
        } else {
          const parts = s.split(/(?<=[,;:])\s+/).filter(Boolean);
          let buf = '';
          for (const p of parts) {
            if ((buf + ' ' + p).trim().length <= 92) {
              buf = (buf + ' ' + p).trim();
            } else {
              if (buf) chunks.push(buf);
              buf = p;
            }
          }
          if (buf) chunks.push(buf);
        }
      }
      return chunks.length ? chunks : [clean];
    }

    let currentChunks = [''];
    let lastChunkIdx = -1;

    function updateDynamicCaption(cur, dur) {
      const caption = container.querySelector('.scorm-captions');
      if (!caption || !currentChunks.length) return;
      const ratio = dur > 0 ? Math.min(0.999, Math.max(0, cur / dur)) : 0;
      const idx = Math.min(currentChunks.length - 1, Math.floor(ratio * currentChunks.length));
      if (idx !== lastChunkIdx) {
        lastChunkIdx = idx;
        caption.classList.remove('cc-pop');
        void caption.offsetWidth;
        caption.textContent = currentChunks[idx];
        caption.classList.add('cc-pop');
      }
    }

    function stopAll() {
      playing = false;
      if (fallbackInterval) { clearInterval(fallbackInterval); fallbackInterval = null; }
      try {
        audioEl.pause();
      } catch (e) { /* ignore */ }
      const btn = container.querySelector('.scorm-play-btn');
      if (btn) btn.innerHTML = '<i class="fas fa-play"></i> Reproducir';
      const eq = container.querySelector('.scorm-eq');
      if (eq) eq.classList.remove('playing');
      const stage = container.querySelector('.scorm-stage');
      if (stage) stage.classList.remove('is-playing');
    }

    function updateAudioMeter(cur, dur) {
      const fill = container.querySelector('.scorm-audio-fill');
      const timeLbl = container.querySelector('.scorm-audio-time');
      const pct = dur > 0 ? Math.min(100, Math.round((cur / dur) * 100)) : 0;
      if (fill) fill.style.width = `${pct}%`;
      if (timeLbl) timeLbl.textContent = `${formatSec(cur)} / ${formatSec(dur)}`;
    }

    function triggerEvalRefresh() {
      if (window.TO_SCORM && typeof window.TO_SCORM.refreshBanner === 'function') {
        window.TO_SCORM.refreshBanner(mod);
      }
      if (window.TO_MBE && document.getElementById(`mbeContainer_${mod.id}`)) {
        const readiness = isModuleReadyForEval(mod);
        const gateEl = document.querySelector(`#mbeContainer_${mod.id} .scorm-gate-card`);
        if (gateEl) {
          window.TO_MBE.renderModuleEvaluation(mod, document.getElementById(`mbeContainer_${mod.id}`));
        } else if (readiness.ready && !document.querySelector(`#mbeContainer_${mod.id} .mbe-list`)) {
          window.TO_MBE.renderModuleEvaluation(mod, document.getElementById(`mbeContainer_${mod.id}`));
        }
      }
    }

    function updateProgressBar() {
      const st = getModState(mod.id);
      const passedCount = checkpoints.filter(c => st.videoPassed.includes(c.id)).length;
      const watchedCount = scenes.filter((_, i) => st.scenesWatched.includes(i)).length;
      const unlockedMax = maxUnlockedSceneIndex();

      const badge = container.querySelector('.scorm-cp-status');
      if (badge) {
        const allDone = passedCount === totalCP && watchedCount === scenes.length;
        badge.textContent = `Progreso: ${watchedCount}/${scenes.length} · Pausas: ${passedCount}/${totalCP}`;
        badge.className = 'scorm-cp-status ' + (allDone ? 'done' : '');
      }

      container.querySelectorAll('.scorm-step-dot').forEach((dot, i) => {
        const locked = i > unlockedMax;
        const watched = isSceneWatched(i);
        dot.classList.toggle('active', i === currentScene);
        dot.classList.toggle('visited', watched);
        dot.classList.toggle('locked', locked);
        dot.disabled = locked;
        dot.innerHTML = locked ? '<i class="fas fa-lock" style="font-size:0.65rem;"></i>' : (watched ? '<i class="fas fa-check" style="font-size:0.68rem;"></i>' : String(i + 1));
      });

      container.querySelectorAll('.scorm-cp-marker').forEach(mk => {
        const cp = checkpoints.find(c => c.id === mk.dataset.cpid);
        const passed = isCpPassed(mk.dataset.cpid);
        const unlocked = cp ? isSceneWatched(cp.afterScene) : false;
        mk.classList.toggle('passed', passed);
        mk.classList.toggle('locked', !unlocked && !passed);
        mk.disabled = !unlocked && !passed;
      });

      container.querySelectorAll('.scene-card').forEach((card, i) => {
        const locked = i > unlockedMax;
        card.classList.toggle('active', i === currentScene);
        card.classList.toggle('locked', locked);
        card.classList.toggle('watched', isSceneWatched(i));
      });

      container.querySelectorAll('.scorm-cp-pill').forEach(pill => {
        const cp = checkpoints.find(c => c.id === pill.dataset.openCp);
        const passed = cp && isCpPassed(cp.id);
        const unlocked = cp && isSceneWatched(cp.afterScene);
        pill.classList.toggle('passed', !!passed);
        pill.classList.toggle('locked', !unlocked && !passed);
        pill.innerHTML = passed
          ? '<i class="fas fa-check-circle"></i> Pausa MBE superada · Avance desbloqueado'
          : (unlocked
            ? '<i class="fas fa-unlock-alt"></i> Pausa MBE lista · Haz clic para responder'
            : '<i class="fas fa-lock"></i> Pausa MBE bloqueada · Escucha primero la escena completa');
      });

      triggerEvalRefresh();
    }

    function renderScene() {
      const sc = scenes[currentScene];
      const stageImg = container.querySelector('.scorm-stage-img');
      const stageTag = container.querySelector('.scorm-stage-tag');
      const stageTitle = container.querySelector('.scorm-stage-title');
      const stageVisual = container.querySelector('.scorm-stage-visual');
      const pauseNotice = container.querySelector('.scorm-pause-notice');

      currentChunks = splitCaptionChunks(sc.narration);
      lastChunkIdx = -1;

      if (stageImg) {
        stageImg.src = sc.image || mod.coverImage || 'assets/illustrations/hero_docente_to.jpg';
        stageImg.className = `scorm-stage-img motion-${currentScene % 4}`;
        void stageImg.offsetWidth;
      }
      if (stageTag) stageTag.textContent = `Parte ${currentScene + 1} de ${scenes.length} · ${sc.time}`;
      if (stageTitle) {
        stageTitle.classList.remove('kinetic-in');
        void stageTitle.offsetWidth;
        stageTitle.textContent = sc.title;
        stageTitle.classList.add('kinetic-in');
      }
      if (stageVisual) {
        stageVisual.classList.remove('kinetic-in');
        void stageVisual.offsetWidth;
        stageVisual.innerHTML = `<i class="fas fa-star" style="color:var(--to-orange);"></i> ${escapeHtml(sc.visualNote)}`;
        stageVisual.classList.add('kinetic-in');
      }

      const cpHere = checkpoints.find(c => c.afterScene === currentScene);
      if (pauseNotice) {
        if (cpHere && !isCpPassed(cpHere.id)) {
          pauseNotice.style.display = 'inline-flex';
          pauseNotice.innerHTML = '<i class="fas fa-hand-paper"></i> Al finalizar esta parte se activará una pausa obligatoria';
        } else {
          pauseNotice.style.display = 'none';
        }
      }

      updateDynamicCaption(0, 1);
      updateAudioMeter(0, 0);
      updateProgressBar();
    }

    function openCheckpointModal(cp) {
      stopAll();
      activeCheckpoint = cp;
      const playBtn = container.querySelector('.scorm-play-btn');
      if (playBtn) playBtn.disabled = true;
      const overlay = container.querySelector('.scorm-cp-overlay');
      const letters = ['A', 'B', 'C', 'D'];
      overlay.innerHTML = `
        <div class="scorm-cp-card">
          <div class="scorm-cp-kicker"><i class="fas fa-pause-circle"></i> Pausa obligatoria · Responde correctamente para continuar</div>
          ${cp.context ? `<div class="scorm-cp-context"><strong>Caso real:</strong> ${escapeHtml(cp.context)}</div>` : ''}
          <h4>${escapeHtml(cp.question)}</h4>
          <div class="scorm-cp-opts">
            ${cp.options.map((o, idx) => `
              <button type="button" class="scorm-cp-opt" data-idx="${idx}">
                <span class="opt-letter">${letters[idx]}.</span>
                <span>${escapeHtml(o)}</span>
              </button>
            `).join('')}
          </div>
          <div class="scorm-cp-fb" id="scormCpFb_${mod.id}"></div>
        </div>
      `;
      overlay.classList.add('show');

      overlay.querySelectorAll('.scorm-cp-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          const fb = document.getElementById(`scormCpFb_${mod.id}`);
          overlay.querySelectorAll('.scorm-cp-opt').forEach(b => b.classList.remove('wrong', 'right'));
          if (idx === cp.correct) {
            btn.classList.add('right');
            fb.className = 'scorm-cp-fb show right';
            fb.innerHTML = `<strong><i class="fas fa-check-circle"></i> ¡Análisis acertado!</strong> ${escapeHtml(cp.feedbackOk)}
              <div style="margin-top:10px;"><button type="button" class="btn-primary scorm-resume-btn"><i class="fas fa-play"></i> Continuar reproducción</button></div>`;
            updateModState(mod.id, st => {
              if (!st.videoPassed.includes(cp.id)) st.videoPassed.push(cp.id);
            });
            notifyToast('¡Pausa superada! +25 XP · Reproducción desbloqueada', 'success');
            updateProgressBar();
            fb.querySelector('.scorm-resume-btn').addEventListener('click', () => {
              overlay.classList.remove('show');
              activeCheckpoint = null;
              if (playBtn) playBtn.disabled = false;
              if (currentScene < scenes.length - 1) {
                currentScene++;
                renderScene();
                playCurrentScene();
              } else {
                notifyToast('¡Recurso audiovisual completado! Continúa con el mapa interactivo.', 'success');
              }
            });
          } else {
            btn.classList.add('wrong');
            fb.className = 'scorm-cp-fb show wrong';
            fb.innerHTML = `<strong><i class="fas fa-times-circle"></i> Contrasta la evidencia:</strong> ${escapeHtml(cp.feedbackRetry)} Debes acertar para desbloquear la siguiente parte.`;
          }
        });
      });
    }

    function afterSceneFinished() {
      const wasWatched = isSceneWatched(currentScene);
      updateModState(mod.id, st => {
        if (!st.scenesWatched.includes(currentScene)) st.scenesWatched.push(currentScene);
      });
      if (!wasWatched) {
        notifyToast(`Parte ${currentScene + 1}/${scenes.length} completada (+15 XP)`, 'info');
      }
      updateProgressBar();

      const cpHere = checkpoints.find(c => c.afterScene === currentScene);
      if (cpHere && !isCpPassed(cpHere.id)) {
        // Detención obligatoria: jamás avanza sin responder correctamente
        openCheckpointModal(cpHere);
        return;
      }
      if (currentScene < scenes.length - 1) {
        currentScene++;
        renderScene();
        if (playing) playCurrentScene();
      } else {
        stopAll();
        notifyToast('¡Recurso audiovisual completado! Continúa con el mapa interactivo.', 'success');
      }
    }

    function startRealtimeFallback(sc) {
      fallbackDuration = Math.max(10, Math.round(sc.narration.length / 14));
      fallbackElapsed = 0;
      updateAudioMeter(0, fallbackDuration);
      updateDynamicCaption(0, fallbackDuration);
      if (fallbackInterval) clearInterval(fallbackInterval);
      fallbackInterval = setInterval(() => {
        if (!playing || activeCheckpoint) { clearInterval(fallbackInterval); fallbackInterval = null; return; }
        fallbackElapsed += 1;
        updateModState(mod.id, st => { st.secondsEngaged = (st.secondsEngaged || 0) + 1; });
        updateAudioMeter(fallbackElapsed, fallbackDuration);
        updateDynamicCaption(fallbackElapsed, fallbackDuration);
        if (fallbackElapsed >= fallbackDuration) {
          clearInterval(fallbackInterval);
          fallbackInterval = null;
          afterSceneFinished();
        }
      }, 1000);
    }

    function playCurrentScene() {
      if (activeCheckpoint) return;
      const blocker = firstBlockingCpBefore(currentScene);
      if (blocker) {
        openCheckpointModal(blocker);
        return;
      }
      playing = true;
      const playBtn = container.querySelector('.scorm-play-btn');
      if (playBtn) playBtn.innerHTML = '<i class="fas fa-pause"></i> Pausar';
      const eq = container.querySelector('.scorm-eq');
      if (eq) eq.classList.add('playing');
      const stage = container.querySelector('.scorm-stage');
      if (stage) stage.classList.add('is-playing');

      const sc = scenes[currentScene];
      if (sc.audio) {
        try {
          audioEl.pause();
          audioEl.src = sc.audio;
          audioEl.muted = muted;
          audioEl.playbackRate = 1.0;
          lastSecondStamp = 0;

          audioEl.onratechange = () => {
            if (audioEl.playbackRate !== 1.0) audioEl.playbackRate = 1.0;
          };
          audioEl.ontimeupdate = () => {
            if (!playing || activeCheckpoint) return;
            const cur = audioEl.currentTime || 0;
            const dur = audioEl.duration || 0;
            updateAudioMeter(cur, dur);
            updateDynamicCaption(cur, dur);
            const whole = Math.floor(cur);
            if (whole > lastSecondStamp) {
              const delta = Math.min(2, whole - lastSecondStamp);
              lastSecondStamp = whole;
              updateModState(mod.id, st => { st.secondsEngaged = (st.secondsEngaged || 0) + delta; });
            }
          };
          audioEl.onended = () => {
            if (playing && !activeCheckpoint) afterSceneFinished();
          };
          audioEl.onerror = () => {
            if (playing && !activeCheckpoint) startRealtimeFallback(sc);
          };

          const playPromise = audioEl.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
              if (playing && !activeCheckpoint) startRealtimeFallback(sc);
            });
          }
        } catch (e) {
          startRealtimeFallback(sc);
        }
      } else {
        startRealtimeFallback(sc);
      }
    }

    function tryGoToScene(idx) {
      const unlockedMax = maxUnlockedSceneIndex();
      if (idx > unlockedMax) {
        const blocker = firstBlockingCpBefore(idx);
        if (blocker && isSceneWatched(blocker.afterScene)) {
          openCheckpointModal(blocker);
        } else {
          notifyToast('Escucha la escena actual completa (1.0x) para desbloquear la siguiente.', 'warn');
        }
        return;
      }
      const wasPlaying = playing;
      stopAll();
      currentScene = idx;
      renderScene();
      if (wasPlaying) playCurrentScene();
    }

    const cleanTitle = String(vid.title || '').replace(/^Cápsula SCORM:\s*/i, '');
    container.innerHTML = `
      <div class="scorm-player-box">
        <div class="media-head">
          <div>
            <h4><i class="fas fa-play-circle" style="color:var(--to-orange);margin-right:8px;"></i>${escapeHtml(cleanTitle)}</h4>
            <div style="font-size:0.78rem;color:rgba(255,255,255,0.74);">Recurso audiovisual interactivo · Reproducción continua</div>
          </div>
          <span class="scorm-cp-status">Progreso: 0/${scenes.length} · Pausas: 0/${totalCP}</span>
        </div>

        <div class="scorm-stage full-cinema">
          <img class="scorm-stage-img motion-0" src="${escapeHtml(mod.coverImage || 'assets/illustrations/hero_docente_to.jpg')}" alt="${escapeHtml(cleanTitle)}">
          <div class="scorm-stage-scrim"></div>
          <div class="scorm-motion-aura" aria-hidden="true"></div>
          <div class="scorm-stage-hud">
            <div class="scorm-hud-top">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="scorm-stage-tag">Parte 1 de ${scenes.length}</span>
                <span class="scorm-pause-notice" style="display:none;"></span>
              </div>
              <div class="scorm-eq" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
            </div>
            <h5 class="scorm-stage-title"></h5>
            <div class="scorm-stage-visual"></div>
          </div>

          <div class="scorm-stage-bottom">
            <div class="scorm-captions cc-visible" aria-live="polite"></div>

            <div class="scorm-cinema-controls">
              <div class="scorm-audio-bar-wrap">
                <div class="scorm-audio-track" title="Avance en tiempo real">
                  <div class="scorm-audio-fill"></div>
                </div>
                <span class="scorm-audio-time">00:00 / 00:00</span>
              </div>

              <div class="scorm-controls-row">
                <div class="scorm-controls-left">
                  <button type="button" class="btn-media scorm-play-btn"><i class="fas fa-play"></i> Reproducir</button>
                  <button type="button" class="btn-media secondary scorm-mute-btn" title="Silenciar o activar audio"><i class="fas fa-volume-up"></i> Audio</button>
                  <button type="button" class="btn-media secondary scorm-cc-btn active" title="Mostrar u ocultar subtítulos (Closed Captions)"><i class="fas fa-closed-captioning"></i> CC</button>
                </div>
                <div class="scorm-timeline-bar compact" aria-label="Progreso por partes">
                  ${scenes.map((s, i) => {
                    const cp = checkpoints.find(c => c.afterScene === i);
                    return `
                      <button type="button" class="scorm-step-dot ${i === 0 ? 'active' : ''}" data-go="${i}" title="Parte ${i + 1}: ${escapeHtml(s.title)}">${i + 1}</button>
                      ${cp ? `<button type="button" class="scorm-cp-marker" data-cpid="${cp.id}" title="Pausa de análisis"><i class="fas fa-question"></i></button>` : ''}
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="scorm-cp-overlay"></div>
        </div>
      </div>
    `;

    container.querySelector('.scorm-play-btn').addEventListener('click', () => {
      if (playing) stopAll();
      else playCurrentScene();
    });

    const muteBtn = container.querySelector('.scorm-mute-btn');
    muteBtn.addEventListener('click', () => {
      muted = !muted;
      audioEl.muted = muted;
      muteBtn.innerHTML = muted ? '<i class="fas fa-volume-mute"></i> Silencio' : '<i class="fas fa-volume-up"></i> Audio';
    });

    const ccBtn = container.querySelector('.scorm-cc-btn');
    const ccBox = container.querySelector('.scorm-captions');
    ccBtn.addEventListener('click', () => {
      captionsOn = !captionsOn;
      ccBtn.classList.toggle('active', captionsOn);
      if (ccBox) ccBox.classList.toggle('cc-hidden', !captionsOn);
    });

    container.querySelectorAll('[data-go]').forEach(el => {
      el.addEventListener('click', () => tryGoToScene(Number(el.dataset.go)));
    });

    container.querySelectorAll('[data-cpid], [data-open-cp]').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.cpid || el.dataset.openCp;
        const cp = checkpoints.find(c => c.id === id);
        if (!cp) return;
        if (!isSceneWatched(cp.afterScene) && !isCpPassed(cp.id)) {
          notifyToast('Primero completa la reproducción en tiempo real de la escena anterior.', 'warn');
          return;
        }
        openCheckpointModal(cp);
      });
    });

    renderScene();
    return stopAll;
  }

  /* ==================== EXPLORADOR VISUAL INTERACTIVO (HOTSPOTS EN ESPAÑOL + CASOS MBE) ==================== */
  function renderInteractiveDiagram(mod, container) {
    const diag = mod.multimedia && mod.multimedia.interactiveDiagram;
    if (!diag) {
      container.innerHTML = '';
      return;
    }
    const spots = diag.hotspots || [];
    const st = getModState(mod.id);
    const totalChecks = spots.filter(s => s.check).length;
    const letters = ['A', 'B', 'C', 'D'];

    const cleanDiagTitle = String(diag.title || '')
      .replace(/^Diagrama interactivo:\s*/i, '')
      .replace(/\s*\(100\s*%\s*en\s*Espa[nñ]ol\)/gi, '')
      .replace(/\s*en\s*Espa[nñ]ol/gi, '');

    container.innerHTML = `
      <div class="scorm-hotspot-box">
        <div class="scorm-hs-header">
          <div>
            <h4><i class="fas fa-hand-pointer" style="color:var(--to-orange);margin-right:8px;"></i>${escapeHtml(cleanDiagTitle)}</h4>
            <p style="font-size:0.84rem;color:var(--to-muted);">Selecciona cada punto numerado del mapa para explorar y validar tu comprensión.</p>
          </div>
          <span class="mbe-chip" id="hsProgress_${mod.id}">Explorados: ${st.hotspotsVisited.length}/${spots.length}</span>
        </div>

        <div class="scorm-hs-stage">
          <div class="scorm-hs-svg">${getSpanishDiagramSvg(diag.svgKey)}</div>
          ${spots.map((sp, i) => `
            <button type="button" class="hs-pin ${st.hotspotsVisited.includes(sp.id) ? 'visited' : ''} ${sp.check ? 'has-check' : ''}"
              style="left:${sp.x}%;top:${sp.y}%;" data-hsid="${sp.id}" aria-label="Punto ${i + 1}: ${escapeHtml(sp.label)}">
              <span>${i + 1}</span>
            </button>
          `).join('')}
        </div>

        <div class="scorm-hs-detail" id="hsDetail_${mod.id}">
          <p style="color:var(--to-muted);font-size:0.9rem;"><i class="fas fa-info-circle" style="color:var(--to-green);"></i> Selecciona el punto <strong>1</strong> en el diagrama para iniciar la exploración interactiva.</p>
        </div>
      </div>
    `;

    function refreshGateAndBanner() {
      if (window.TO_SCORM && typeof window.TO_SCORM.refreshBanner === 'function') {
        window.TO_SCORM.refreshBanner(mod);
      }
      if (window.TO_MBE && document.getElementById(`mbeContainer_${mod.id}`)) {
        const gateEl = document.querySelector(`#mbeContainer_${mod.id} .scorm-gate-card`);
        if (gateEl) {
          window.TO_MBE.renderModuleEvaluation(mod, document.getElementById(`mbeContainer_${mod.id}`));
        }
      }
    }

    function openSpot(sp) {
      const wasVisited = getModState(mod.id).hotspotsVisited.includes(sp.id);
      updateModState(mod.id, s => {
        if (!s.hotspotsVisited.includes(sp.id)) s.hotspotsVisited.push(sp.id);
      });
      if (!wasVisited) {
        notifyToast(`Nodo explorado: ${sp.label} (+10 XP)`, 'info');
      }
      const updated = getModState(mod.id);
      container.querySelectorAll('.hs-pin').forEach(p => {
        p.classList.toggle('active', p.dataset.hsid === sp.id);
        if (updated.hotspotsVisited.includes(p.dataset.hsid)) p.classList.add('visited');
      });
      const prog = document.getElementById(`hsProgress_${mod.id}`);
      if (prog) {
        const checksDone = spots.filter(x => x.check && updated.hotspotChecksPassed.includes(x.id)).length;
        prog.textContent = `Explorados: ${updated.hotspotsVisited.length}/${spots.length}${totalChecks ? ` · Contrastes MBE: ${checksDone}/${totalChecks}` : ''}`;
      }

      const detail = document.getElementById(`hsDetail_${mod.id}`);
      const alreadyPassed = updated.hotspotChecksPassed.includes(sp.id);
      let checkHtml = '';
      if (sp.check) {
        checkHtml = `
          <div class="hs-check-card">
            <div style="font-size:0.78rem;font-weight:800;color:var(--to-orange-deep);text-transform:uppercase;margin-bottom:6px;">
              <i class="fas fa-bolt"></i> Contraste de comprensión ${alreadyPassed ? '· Superado' : '· Requisito para evaluación'}
            </div>
            ${sp.check.context ? `<div class="scorm-cp-context"><strong>Situación:</strong> ${escapeHtml(sp.check.context)}</div>` : ''}
            <p style="font-weight:700;margin-bottom:10px;color:var(--to-charcoal);">${escapeHtml(sp.check.question)}</p>
            <div class="hs-check-opts">
              ${sp.check.options.map((opt, idx) => `
                <button type="button" class="hs-opt-btn" data-opt="${idx}">
                  <span class="opt-letter">${letters[idx]}.</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `).join('')}
            </div>
            <div class="hs-check-fb" id="hsCheckFb_${mod.id}_${sp.id}"></div>
          </div>`;
      }

      detail.innerHTML = `
        <h5>${escapeHtml(sp.label)}</h5>
        <p>${escapeHtml(sp.text)}</p>
        ${checkHtml}
      `;

      refreshGateAndBanner();

      if (sp.check) {
        detail.querySelectorAll('.hs-opt-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.opt);
            const fb = document.getElementById(`hsCheckFb_${mod.id}_${sp.id}`);
            detail.querySelectorAll('.hs-opt-btn').forEach(b => b.classList.remove('right', 'wrong'));
            if (idx === sp.check.correct) {
              btn.classList.add('right');
              fb.className = 'hs-check-fb show right';
              fb.innerHTML = `<strong><i class="fas fa-check-circle"></i> ¡Exacto!</strong> ${escapeHtml(sp.check.feedbackOk)}`;
              const hadIt = getModState(mod.id).hotspotChecksPassed.includes(sp.id);
              updateModState(mod.id, s => {
                if (!s.hotspotChecksPassed.includes(sp.id)) s.hotspotChecksPassed.push(sp.id);
              });
              if (!hadIt) {
                notifyToast('¡Contraste MBE del diagrama superado! (+20 XP)', 'success');
              }
              const st2 = getModState(mod.id);
              const checksDone2 = spots.filter(x => x.check && st2.hotspotChecksPassed.includes(x.id)).length;
              if (prog) prog.textContent = `Explorados: ${st2.hotspotsVisited.length}/${spots.length} · Contrastes MBE: ${checksDone2}/${totalChecks}`;
              refreshGateAndBanner();
            } else {
              btn.classList.add('wrong');
              fb.className = 'hs-check-fb show wrong';
              fb.innerHTML = `<strong><i class="fas fa-times-circle"></i> Analiza de nuevo:</strong> ${escapeHtml(sp.check.feedbackRetry)}`;
            }
          });
        });
      }
    }

    container.querySelectorAll('.hs-pin').forEach(pin => {
      pin.addEventListener('click', () => {
        const sp = spots.find(x => x.id === pin.dataset.hsid);
        if (sp) openSpot(sp);
      });
    });

    if (spots.length) openSpot(spots[0]);
  }

  function isModuleReadyForEval(mod) {
    const st = getModState(mod.id);
    const scenes = (mod.multimedia && mod.multimedia.video && mod.multimedia.video.scriptScenes) || [];
    const cps = (mod.multimedia && mod.multimedia.video && mod.multimedia.video.checkpoints) || [];
    const spots = (mod.multimedia && mod.multimedia.interactiveDiagram && mod.multimedia.interactiveDiagram.hotspots) || [];
    const checks = spots.filter(s => s.check);

    const scenesDone = scenes.filter((_, i) => st.scenesWatched.includes(i)).length;
    const cpDone = cps.filter(c => st.videoPassed.includes(c.id)).length;
    const hsDone = spots.filter(s => st.hotspotsVisited.includes(s.id)).length;
    const hsCheckDone = checks.filter(s => st.hotspotChecksPassed.includes(s.id)).length;

    const ready =
      scenesDone >= scenes.length &&
      cpDone >= cps.length &&
      hsDone >= spots.length &&
      hsCheckDone >= checks.length;

    return {
      ready,
      scenesDone,
      scenesTotal: scenes.length,
      cpDone,
      cpTotal: cps.length,
      hsDone,
      hsTotal: spots.length,
      hsCheckDone,
      hsCheckTotal: checks.length,
      secondsEngaged: st.secondsEngaged || 0
    };
  }

  function getModuleScormSummary(mod) {
    const r = isModuleReadyForEval(mod);
    return {
      totalCP: r.cpTotal,
      passedCP: r.cpDone,
      totalHS: r.hsTotal,
      visitedHS: r.hsDone,
      scenesDone: r.scenesDone,
      scenesTotal: r.scenesTotal,
      hsCheckDone: r.hsCheckDone,
      hsCheckTotal: r.hsCheckTotal,
      readyForEval: r.ready
    };
  }

  function getTotalXp() {
    const all = loadScorm();
    let xp = 0;
    Object.values(all).forEach(st => {
      xp += (st.scenesWatched ? st.scenesWatched.length : 0) * 15;
      xp += (st.videoPassed ? st.videoPassed.length : 0) * 25;
      xp += (st.hotspotsVisited ? st.hotspotsVisited.length : 0) * 10;
      xp += (st.hotspotChecksPassed ? st.hotspotChecksPassed.length : 0) * 20;
    });
    if (window.TO_BADGES) {
      const bState = window.TO_BADGES.loadProgress();
      xp += (bState.earnedBadges ? bState.earnedBadges.length : 0) * 100;
    }
    return xp;
  }

  window.TO_SCORM = {
    renderInteractiveVideo,
    renderInteractiveDiagram,
    getModuleScormSummary,
    isModuleReadyForEval,
    getTotalXp,
    getSpanishDiagramSvg,
    refreshBanner: null
  };
})();
