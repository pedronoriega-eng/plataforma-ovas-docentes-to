/* ============================================================================
   Motor de Evaluación Basada en Evidencias (MBE — Estilo ICFES / PISA)
   Tecnológica del Oriente — Desbloqueo de medallas digitales temáticas SVG.
   ============================================================================ */

(function () {
  const LETTERS = ['A', 'B', 'C', 'D'];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderModuleEvaluation(mod, container) {
    if (!mod || !mod.evaluacion || !Array.isArray(mod.evaluacion.questions)) {
      container.innerHTML = '<p>No hay reactivos cargados para este módulo.</p>';
      return;
    }

    const readiness = window.TO_SCORM && typeof window.TO_SCORM.isModuleReadyForEval === 'function'
      ? window.TO_SCORM.isModuleReadyForEval(mod)
      : { ready: true };

    if (!readiness.ready) {
      const pctDone = Math.round(
        ((readiness.scenesDone + readiness.cpDone + readiness.hsDone + readiness.hsCheckDone) /
          Math.max(1, readiness.scenesTotal + readiness.cpTotal + readiness.hsTotal + readiness.hsCheckTotal)) * 100
      );
      container.innerHTML = `
        <div class="scorm-gate-card">
          <div class="scorm-gate-head">
            <div class="scorm-gate-icon"><i class="fas fa-shield-alt"></i></div>
            <div>
              <span class="scorm-gate-kicker">Verificación obligatoria de aprendizaje SCORM</span>
              <h3>Completa la experiencia multimedia antes de presentar la evaluación MBE</h3>
              <p>Para garantizar una apropiación real (y evitar avanzar en menos de un minuto sin recorrer los contenidos), la evaluación y tu medalla se desbloquean al cumplir las 4 evidencias de estudio en tiempo real.</p>
            </div>
          </div>

          <div class="scorm-gate-meter">
            <div class="scorm-gate-meter-top">
              <span>Avance verificado del módulo</span>
              <strong>${pctDone}%</strong>
            </div>
            <div class="scorm-gate-track"><div class="scorm-gate-fill" style="width:${pctDone}%;"></div></div>
          </div>

          <div class="scorm-gate-grid">
            <div class="scorm-gate-item ${readiness.scenesDone >= readiness.scenesTotal ? 'done' : ''}">
              <i class="fas ${readiness.scenesDone >= readiness.scenesTotal ? 'fa-check-circle' : 'fa-headphones'}"></i>
              <div>
                <strong>Cápsula audiovisual en tiempo real</strong>
                <span>${readiness.scenesDone} de ${readiness.scenesTotal} escenas reproducidas al 100 % (1.0x sin adelanto)</span>
              </div>
            </div>
            <div class="scorm-gate-item ${readiness.cpDone >= readiness.cpTotal ? 'done' : ''}">
              <i class="fas ${readiness.cpDone >= readiness.cpTotal ? 'fa-check-circle' : 'fa-pause-circle'}"></i>
              <div>
                <strong>Pausas MBE en cápsula SCORM</strong>
                <span>${readiness.cpDone} de ${readiness.cpTotal} casos situacionales aprobados</span>
              </div>
            </div>
            <div class="scorm-gate-item ${readiness.hsDone >= readiness.hsTotal ? 'done' : ''}">
              <i class="fas ${readiness.hsDone >= readiness.hsTotal ? 'fa-check-circle' : 'fa-map-marked-alt'}"></i>
              <div>
                <strong>Diagrama interactivo en español</strong>
                <span>${readiness.hsDone} de ${readiness.hsTotal} nodos explorados</span>
              </div>
            </div>
            <div class="scorm-gate-item ${readiness.hsCheckDone >= readiness.hsCheckTotal ? 'done' : ''}">
              <i class="fas ${readiness.hsCheckDone >= readiness.hsCheckTotal ? 'fa-check-circle' : 'fa-bolt'}"></i>
              <div>
                <strong>Contrastes MBE sobre el diagrama</strong>
                <span>${readiness.hsCheckDone} de ${readiness.hsCheckTotal} casos de análisis superados</span>
              </div>
            </div>
          </div>

          <div class="scorm-gate-cta">
            <button type="button" class="btn-orange" id="btnGoToScorm_${mod.id}">
              <i class="fas fa-play-circle"></i> Ir a 3. Mapa y Multimedia para completar
            </button>
            <span class="scorm-gate-time"><i class="far fa-clock"></i> Tiempo real verificado en este módulo: <strong>${Math.floor((readiness.secondsEngaged || 0) / 60)}m ${(readiness.secondsEngaged || 0) % 60}s</strong></span>
          </div>
        </div>
      `;
      const goBtn = document.getElementById(`btnGoToScorm_${mod.id}`);
      if (goBtn) {
        goBtn.addEventListener('click', () => {
          const tab3 = document.querySelector('.ova-tab[data-tab="2"]');
          if (tab3) tab3.click();
          window.scrollTo({ top: 180, behavior: 'smooth' });
        });
      }
      return;
    }

    const ev = mod.evaluacion;
    const total = ev.questions.length;
    const passing = ev.passingScorePct || 80;
    const state = window.TO_BADGES.loadProgress();
    const prevScore = state.scores[mod.id];
    const hasBadge = state.earnedBadges.includes(mod.badgeId);

    let html = `
      <div class="mbe-summary-bar">
        <div>
          <strong>Evaluación Basada en Evidencias (MBE — ICFES / PISA)</strong>
          <div style="font-size:0.84rem;color:var(--to-muted);">
            ${total} casos situacionales · Aprobación mínima: <strong>${passing}%</strong> (${Math.ceil((passing / 100) * total)}/${total}) para desbloquear tu medalla temática.
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          ${prevScore !== undefined ? `<span class="mbe-chip ${prevScore >= passing ? '' : 'orange'}">Mejor puntaje: ${prevScore}%</span>` : ''}
          ${hasBadge ? `<span class="mbe-chip"><i class="fas fa-medal"></i> Medalla ganada</span>` : `<span class="mbe-chip gray">Medalla pendiente</span>`}
        </div>
      </div>
      <p style="margin-bottom:18px;font-size:0.93rem;color:var(--to-slate);">${escapeHtml(ev.intro)}</p>
      <div class="mbe-list" id="mbe-list-${mod.id}">
    `;

    ev.questions.forEach((q, qi) => {
      html += `
        <article class="mbe-question" id="mbe-q-${mod.id}-${qi}">
          <div class="mbe-meta">
            <span class="mbe-chip orange">Caso ${qi + 1} de ${total}</span>
            <span class="mbe-chip">Competencia: ${escapeHtml(q.competencia)}</span>
            <span class="mbe-chip gray">Evidencia: ${escapeHtml(q.evidencia)}</span>
          </div>
          <div style="font-size:0.8rem;color:var(--to-muted);margin-bottom:10px;">
            <strong>Afirmación evaluada:</strong> ${escapeHtml(q.afirmacion)}
          </div>
          <div class="mbe-context">
            <strong>Situación universitaria:</strong> ${escapeHtml(q.contexto)}
          </div>
          <p class="mbe-stem">${escapeHtml(q.pregunta)}</p>
          <div class="mbe-options">
            ${q.opciones.map((opt, oi) => `
              <label class="mbe-opt" data-mod="${mod.id}" data-qi="${qi}" data-oi="${oi}">
                <input type="radio" name="mbe_${mod.id}_${qi}" value="${oi}">
                <span class="opt-letter">${LETTERS[oi]}.</span>
                <span>${escapeHtml(opt)}</span>
              </label>
            `).join('')}
          </div>
          <div class="mbe-feedback" id="mbe-fb-${mod.id}-${qi}"></div>
        </article>
      `;
    });

    html += `</div>
      <div class="mbe-actions">
        <button class="btn-primary" id="btn-grade-${mod.id}">
          <i class="fas fa-check-double"></i> Calificar evaluación MBE
        </button>
        <button class="btn-secondary" id="btn-reset-${mod.id}">
          <i class="fas fa-redo"></i> Reintentar evaluación
        </button>
      </div>
      <div class="mbe-result-banner" id="mbe-result-${mod.id}"></div>
    `;

    container.innerHTML = html;

    container.querySelectorAll('.mbe-opt').forEach(lbl => {
      lbl.addEventListener('click', () => {
        const qi = lbl.dataset.qi;
        const radio = lbl.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
        container.querySelectorAll(`.mbe-opt[data-qi="${qi}"]`).forEach(el => el.classList.remove('selected'));
        lbl.classList.add('selected');
      });
    });

    document.getElementById(`btn-grade-${mod.id}`).addEventListener('click', () => gradeEvaluation(mod, container));
    document.getElementById(`btn-reset-${mod.id}`).addEventListener('click', () => renderModuleEvaluation(mod, container));
  }

  function gradeEvaluation(mod, container) {
    const qs = mod.evaluacion.questions;
    const passing = mod.evaluacion.passingScorePct || 80;
    let correctCount = 0;
    let unanswered = 0;

    qs.forEach((q, qi) => {
      const checked = container.querySelector(`input[name="mbe_${mod.id}_${qi}"]:checked`);
      const fb = document.getElementById(`mbe-fb-${mod.id}-${qi}`);
      const allLabels = container.querySelectorAll(`.mbe-opt[data-qi="${qi}"]`);
      allLabels.forEach(l => l.classList.remove('correct', 'incorrect'));

      if (!checked) {
        unanswered++;
        fb.className = 'mbe-feedback show incorrect';
        fb.innerHTML = '<strong>Falta tu respuesta:</strong> elige una de las cuatro opciones para recibir la retroalimentación basada en evidencia.';
        return;
      }

      const chosen = parseInt(checked.value, 10);
      const isOk = chosen === q.correcta;
      if (isOk) correctCount++;

      allLabels[chosen].classList.add(isOk ? 'correct' : 'incorrect');
      if (!isOk && allLabels[q.correcta]) {
        allLabels[q.correcta].classList.add('correct');
      }

      fb.className = `mbe-feedback show ${isOk ? 'correct' : 'incorrect'}`;
      if (isOk) {
        fb.innerHTML = `
          <div><strong><i class="fas fa-check-circle"></i> Respuesta acertada (Opción ${LETTERS[q.correcta]}).</strong></div>
          <p style="margin-top:6px;">${escapeHtml(q.retroalimentacion_correcta)}</p>
          <p style="margin-top:6px;font-size:0.83rem;opacity:0.9;"><strong>Por qué se descartan las otras opciones:</strong> ${escapeHtml(q.retroalimentacion_distractores)}</p>
        `;
      } else {
        fb.innerHTML = `
          <div><strong><i class="fas fa-times-circle"></i> Revisa este criterio (elegiste ${LETTERS[chosen]}; la clave sustentada es ${LETTERS[q.correcta]}).</strong></div>
          <p style="margin-top:6px;">${escapeHtml(q.retroalimentacion_correcta)}</p>
          <p style="margin-top:6px;font-size:0.83rem;opacity:0.92;"><strong>Análisis de distractores:</strong> ${escapeHtml(q.retroalimentacion_distractores)}</p>
        `;
      }
    });

    const pct = Math.round((correctCount / qs.length) * 100);
    const res = document.getElementById(`mbe-result-${mod.id}`);
    window.TO_BADGES.recordScore(mod.id, pct);

    if (pct >= passing) {
      res.className = 'mbe-result-banner show pass';
      res.innerHTML = `
        <h4 style="color:var(--to-green);margin-bottom:6px;"><i class="fas fa-trophy"></i> Resultado: ${correctCount}/${qs.length} (${pct}%) — Dominio alcanzado</h4>
        <p style="font-size:0.92rem;">Tu análisis se sostiene en la evidencia documental de la Tecnológica del Oriente. Tu insignia digital temática ha quedado registrada en la vitrina del panel principal.</p>
        ${unanswered ? `<p style="font-size:0.82rem;margin-top:6px;color:var(--to-muted);">Nota: dejaste ${unanswered} pregunta(s) sin marcar.</p>` : ''}
      `;
      window.TO_BADGES.awardBadge(mod.badgeId, mod.id, pct, true);
    } else {
      res.className = 'mbe-result-banner show retry';
      res.innerHTML = `
        <h4 style="color:var(--to-orange-deep);margin-bottom:6px;"><i class="fas fa-book-open"></i> Resultado: ${correctCount}/${qs.length} (${pct}%) — Sigue ajustando</h4>
        <p style="font-size:0.92rem;">Necesitas al menos <strong>${passing}%</strong> para desbloquear la medalla de este módulo. Lee la retroalimentación de cada caso, vuelve a contrastar los documentos y reintenta cuando te sientas listo.</p>
        ${unanswered ? `<p style="font-size:0.82rem;margin-top:6px;">Te faltaron ${unanswered} pregunta(s) por seleccionar.</p>` : ''}
      `;
    }
    res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  window.TO_MBE = {
    renderModuleEvaluation
  };
})();
