/* ============================================================================
   Simuladores Interactivos por Módulo — Tecnológica del Oriente
   Basados en reglas reales de los documentos institucionales y ai-agents-for-beginners.
   ============================================================================ */

(function () {
  function renderSimulator(simId, container) {
    const map = {
      'sim-m1': renderSimM1,
      'sim-m2': renderSimM2,
      'sim-m3': renderSimM3,
      'sim-m4': renderSimM4,
      'sim-m5': renderSimM5,
      'sim-m6': renderSimM6,
      'sim-ia': renderSimIA
    };
    const fn = map[simId];
    if (fn) {
      fn(container);
    } else {
      container.innerHTML = '<div class="sim-box"><p>Simulador listo para exploración.</p></div>';
    }
  }

  /* M1: Calculadora oficial de Rúbrica de Vinculación Docente (25/25/20/15/15) */
  function renderSimM1(el) {
    el.innerHTML = `
      <div class="sim-box">
        <h4><i class="fas fa-sliders-h"></i> Simulador: Rúbrica de Evaluación para Vinculación Docente (Dic. 2025)</h4>
        <p style="font-size:0.88rem;color:var(--to-slate);">Ajusta el desempeño de un aspirante (escala 1 a 5) y observa el puntaje ponderado exacto según los cinco criterios institucionales del documento <em>2. Criterios y Rúbrica de Evaluación Docente.pdf</em>.</p>
        <div class="sim-controls">
          <div class="sim-field"><label>Formación académica (25%): <span id="m1-v1">4</span></label><input type="range" min="1" max="5" value="4" id="m1-c1"></div>
          <div class="sim-field"><label>Experiencia profesional/docente (25%): <span id="m1-v2">4</span></label><input type="range" min="1" max="5" value="4" id="m1-c2"></div>
          <div class="sim-field"><label>Competencias pedagógicas (20%): <span id="m1-v3">4</span></label><input type="range" min="1" max="5" value="4" id="m1-c3"></div>
          <div class="sim-field"><label>Competencias tecnológicas LMS (15%): <span id="m1-v4">3</span></label><input type="range" min="1" max="5" value="3" id="m1-c4"></div>
          <div class="sim-field"><label>Competencias investigativas (15%): <span id="m1-v5">3</span></label><input type="range" min="1" max="5" value="3" id="m1-c5"></div>
        </div>
        <div class="sim-output green" id="m1-out"></div>
      </div>`;
    function calc() {
      const w = [0.25, 0.25, 0.20, 0.15, 0.15];
      let sum = 0;
      for (let i = 1; i <= 5; i++) {
        const val = Number(document.getElementById(`m1-c${i}`).value);
        document.getElementById(`m1-v${i}`).textContent = val;
        sum += val * w[i - 1];
      }
      const pct = Math.round((sum / 5) * 100);
      const out = document.getElementById('m1-out');
      out.className = 'sim-output ' + (pct >= 80 ? 'green' : pct >= 65 ? 'yellow' : 'red');
      out.innerHTML = `<strong>Puntaje ponderado:</strong> ${sum.toFixed(2)} / 5.00 (${pct}%) · ` +
        (pct >= 80
          ? 'Perfil sólido para avanzar en el Comité de Selección Docente con plan de inducción a sistemas IFT-10-00 y Campus Virtual.'
          : pct >= 65
            ? 'Perfil con brechas puntuales. Conviene reforzar las dimensiones más bajas en el plan de cualificación docente o verificar soportes.'
            : 'El perfil no alcanza el umbral esperado en este momento. Conviene documentar retroalimentación objetiva basada en cada criterio.');
    }
    for (let i = 1; i <= 5; i++) document.getElementById(`m1-c${i}`).addEventListener('input', calc);
    calc();
  }

  /* M2: Validador de Coherencia PEP — Decreto 1330 y Acuerdo 01 de 2025 */
  function renderSimM2(el) {
    el.innerHTML = `
      <div class="sim-box">
        <h4><i class="fas fa-clipboard-check"></i> Simulador: Diagnóstico de Coherencia del PEP</h4>
        <p style="font-size:0.88rem;color:var(--to-slate);">Selecciona un escenario de revisión de pares y comprueba si cumple la concurrencia normativa entre Ley 1188 de 2008, Decreto 1330 de 2019 y Acuerdo 01 de 2025 CESU.</p>
        <div class="sim-controls">
          <div class="sim-field">
            <label>Escenario del programa</label>
            <select id="m2-sel">
              <option value="ok">PEP con RA medibles, evidencias de impacto social y aval del Comité Curricular</option>
              <option value="no_ra">Programa acreditado que omite Resultados de Aprendizaje en su renovación</option>
              <option value="insumos">Informe de autoevaluación centrado solo en computadores comprados sin medir impacto</option>
              <option value="unipersonal">Director cambia la malla solo y radica ante MEN sin Consejo Académico</option>
            </select>
          </div>
        </div>
        <div class="sim-output" id="m2-out"></div>
      </div>`;
    function run() {
      const v = document.getElementById('m2-sel').value;
      const out = document.getElementById('m2-out');
      const res = {
        ok: ['green', 'Coherencia verificada', 'El programa articula condiciones habilitantes (Decreto 1330), impactos del entorno (Acuerdo 01 de 2025) y gobernanza colegiada.'],
        no_ra: ['red', 'Incoherencia normativa crítica', 'La acreditación en alta calidad no exime al programa de demostrar resultados de aprendizaje en renovación de registro calificado (Decreto 1330 de 2019).'],
        insumos: ['yellow', 'Evidencia insuficiente para 2025', 'El Acuerdo 01 de 2025 CESU supera la mirada exclusiva de insumos físicos; exige demostrar capacidades, logros e impactos en la región.'],
        unipersonal: ['red', 'Vicio de gobernanza colegiada', 'Todo ajuste curricular requiere validación técnica del Comité Curricular y aprobación formal del Consejo Académico antes de radicarse.']
      }[v];
      out.className = `sim-output ${res[0]}`;
      out.innerHTML = `<strong>${res[1]}:</strong> ${res[2]}`;
    }
    document.getElementById('m2-sel').addEventListener('change', run);
    run();
  }

  /* M3: Calculadora de Créditos y Constructor de Resultado de Aprendizaje (TO) */
  function renderSimM3(el) {
    el.innerHTML = `
      <div class="sim-box">
        <h4><i class="fas fa-calculator"></i> Simulador: Créditos en Bloques de 8 Semanas y Redactor de RA</h4>
        <p style="font-size:0.88rem;color:var(--to-slate);">Calcula la distribución real según <em>Organización Académica.docx</em> (1:2 presencial, 1:3 virtual; 1 crédito = 48 horas) y arma un Resultado de Aprendizaje verificable.</p>
        <div class="sim-controls">
          <div class="sim-field">
            <label>Modalidad</label>
            <select id="m3-mod">
              <option value="virtual">Virtual (relación 1:3)</option>
              <option value="presencial">Presencial (relación 1:2)</option>
            </select>
          </div>
          <div class="sim-field">
            <label>Créditos de la asignatura</label>
            <input type="number" id="m3-cred" min="1" max="6" value="3">
          </div>
          <div class="sim-field">
            <label>Nivel cognitivo (Bloom)</label>
            <select id="m3-verb">
              <option value="Analiza">Analizar (Nivel superior)</option>
              <option value="Evalúa">Evaluar (Nivel superior)</option>
              <option value="Diseña">Crear / Diseñar (Nivel superior)</option>
              <option value="Aplica">Aplicar (Nivel intermedio)</option>
            </select>
          </div>
        </div>
        <div class="sim-output green" id="m3-out"></div>
      </div>`;
    function run() {
      const m = document.getElementById('m3-mod').value;
      const c = Math.max(1, Math.min(6, Number(document.getElementById('m3-cred').value) || 3));
      const v = document.getElementById('m3-verb').value;
      const totalHrs = c * 48;
      const directHrs = m === 'virtual' ? Math.round(totalHrs / 4) : Math.round(totalHrs / 3);
      const indepHrs = totalHrs - directHrs;
      const wkDirect = (directHrs / 8).toFixed(1);
      const wkIndep = (indepHrs / 8).toFixed(1);
      const sampleObj = {
        Analiza: 'los datos de operación de una pyme santandereana para identificar cuellos de botella mediante indicadores de calidad.',
        Evalúa: 'una propuesta de intervención educativa en entorno virtual usando criterios de accesibilidad y evidencia del curso.',
        Diseña: 'un prototipo de asistente agéntico con supervisión humana para apoyar la tutoría formativa en Moodle.',
        Aplica: 'la normativa de seguridad y salud en el trabajo en un caso simulado de riesgo psicosocial laboral.'
      }[v];
      document.getElementById('m3-out').innerHTML = `
        <strong>Carga del bloque (8 semanas):</strong> ${totalHrs} h totales = <strong>${directHrs} h</strong> de acompañamiento directo (${wkDirect} h/sem) + <strong>${indepHrs} h</strong> de trabajo independiente (${wkIndep} h/sem).<br>
        <div style="margin-top:8px;"><strong>Ejemplo de RA alineado:</strong> "<em>${v}</em> ${sampleObj}"</div>
      `;
    }
    ['m3-mod', 'm3-cred', 'm3-verb'].forEach(id => document.getElementById(id).addEventListener('input', run));
    run();
  }

  /* M4: Simulador real del Motor SAT-V 2026 (Veto Aprobatorio & Umbrales) */
  function renderSimM4(el) {
    el.innerHTML = `
      <div class="sim-box">
        <h4><i class="fas fa-traffic-light"></i> Simulador en Vivo: Motor de Semaforización SAT-V 2026</h4>
        <p style="font-size:0.88rem;color:var(--to-slate);">Reproduce la lógica exacta de <code>EvaluatorAgent</code> en <em>sat-moodle-service/agents.py</em>: umbral asimétrico (3.0 pregrado / 3.5 posgrado), slider dinámico de inactividad crítica y regla de <strong>Veto Aprobatorio</strong>.</p>
        <div class="sim-controls">
          <div class="sim-field">
            <label>Nivel académico</label>
            <select id="m4-niv">
              <option value="pregrado">Pregrado (umbral 3.0)</option>
              <option value="posgrado">Posgrado (umbral 3.5)</option>
            </select>
          </div>
          <div class="sim-field">
            <label>Promedio evaluado (sin celdas futuras): <span id="m4-vp">3.4</span></label>
            <input type="range" min="0" max="5" step="0.1" value="3.4" id="m4-prom">
          </div>
          <div class="sim-field">
            <label>Días sin ingresar a Moodle: <span id="m4-vi">7</span> d</label>
            <input type="range" min="0" max="15" step="1" value="7" id="m4-inac">
          </div>
          <div class="sim-field">
            <label>Inactividad crítica permitida (slider SAT): <span id="m4-vmax">5</span> d</label>
            <input type="range" min="2" max="14" step="1" value="5" id="m4-max">
          </div>
        </div>
        <div class="sim-output" id="m4-out"></div>
      </div>`;
    function run() {
      const niv = document.getElementById('m4-niv').value;
      const prom = Number(document.getElementById('m4-prom').value);
      const inac = Number(document.getElementById('m4-inac').value);
      const maxD = Number(document.getElementById('m4-max').value);
      document.getElementById('m4-vp').textContent = prom.toFixed(1);
      document.getElementById('m4-vi').textContent = inac;
      document.getElementById('m4-vmax').textContent = maxD;
      const umb = niv === 'pregrado' ? 3.0 : 3.5;
      const out = document.getElementById('m4-out');
      if (prom >= umb) {
        if (inac > maxD) {
          out.className = 'sim-output yellow';
          out.innerHTML = `<strong>ALERTA AMARILLA · Regla: VETO APROBATORIO CON INACTIVIDAD.</strong> El estudiante de ${niv} aprueba (${prom.toFixed(1)} ≥ ${umb.toFixed(1)}), pero lleva ${inac} días sin ingresar (supera el tope de ${maxD} d). <em>Actor responsable:</em> Docente de aula mediante seguimiento preventivo.`;
        } else {
          out.className = 'sim-output green';
          out.innerHTML = `<strong>ESTADO VERDE · Sin riesgo activo.</strong> Promedio ${prom.toFixed(1)} ≥ ${umb.toFixed(1)} e inactividad controlada (${inac} d ≤ ${maxD} d). <em>Actor responsable:</em> Docente de aula (refuerzo positivo).`;
        }
      } else {
        out.className = 'sim-output red';
        out.innerHTML = `<strong>ALERTA ROJA · Riesgo crítico.</strong> Promedio ${prom.toFixed(1)} inferior al umbral de ${niv} (${umb.toFixed(1)}). ${inac > maxD ? `Además presenta inactividad severa (${inac} d > ${maxD} d).` : ''} <em>Actor responsable:</em> Consejería Académica con derivación a Coordinación, Bienestar o Soporte Tecnológico según la causal.`;
      }
    }
    ['m4-niv', 'm4-prom', 'm4-inac', 'm4-max'].forEach(id => document.getElementById(id).addEventListener('input', run));
    run();
  }

  /* M5: Clasificador de Innovación (Manual de Oslo / Guía TO) + Radicado CTO */
  function renderSimM5(el) {
    el.innerHTML = `
      <div class="sim-box">
        <h4><i class="fas fa-vial"></i> Simulador: ¿Califica como Innovación? y Generador de Radicado CTO</h4>
        <p style="font-size:0.88rem;color:var(--to-slate);">Valida si un caso se registra en el Portal CTO según la <em>Guía Orientadora de Innovaciones</em> (DANE / Minciencias / Manual de Oslo) y genera el código de radicado oficial.</p>
        <div class="sim-controls">
          <div class="sim-field">
            <label>Tipo de iniciativa</label>
            <select id="m5-tipo">
              <option value="prod">Nuevo servicio o software educativo con mejora verificable</option>
              <option value="proc">Rediseño sustancial del proceso de evaluación o tutoría</option>
              <option value="estetica">Cambio estético de colores en una presentación</option>
              <option value="version">Actualización rutinaria de versión de un formato de calidad</option>
            </select>
          </div>
          <div class="sim-field">
            <label>Programa académico (código CTO)</label>
            <select id="m5-prog">
              <option value="SOF">SOF — Ingeniería en Desarrollo de Software</option>
              <option value="ADM">ADM — Administración de Empresas</option>
              <option value="EDU">EDU — Licenciatura en Educación Infantil</option>
              <option value="SST">SST — Seguridad y Salud en el Trabajo</option>
              <option value="DAT">DAT — Esp. Inteligencia de Negocios y Analítica</option>
              <option value="PED">PED — Esp. Pedagogía y Didácticas</option>
              <option value="PRO">PRO — Esp. Gerencia de Proyectos</option>
              <option value="IND">IND — Ingeniería Industrial</option>
              <option value="DER">DER — Derecho Virtual</option>
            </select>
          </div>
          <div class="sim-field">
            <label>Categoría</label>
            <select id="m5-cat">
              <option value="INN">INN — Innovación Educativa</option>
              <option value="EXP">EXP — Experiencia Significativa</option>
            </select>
          </div>
        </div>
        <div class="sim-output" id="m5-out"></div>
      </div>`;
    function run() {
      const t = document.getElementById('m5-tipo').value;
      const p = document.getElementById('m5-prog').value;
      const c = document.getElementById('m5-cat').value;
      const out = document.getElementById('m5-out');
      if (t === 'estetica' || t === 'version') {
        out.className = 'sim-output red';
        out.innerHTML = '<strong>No clasifica como innovación.</strong> La Guía Orientadora excluye cambios puramente estéticos y actualizaciones rutinarias de documentos dentro del sistema de gestión.';
      } else {
        out.className = 'sim-output green';
        out.innerHTML = `<strong>Sí clasifica (${t === 'prod' ? 'Innovación de producto/servicio' : 'Innovación de proceso'}).</strong> Código de radicado institucional estimado: <code>${c}-${p}-20262-001</code>. Recuerda cumplir los mínimos de extensión Minciencias, anexar evidencias (máx. 5 MB) y citar en APA 7.ª edición.`;
      }
    }
    ['m5-tipo', 'm5-prog', 'm5-cat'].forEach(id => document.getElementById(id).addEventListener('change', run));
    run();
  }

  /* M6: Selector de Eje de Proyección Social y Arquitectura Local vs. Nube */
  function renderSimM6(el) {
    el.innerHTML = `
      <div class="sim-box">
        <h4><i class="fas fa-project-diagram"></i> Simulador: Diseño de Iniciativa de Proyección Social + Agente</h4>
        <div class="sim-controls">
          <div class="sim-field">
            <label>Eje institucional PEI (p. 40)</label>
            <select id="m6-eje">
              <option value="sol">Solución de problemas (proyectos sociales y prácticas)</option>
              <option value="int">Interacción con diferentes sectores (redes y movilidad)</option>
              <option value="cal">Procesos para mejorar la calidad de vida (educación continua)</option>
              <option value="trans">Transformación de productos (innovación y consultoría)</option>
              <option value="pat">Patrimonio cultural (alianzas y creación)</option>
            </select>
          </div>
          <div class="sim-field">
            <label>Sensibilidad de datos del proyecto</label>
            <select id="m6-priv">
              <option value="alta">Alta (datos personales / Ley 1581 Habeas Data)</option>
              <option value="media">Media (información pública y guías abiertas)</option>
            </select>
          </div>
        </div>
        <div class="sim-output green" id="m6-out"></div>
      </div>`;
    function run() {
      const eje = document.getElementById('m6-eje').value;
      const priv = document.getElementById('m6-priv').value;
      const desc = {
        sol: 'Vincula semilleros y prácticas profesionales a un diagnóstico real del barrio o municipio, con acta de entrega a la comunidad.',
        int: 'Articula pares externos, cámaras de comercio o instituciones internacionales en jornadas de codiseño curricular o movilidad.',
        cal: 'Se traduce en diplomados, cursos cortos y talleres de educación continua para egresados y talento regional.',
        trans: 'Ofrece asesoría técnica, prototipos o transferencia de conocimiento a pymes de Bucaramanga y Santander.',
        pat: 'Documenta memoria, cultura y creación artística con apropiación social abierta.'
      }[eje];
      const deploy = priv === 'alta'
        ? 'Agente local (lección 17 de Microsoft) o ejecución en navegador (Pyodide/WASM) para evitar sacar datos sensibles fuera de la institución.'
        : 'Agente escalable en la nube (lecciones 10 y 16) con telemetría, límites de costo y monitoreo continuo de respuestas.';
      document.getElementById('m6-out').innerHTML = `<strong>Ruta de impacto recomendada:</strong> ${desc}<br><div style="margin-top:8px;"><strong>Arquitectura de IA sugerida:</strong> ${deploy}</div>`;
    }
    ['m6-eje', 'm6-priv'].forEach(id => document.getElementById(id).addEventListener('change', run));
    run();
  }

  /* Eje IA: Constructor de Ficha de Agente Docente Responsable */
  function renderSimIA(el) {
    el.innerHTML = `
      <div class="sim-box">
        <h4><i class="fas fa-robot"></i> Laboratorio: Constructor de Arquitectura de Agente Docente</h4>
        <p style="font-size:0.88rem;color:var(--to-slate);">Combina los patrones de <code>microsoft/ai-agents-for-beginners</code> para definir un agente que apoye tu asignatura sin reemplazar tu criterio pedagógico.</p>
        <div class="sim-controls">
          <div class="sim-field">
            <label>Rol del agente</label>
            <select id="ia-rol">
              <option value="tutor">Tutor socrático de repaso (sin dar respuestas hechas)</option>
              <option value="rag">Asistente bibliográfico sobre PDFs del syllabus (Agentic RAG)</option>
              <option value="sat">Detector de señales de riesgo de deserción (Multiagente SAT)</option>
              <option value="rub">Asistente de retroalimentación formativa alineado a rúbrica</option>
            </select>
          </div>
          <div class="sim-field">
            <label>Nivel de autonomía humana (Lección 06)</label>
            <select id="ia-hitl">
              <option value="alto">Supervisión obligatoria (Human-in-the-Loop antes de enviar)</option>
              <option value="borrador">Solo genera borrador que el docente revisa y firma</option>
            </select>
          </div>
        </div>
        <div class="sim-output green" id="ia-out"></div>
      </div>`;
    function run() {
      const r = document.getElementById('ia-rol').value;
      const h = document.getElementById('ia-hitl').value;
      const cfg = {
        tutor: 'Lecciones 01, 03 y 13 · Usa memoria de sesión para rastrear dudas recurrentes y responde con preguntas guía en vez de resolver la tarea.',
        rag: 'Lecciones 05, 11 y 12 · Indexa exclusivamente los documentos aprobados del curso y devuelve la cita de página verificable en cada respuesta.',
        sat: 'Lecciones 04, 08 y 10 · Coordina agentes especializados (recolección, evaluación con Veto Aprobatorio, notificación) con trazabilidad completa.',
        rub: 'Lecciones 07, 09 y 18 · Evalúa criterios paso a paso, hace autochequeo metacognitivo y registra evidencia auditable para evitar sesgos.'
      }[r];
      const safe = h === 'alto'
        ? 'Ningún mensaje, alerta ni nota sale hacia el estudiante sin aprobación explícita del docente responsable.'
        : 'La salida se guarda como borrador editable; la calificación definitiva y el acompañamiento emocional siguen siendo humanos.';
      document.getElementById('ia-out').innerHTML = `<strong>Plano agéntico recomendado:</strong> ${cfg}<br><div style="margin-top:8px;"><strong>Salvaguarda ética:</strong> ${safe}</div>`;
    }
    ['ia-rol', 'ia-hitl'].forEach(id => document.getElementById(id).addEventListener('change', run));
    run();
  }

  window.TO_SIMS = { renderSimulator };
})();
